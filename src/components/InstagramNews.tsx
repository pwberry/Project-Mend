import { Calendar, ExternalLink } from "lucide-react";

type Media = { src: string; kind: "image" | "video"; alt?: string };
type NewsPost = {
  id: string;
  publishedAt: string;
  caption: string;
  media: Media[];
  link?: { url: string; label: string };
};

const data = import.meta.glob<NewsPost>("../data/instagram-news/*.json", {
  eager: true,
  import: "default",
});

const referencesLinktree = (caption: string) =>
  /\blinktree\b|\blinktr\.ee\b|\blinks?\s*(?:[-–—]\s*)?(?:(?:is|are)\s+)?(?:in|on|via|through)\s*(?:[-–—]\s*)?(?:(?:our|my|the|your)\s+)?(?:bio|profile)\b|\b(?:bio|profile)\b[^.!?\n]{0,40}\blinks?\b/i.test(caption);

function externalUrl(url: string) {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol) &&
      !parsed.username && !parsed.password &&
      !/(^|\.)(?:instagram\.com|linktr\.ee)$/.test(parsed.hostname);
  } catch {
    return false;
  }
}

function isPost(post: NewsPost): boolean {
  return typeof post.id === "string" && /^\d+$/.test(post.id) &&
    typeof post.caption === "string" &&
    Number.isFinite(Date.parse(post.publishedAt)) &&
    Array.isArray(post.media) && post.media.length > 0 &&
    post.media.every((media) => ["image", "video"].includes(media.kind) &&
      new RegExp("^/instagram-news/" + post.id + "/[0-9]+\\.(?:jpg|png|webp|gif|mp4|webm)$").test(media.src));
}

const posts = Array.from(new Map(Object.values(data).filter(isPost)
  .map((post) => [post.id, post])).values())
  .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric", month: "long", day: "numeric", timeZone: "America/New_York",
});

function splitCaption(caption: string) {
  const parts = caption.trim().split(/\n\s*\n/);
  const first = parts[0]?.trim();
  if (parts.length > 1 && first && first.length <= 120 && !first.includes("\n")) {
    return { title: first, body: parts.slice(1).join("\n\n") };
  }
  return { title: undefined, body: caption };
}

export default function InstagramNews() {
  return (
    <>
      {posts.map((post) => {
        const { title, body } = splitCaption(post.caption);
        const link = referencesLinktree(post.caption) && post.link &&
          externalUrl(post.link.url) ? post.link : undefined;
        return (
          <article
            key={post.id}
            id={`instagram-news-${post.id}`}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-b pb-10"
          >
            <div className="flex flex-col items-center gap-2">
              <div className={post.media.length > 1 ? "grid grid-cols-2 gap-3 items-start w-full max-w-xl" : "flex justify-center w-full"}>
                {post.media.map((media, index) => media.kind === "video" ? (
                  <video key={media.src} src={media.src} controls playsInline preload="metadata"
                    className="w-full max-w-xl object-contain"
                    aria-label={media.alt || `Project Mend video ${index + 1}`} />
                ) : (
                  <img key={media.src} src={media.src} loading="lazy"
                    alt={media.alt || title || `Project Mend news image ${index + 1}`}
                    className="w-full max-w-xl object-contain" />
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Calendar size={14} />
                <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
              </div>
              {title && <h3 className="text-2xl font-bold mb-4">{title}</h3>}
              <div className="text-muted-foreground leading-relaxed whitespace-pre-line break-words">{body}</div>
              {link && (
                <div className="mt-6">
                  <a href={link.url} target="_blank" rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center justify-center gap-2 rounded-md border border-input px-4 py-2 text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground">
                    <span className="break-words text-left">{link.label || "Read More"}</span>
                    <ExternalLink size={14} className="shrink-0" />
                  </a>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </>
  );
}
