// Warm the primary navigation first, without claiming failed routes are ready.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const port = process.env.PORT || "3000";
const base = `http://localhost:${port}`;
const routes = ["/", "/videos/", "/categories/", "/creators/", "/about/", "/services/", "/contact/", "/collaborate/", "/work/", "/case-studies/"];
const next = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--turbopack", "-p", port], { stdio: "inherit" });
let stopping = false;
const stop = () => { stopping = true; next.kill(); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
next.on("exit", (code) => process.exit(code ?? 0));
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
async function warm(route) {
  const response = await fetch(base + route, { signal: AbortSignal.timeout(120000) });
  await response.arrayBuffer();
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}
(async () => {
  let ready = false;
  for (let i = 0; i < 60 && !stopping; i++) {
    try { await warm("/"); ready = true; break; }
    catch { await wait(1000); }
  }
  if (!ready || stopping) return;
  const failed = [];
  for (const route of routes.slice(1)) {
    if (stopping) return;
    try { await warm(route); }
    catch (error) { failed.push(route); console.warn(`Warm-up failed for ${route}: ${error.message}`); }
  }
  console.log(`\nNavigation warm-up: ${routes.length - failed.length}/${routes.length} routes loaded. Development mode may still recompile after edits.`);
})();
