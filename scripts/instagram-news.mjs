import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const LINKTREE = "https://linktr.ee/project_mend";
const ACCOUNT = "mend_syracuse";
const NEWS_DIR = "src/data/instagram-news";
const MEDIA_DIR = "public/instagram-news";
const BASELINE_LINK_ID = process.env.LINKTREE_BASELINE_ID || "637663492";

export const referencesLinktree = (caption = "") =>
  /\blinktree\b|\blinktr\.ee\b|\blinks?\s*(?:[-–—]\s*)?(?:(?:is|are)\s+)?(?:in|on|via|through)\s*(?:[-–—]\s*)?(?:(?:our|my|the|your)\s+)?(?:bio|profile)\b|\b(?:bio|profile)\b[^.!?\n]{0,40}\blinks?\b/i.test(caption);

export function directUrl(text) {
  try {
    const url = new URL(text);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password &&
      !/(^|\.)(?:instagram\.com|linktr\.ee)$/i.test(url.hostname) ? url.href : null;
  } catch { return null; }
}

export function parseLinktree(html) {
  const payload = html.match(/<script\b[^>]*\bid=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
  if (!payload) throw new Error("Linktree page data unavailable; not guessing a destination.");
  const page = JSON.parse(payload[1]).props?.pageProps;
  if (page?.username?.toLowerCase() !== "project_mend" || !Array.isArray(page.links))
    throw new Error("Linktree profile or link structure could not be verified.");
  return page.links.filter(x => x?.id && !x.locked && !x.parent && directUrl(x.url))
    .sort((a,b) => Number(a.position) - Number(b.position))
    .map(x => ({id:String(x.id), url:directUrl(x.url), label:String(x.title || "Read More").replace(/\s+/g," ").trim()}));
}

// User adds each referenced resource to the top BEFORE making its Instagram post.
// The newest unconsumed Linktree prefix must match the number of waiting linked
// posts. If ordering is unclear, don't append an unrelated destination.
export function matchLinktree(posts, links, previousLinkId) {
  if (!posts.length) return new Map();
  const boundary = links.findIndex(link => link.id === previousLinkId);
  if (boundary < 0 || boundary !== posts.length)
    throw new Error("Could not pair new Linktree links with Instagram posts unambiguously. Linked posts remain pending.");
  const descending = [...posts].sort((a,b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));
  if (descending.some((p,i) => i && p.timestamp === descending[i-1].timestamp))
    throw new Error("Instagram post timestamps tie; Linktree link ordering is ambiguous.");
  return new Map(descending.map((p,i) => [p.id,links[i]]));
}

function safeCdn(url) {
  const u = new URL(url);
  if (u.protocol !== "https:" || u.username || u.password || u.port ||
      !/(^|\.)(cdninstagram\.com|fbcdn\.net)$/i.test(u.hostname))
    throw new Error("Media URL is not a recognized Meta CDN URL.");
  return u;
}

async function download(media, index) {
  const kind = media.media_type === "VIDEO" ? "video" : media.media_type === "IMAGE" ? "image" : null;
  if (!kind || !media.media_url) throw new Error("Unsupported or missing original media.");
  let url = safeCdn(media.media_url);
  let response;
  for (let n=0;n<4;n++) {
    response = await fetch(url, {redirect:"manual",signal:AbortSignal.timeout(90000)});
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) throw new Error("Media redirect missing location.");
      url = safeCdn(new URL(location,url));
    } else break;
  }
  if (!response?.ok) throw new Error("Meta CDN download did not succeed.");
  const types = kind === "image" ? {"image/jpeg":"jpg","image/png":"png","image/webp":"webp","image/gif":"gif"} : {"video/mp4":"mp4","video/webm":"webm"};
  const mime = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  const extension = types[mime];
  if (!extension) throw new Error("Unexpected media type: " + mime);
  const maxBytes = kind === "video" ? 45 * 1024 * 1024 : 15 * 1024 * 1024;
  if (Number(response.headers.get("content-length")) > maxBytes) throw new Error("Original media exceeds archival size limit.");
  let length = 0; const chunks = [];
  for await (const chunk of response.body) {
    length += chunk.length;
    if (length > maxBytes) throw new Error("Original media exceeds archival size limit.");
    chunks.push(chunk);
  }
  if (!length) throw new Error("Downloaded media is empty.");
  return {kind, name:index + "." + extension, bytes:Buffer.concat(chunks)};
}

async function makeGraphClient() {
  const token = process.env.META_ACCESS_TOKEN;
  const userId = process.env.META_IG_USER_ID;
  const mode = process.env.META_LOGIN_MODE || "facebook";
  const version = process.env.META_GRAPH_VERSION || "v27.0";
  if (!token || !userId || !/^\d+$/.test(userId)) throw new Error("Meta credentials have not been configured.");
  if (!/^v\d+\.\d+$/.test(version) || !["facebook","instagram"].includes(mode))
    throw new Error("Invalid Instagram API settings.");
  const origin = mode === "instagram" ? "https://graph.instagram.com" : "https://graph.facebook.com";
  return {
    userId,
    async get(endpoint, fields, after) {
      const url = new URL(origin + "/" + version + "/" + endpoint);
      if (fields) url.searchParams.set("fields",fields);
      url.searchParams.set("limit","50");
      if (after) url.searchParams.set("after",after);
      const result = await fetch(url,{headers:{Authorization:"Bearer " + token},redirect:"error",signal:AbortSignal.timeout(45000)});
      const json = await result.json();
      if (!result.ok || json.error) throw new Error("Meta API failed (" + result.status + ", code " + (json.error?.code ?? "unknown") + "). Check the read token and permissions.");
      return json;
    }
  };
}

