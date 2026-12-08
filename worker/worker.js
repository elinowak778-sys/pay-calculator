// Cloudflare Worker: serves a calendar feed at /f/<32-char id>.ics
// It only reads the finished .ics text the app saved in Firestore.
const PROJECT = 'pay-calc-1f182';
const KEY = 'AIzaSyB8rY63pQ47D0EMwtjJ0ZSu6ULr3Xc-d9w';
export default {
  async fetch(request) {
    const m = new URL(request.url).pathname.match(/^\/f\/([a-z2-7]{32})\.ics$/);
    if (!m) return new Response('Not found', { status: 404 });
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/feeds/${m[1]}?key=${KEY}`);
    const ics = r.ok ? (await r.json()).fields?.ics?.stringValue : '';
    if (!ics) return new Response('Not found', { status: 404 });
    return new Response(ics, { headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'max-age=300' } });
  }
};
