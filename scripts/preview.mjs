// Production-mode local preview with the existing server-side contact route.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const command = process.argv[2];
if (!["build", "start"].includes(command)) throw new Error("Expected build or start");
const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), command, ...process.argv.slice(3)], { stdio: "inherit", env: { ...process.env, SALTSNAP_SERVER_PREVIEW: "1" } });
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
child.on("exit", code => { process.exitCode = code ?? 1; });