async function allNewMedia(client, cutoff) {
  const verified = await client.get(client.userId,"id,username");
  if (verified.username?.toLowerCase() !== ACCOUNT) throw new Error("Meta credentials do not belong to @mend_syracuse.");
  const posts = [];
  let after;
  for(let i=0; i<100; i++){
    const result = await client.get(client.userId+"/media","id,caption,media_type,media_url,timestamp",after);
    if (!Array.isArray(result.data)) throw new Error("Unexpected Instagram media response.");
    posts.push(...result.data.filter(p=>Date.parse(p.timestamp)>cutoff));
    if (!result.paging?.next || result.data.some(p=>Date.parse(p.timestamp)<=cutoff)) return posts;
    const next = result.paging.cursors?.after;
    if (!next || next === after) throw new Error("Instagram pagination could not continue safely.");
    after = next;
  }
  throw new Error("Instagram pagination limit reached; no incomplete batch will be imported.");
}

async function getExisting() {
  await fs.mkdir(NEWS_DIR,{recursive:true});
  const names = (await fs.readdir(NEWS_DIR)).filter(n=>/^\d+\.json$/.test(n));
  return Promise.all(names.map(async name=>JSON.parse(await fs.readFile(path.join(NEWS_DIR,name),"utf8"))));
}

async function savePost(client, post, link) {
  if (!/^\d+$/.test(post.id)) throw new Error("Invalid Instagram post identifier.");
  const caption = typeof post.caption === "string" ? post.caption : "";
  const originals = [];
  if (post.media_type === "CAROUSEL_ALBUM") {
    let after;
    for(let i=0;i<4;i++){
      const children = await client.get(post.id+"/children","id,media_type,media_url",after);
      if (!Array.isArray(children.data)) throw new Error("Carousel media could not be read.");
      originals.push(...children.data);
      if (!children.paging?.next) break;
      const next = children.paging.cursors?.after;
      if (!next || after===next || i===3) throw new Error("Carousel pagination incomplete.");
      after=next;
    }
  } else originals.push(post);
  if (!originals.length) throw new Error("No original media found.");

  // Download every asset before adding the record, so no partial posts are published.
  const downloads = [];
  for(let i=0;i<originals.length;i++) downloads.push(await download(originals[i],i+1));
  const destination = path.join(MEDIA_DIR,post.id);
  await fs.mkdir(destination,{recursive:true});
  for (const file of downloads) await fs.writeFile(path.join(destination,file.name),file.bytes);
  const record = {
    id:post.id,publishedAt:post.timestamp,caption,
    media:downloads.map(f=>({kind:f.kind,src:"/instagram-news/"+post.id+"/"+f.name})),
    ...(link ? {link:{url:link.url,label:link.label},linktreeId:link.id} : {})
  };
  await fs.writeFile(path.join(NEWS_DIR,post.id+".json"),JSON.stringify(record,null,2)+"\n",{flag:"wx"});
}

async function run() {
  const cutoff = Date.parse(process.env.INSTAGRAM_NEWS_START_AT || "");
  if (!Number.isFinite(cutoff)) throw new Error("Set the future-only start timestamp before enabling imports.");
  const client = await makeGraphClient();
  const existing = await getExisting();
  const known = new Set(existing.map(p=>p.id));
  const candidates = (await allNewMedia(client,cutoff)).filter(p=>!known.has(p.id))
    .sort((a,b)=>Date.parse(a.timestamp)-Date.parse(b.timestamp));
  if (!candidates.length) {console.log("No new posts.");return;}
  const linked = candidates.filter(p=>referencesLinktree(p.caption));
  let links = new Map(); let linkProblem;
  if (linked.length) {
    try {
      const response=await fetch(LINKTREE,{headers:{"User-Agent":"Mozilla/5.0"},redirect:"error",signal:AbortSignal.timeout(30000)});
      if (!response.ok) throw new Error("Linktree could not be read.");
      const current=parseLinktree(await response.text());
      const previous = [...existing].filter(p=>p.linktreeId).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt))[0]?.linktreeId || BASELINE_LINK_ID;
      links=matchLinktree(linked,current,previous);
    }catch(error){linkProblem=error;console.error(error.message);}
  }
  for(const post of candidates) {
    if (referencesLinktree(post.caption) && !links.has(post.id)) continue;
    await savePost(client,post,links.get(post.id));
    console.log("Archived new Instagram post " + post.id);
  }
  if (linkProblem) throw linkProblem;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  run().catch(error=>{console.error(error.message);process.exitCode=1});
}
