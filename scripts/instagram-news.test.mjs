import test from "node:test";
import assert from "node:assert/strict";
import { referencesLinktree, parseLinktree, matchLinktree, directUrl } from "./instagram-news.mjs";

test("only recognizable Linktree or bio link references",()=>{
 for(const caption of ["Take the link in our bio to listen!", "Check the Linktree", "https://linktr.ee/project_mend", "Link-in-bio", "The link is in the bio."]) assert.equal(referencesLinktree(caption),true,caption);
 for(const caption of ["Congratulations to our editors.", "A link between literacy and community.", "Read at project-mend.net"]) assert.equal(referencesLinktree(caption),false,caption);
});
test("Linktree returns ordered direct links, excluding social and unrelated unsafe destinations",()=>{
 const html='<script id="__NEXT_DATA__" type="application/json">'+JSON.stringify({props:{pageProps:{username:"project_mend",links:[
 {id:"b",title:"Older",position:2,url:"https://project-mend.net"},
 {id:"a",title:"Newest",position:1,url:"https://example.com/event"},
 {id:"x",title:"Instagram",position:0,url:"https://www.instagram.com/mend_syracuse/"},
 {id:"y",title:"Invalid",position:0,url:"javascript:alert(1)"}
 ]}}})+"</script>";
 const links=parseLinktree(html); assert.deepEqual(links.map(l=>l.id),["a","b"]);assert.equal(links[0].url,"https://example.com/event");
 assert.equal(directUrl("https://linktr.ee/project_mend"),null);
 assert.throws(()=>parseLinktree("<html>Missing data</html>"));
});
test("pairs ordered posts with newly prepended links and rejects ambiguous or stale links",()=>{
 const one={id:"1",timestamp:"2026-12-21T13:00:00Z"};
 const two={id:"2",timestamp:"2026-12-21T14:00:00Z"};
 const links=[{id:"new2"},{id:"new1"},{id:"baseline"}];
 const matches=matchLinktree([one,two],links,"baseline");
 assert.equal(matches.get("2").id,"new2");
 assert.equal(matches.get("1").id,"new1");
 assert.throws(()=>matchLinktree([one],links,"baseline"));
 assert.throws(()=>matchLinktree([one],[{id:"baseline"}],"baseline"));
 assert.throws(()=>matchLinktree([one],links,"missing"));
 assert.equal(matchLinktree([],links,"baseline").size,0);
});
