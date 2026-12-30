// Oro Customz — automatic 2027 launch
// Keep this file next to the finished index.html in the Vercel project root.
// No edits to the website's styles.css or script.js are required.

const LAUNCH_TIME = Date.parse('2027-01-01T00:00:00-06:00');

export const config = {
  matcher: ['/', '/index', '/index.html'],
};

export default function middleware(_request: Request) {
  const serverNow = Date.now();

  // After midnight Central Time, let Vercel serve the real website.
  if (serverNow >= LAUNCH_TIME) return;

  // Before midnight, serve the approved teaser at the same URL.
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#030303"><title>Oro Customz | January 1, 2027</title><style>
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% 35%,#17130f 0%,#030303 65%);color:#c4ac8f;font-family:Arial,Helvetica,sans-serif;min-height:100vh;min-height:100svh;display:grid;grid-template-rows:1fr auto;text-align:center}main{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;animation:appear 1s ease both}.logo{width:min(280px,65vw);height:auto;margin-bottom:64px}h1{font-size:clamp(28px,5vw,52px);font-weight:400;letter-spacing:-1.5px;margin:0}.line{width:42px;height:1px;background:#c4ac8f;margin:24px 0 30px}.countdown{display:grid;grid-template-columns:repeat(4,1fr);gap:clamp(12px,4vw,36px)}.number{display:block;font-size:clamp(28px,6vw,48px);font-weight:300;font-variant-numeric:tabular-nums;color:#e2cfb8}.label{display:block;font-size:clamp(8px,2vw,10px);letter-spacing:1.5px;color:#b3b3b3;margin-top:10px}footer{padding:24px;color:#999;font-size:11px;letter-spacing:1px}@keyframes appear{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@media(prefers-reduced-motion:reduce){main{animation:none}}

html{margin:0;width:100%;height:100%;background:#030303;overflow:hidden;overscroll-behavior:none}
body{position:fixed;inset:0;width:100%;height:100%;height:100dvh;min-height:0;overflow:hidden;overscroll-behavior:none;grid-template-rows:minmax(0,1fr) auto}
main{min-height:0}
@media(max-height:520px){main{padding:12px 16px}.logo{width:min(220px,55vw);margin-bottom:20px}h1{font-size:clamp(24px,5vw,38px)}.line{margin:12px 0 14px}.number{font-size:clamp(24px,5vw,36px)}.label{margin-top:5px}footer{padding:10px}}
</style></head><body><main><img class="logo" alt="Oro Customz" src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz48c3ZnIGlkPSJMYXllcl8xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNDc3LjU0IDMyMC40OCI+PGRlZnM+PHN0eWxlPi5jbHMtMXtmaWxsOiNjNGFjOGY7fTwvc3R5bGU+PC9kZWZzPjxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTU2NS40NiwyOTUuNjJjLTEuMjYsMy44NywyLjMxLDYuOTUsNi4wMSw2Ljk2aDI4LjQ0Yy0xLjIsMy4xMy0yLjQzLDcuMzgtMy43OCw5aC0zNi43N2wtNC42Niw4LjksNDIuNS0uMDRjMTAuMDYsMCwxMi45OS0xMy45LDE0LjI2LTIxLjc0LjM1LTIuMTQtMi42Ny0zLjM0LTQuODQtMy4zOWgtMjkuODVjLS4xNS0xLjQzLDIuMzQtOC41Nyw0LjA1LTguNThoMzYuNDJsNC4yOS04Ljc1aC0zOC40N0M1NzIuNDcsMjc4LDU2OC45LDI4NS4wMiw1NjUuNDYsMjk1LjYyWk0yODYuMzcsMjg2LjQ2bC0xMS4yNiwyNS40NWMtLjY0LDEuNDMtMS4xLDQuNjIsMS4yMyw2Ljg0LDEuODEsMS43MSwzLjg1LDEuNjksNS4yNiwxLjY5aDM3LjczczQuMTktOS41Nyw0LjE5LTkuNTdsLTM3LjYxLS4xLDEwLjg1LTIzLjQ0aDM3LjM0bDQuNDItOS4yNmgtMzguMTRDMjk0Ljk1LDI3OC4wNiwyODguNjgsMjgxLjI0LDI4Ni4zNywyODYuNDZaTTcwNy42MSwyODcuNzJoMTcuOThsLTE0LjcxLDMyLjcyaDEwLjI2bDE0LjYyLTMyLjcyaDE4LjhsNC4wOC05LjY0aC00Ny4xOUw3MDcuNjEsMjg3LjcyWk00NTYuNTgsMzEwLjY2bC0zMC41Mi0uMDYsMTQuNzYtMzIuNTNoLTEwLjUzbC0xMy42MSwyOS43Yy0xLjI1LDIuNzQtMS42NSw1Ljc5LTEuMTQsOC43Ni4zNywxLjcxLDIuNjUsMy45MSw1LjAyLDMuOTFoMzIuNDljOC4wMS4wMSwxMi4wNi01LjIsMTQuODgtMTEuNDNsMTMuOTUtMzAuOTRoLTEwLjg5TDQ1Ni41OCwzMTAuNjZaTTQ0NS45NSwyMTIuNzljMy43My0zLjgyLDYuNzEtOC4wMSwxMC4wMS0xMi40N2wxMjEuOTctMTgxLjExYy40MS0uNTguOC0xLjE2LDEuMTMtMS43OCwyLjEzLTQuMDIsMi40Mi04LjQ3LjcyLTExLjg5QzU3Ny44NywxLjcxLDU3NS40OSwwLDU3MC44NiwwTDIwNy4xMy4wM2MtMjguMTcuNTItNTIuMDQsMTIuMDEtNjIuNzMsMjcuNDMsMCwwLTE4LjEyLDI2LjgyLTM5Ljc4LDU5LjAzLTMyLjU4LDQ4LjQ2LTczLjI4LDEwOS4xMi03My4yOCwxMDkuMTItMy43LDUuNTItNC4zMiwxMy4wMi0zLjI3LDE4Ljk3LDIuMiwxMi40MiwxMy4xMSwyMS4zMiwyMC41NiwyMC41MWwzNDMuNzEuMDVjMS4yMS0uMSwyLjQyLS4xOSwzLjYzLS4yOUM0MTMuNTEsMjM0LDQzMC41MSwyMjguNjYsNDQ1Ljk1LDIxMi43OVpNMzc2Ljk4LDE3Mi43M2wtMjM2Ljk2LjAyYy0yLjI3LDAtNC44My0xLjU5LTUuODEtMy4zNC0uOTQtMS42Ny0uOS01LjUyLjEzLTcuMDJsNjQuMzMtOTUuMzFjMy4yNS00Ljc2LDExLjgxLTcuNDYsMTcuNjYtNy40NmgyMzYuMzNjNC4yMiwwLDcuNCw1Ljk3LDUuMDIsOS41MmwtNjEuMTMsOTIuMzRDMzkyLjMzLDE2Ny43NywzODUuNjMsMTcyLjczLDM3Ni45OCwxNzIuNzNaTTIxMC41MSwzMDQuMTV2LTkuNzZMMCwyOTkuMjcsMjEwLjUxLDMwNC4xNVpNODkxLjQxLDI3OC4wN2gtMzAuNDhjLTcuMjYsMC0xMi40LDMuNDctMTUuMjIsOS45M2wtOS45MywyMi43NmMtLjczLDEuNjgtLjk3LDQuODkuMzQsNy4yOCwxLjM5LDIuNTEsMy45MiwyLjQxLDUuODMsMi40bDMxLjk2LS4wMmM3LjgxLS4wNCwxMS40OS02LjQsMTMuODktMTEuNzlsOS4zMi0yMC45MmMuNy0xLjU2LDEuNDktMy44Ny0uMzMtNi44OUM4OTUuMTYsMjc4LjExLDg5My4wNCwyNzguMDcsODkxLjQxLDI3OC4wN1pNODc2Ljg5LDMxMC41OWgtMzAuN3MxMC4xNi0yMi45LDEwLjE2LTIyLjloMzAuNDlTODc2Ljg5LDMxMC41OSw4NzYuODksMzEwLjU5Wk0xMjQxLjY1LDMwNC4xNWwyMTAuNTEtNC44OC0yMTAuNTEtNC44OFYzMDQuMTVaTTEzNTcuOTgsMTcxLjg5YzIwLjIxLTE3Ljc0LDM5LjMxLTM1LjQyLDU2LjQyLTU2LjUyLTI1LjM2LDEyLjU5LTUxLjEyLDE5LjAxLTc4LjkxLDE4LjczLTE5LjE4LS4xOS0zNy4zNywzLjcyLTUyLjM1LDE2LjAyLTE3LjI1LDE2LjQ4LTI1LjQyLDM5LjMxLTI1LjI0LDYzLjEuMDUsNy41MS0yLjIxLDE0Ljk3LTUuMzIsMjEuOTIsMCwwLDQuMDEtMS4xNSw5LjQyLTIuODMsMTQuMy00LjQ2LDI3Ljk2LTEwLjc2LDQwLjYtMTguNzlDMTMyMi4wOCwyMDEuMTMsMTM0MC4zNywxODcuMzQsMTM1Ny45OCwxNzEuODlaTTE0NzUuODgsNS40Yy0xLjM5LTIuMTEtNS4zLTUuMzgtOS4wOC01LjM4bC0zNTguMTQtLjAyYy0yMi45Mi4wMS00Ni45OCwxMS4zMS02MC45NSwyOC42OC0xMy43MiwxNy4wNy0yMy44MiwzNC43MS0zNS45Miw1Mi44NGwtNzYuNjYsMTE2LjI0Yy01LjksOC44My01LjY0LDIwLjQ1Ljk5LDI3Ljg4LDUuMzcsNi4wMiwxMi44OSw5LjQ3LDIxLjM0LDkuNWgyODMuNTVjNC4zMi01Ljk3LDcuMS0xMy40MSw3LTIwLjgzLS4xNy0xMy4yNiwyLjE1LTI5LjYsNy4yNS00MS45MmgtMjA4LjU3Yy0yLjYtLjA0LTUuNDQtMS41MS02LjUzLTMuNzgtMS4wNi0yLjE5LS4yNi01LjcxLjk2LTcuNDloMHM2NC45NC05NC4wNCw2NC45NC05NC4wNGM1LjAzLTYuMDYsMTYuMjMtNy40MywyNi41Mi03LjQ2aDIyNC43MmMyLjc1LjAyLDUuMDUsMi4xLDUuMzUsNC44My4xNywxLjUxLS4yLDMuMDQtMS4wNSw0LjNsLTM3LjcxLDU1Ljg5YzMxLjI2LDIuMzEsNzIuOTctNC43LDk3LjQyLTI0Ljk5bDU1LjEtODMuNjJDMTQ3OC4zMiwxMy4yNywxNDc3LjYsOC4wOSwxNDc1Ljg4LDUuNFpNMTEzNS4zOSwyODcuMzNoMjkuNjNsLTM4Ljk0LDIxLjMzYy0uMTEuMjMtMy41MSw3LjQ5LTUuNTIsMTEuNzhoNDcuNjlsNC43Mi05Ljg2aC0zMi4zMmw0MS4xNi0yMi4zNSw0LjA5LTEwLjE2aC00Ny4wM0wxMTM1LjM5LDI4Ny4zM1pNMTAwNi45MSwzMDYuMjhsLTQuODYtMjguMjFoLTExLjk3bC0xOS4zNiw0Mi4zN2gxMC45N2wxMi4zOC0yNi43OSw0LjA5LDI2Ljc5aDYuM2wyNi45OS0yNi41Mi0xMC4yOSwyNi41Mmg5Ljg1bDE4LjM3LTQyLjM3aC0xMi42NEwxMDA2LjkxLDMwNi4yOFpNODUzLjY2LDE1Ni4zOWgzMy45YzE5Ljg4LS4zNiwzOS44OC05Ljg1LDUxLjE2LTI2LjYzbDYwLjg4LTkwLjUzYzUuMjYtNy44Myw4LjQ0LTE2LjIyLDUuNTMtMjUuNjdDMTAwMi42NCw1LjUsOTk0Ljk2LDAsOTg1LjY2LDBoLTM1Ny4wOGwtMzIuODMsNDkuNThjLTEuMTcsMS43NS0xLjgsMy44NS0xLjYsNS45NS4wMy4zOC40NCw0LjA5LDQuNTQsNC4wOWgyOTEuMDdjMi42OS4wMSw1LjQ4LjMzLDYuNDksMi44LjYzLDEuNTQtLjA0LDQuMDgtLjgyLDUuMjJsLTE0LjI1LDIwLjg1Yy0zLjU5LDUuMjYtOC41Nyw3LjgyLTE1LjQsNy44MWwtMjkzLjU3LS4wM2MtMy4yNiwwLTguNDgsMS42NS0xMC4wNyw0LjA1bC04Mi45MywxMjYuOThjLS44LDEuMi0xLjE2LDQuNzMtLjM2LDUuNzIuOC45OSwzLjM5LDIuMTIsNC45LDIuMTJoNjUuMzljNi4xOS4wMiw4LjQxLTIuNDksMTEuNTctNy4xNWw0MS45LTYzLjhjMy4wOC00LjU3LDcuMTQtOC4xOSwxMi44My04LjE5aDE0My44OGw0Ny44OCw3Mi45N2MxLjY4LDIuNiwzLjA4LDQuNiw1LjY5LDUuNjIsMS4wMy40LDIuMTMuNTUsMy4yMy41NWg3Ny42OWMuODEsMCwxLjYtLjIsMi4zMS0uNTgsMS4zNS0uNzMsMi42NS0xLjYyLDIuOTMtMi41MS4yOS0uOTEtLjYyLTMuMTctMS4yMi00LjE1TDg1My42NiwxNTYuMzlaIi8+PC9zdmc+"><h1>January 1, 2027.</h1><div class="line"></div><div class="countdown" role="group" aria-label="Countdown to January 1, 2027, midnight Central Standard Time"><div><span class="number" id="days">00</span><span class="label">DAYS</span></div><div><span class="number" id="hours">00</span><span class="label">HOURS</span></div><div><span class="number" id="minutes">00</span><span class="label">MINUTES</span></div><div><span class="number" id="seconds">00</span><span class="label">SECONDS</span></div></div></main><footer>© <span id="year">2026</span> Oro Customz · Houston, TX</footer><script>
const target = ${LAUNCH_TIME};
const serverNow = ${serverNow};
const startWall = Date.now();
const startMonotonic = performance.now();
const ids = ['days', 'hours', 'minutes', 'seconds'];
let reloading = false;

function tick() {
  const elapsed = Math.max(0, Date.now() - startWall,
    performance.now() - startMonotonic);
  const remaining = Math.max(0, target - serverNow - elapsed);
  const s = Math.ceil(remaining / 1000);
  const values = [Math.floor(s / 86400), Math.floor(s / 3600) % 24,
    Math.floor(s / 60) % 60, s % 60];

  ids.forEach((id, i) => {
    document.getElementById(id).textContent =
      String(values[i]).padStart(2, '0');
  });

  document.getElementById('year').textContent = new Intl.DateTimeFormat(
    'en-US', {timeZone: 'America/Chicago', year: 'numeric'}
  ).format(new Date(serverNow + elapsed));

  if (remaining === 0 && !reloading) {
    reloading = true;
    // Give the browser one frame to show zero, then request the live homepage.
    setTimeout(() => window.location.reload(), 200);
  }
}

tick();
setInterval(tick, 250);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) tick();
});
window.addEventListener('pageshow', tick);
</script></body></html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0, must-revalidate',
      'CDN-Cache-Control': 'no-store',
      'Vercel-CDN-Cache-Control': 'no-store',
      'X-Oro-Launch': 'teaser',
    },
  });
}
