import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
import assert from "node:assert/strict";

// Exercise the real production server at the exact Brisbane expiry boundary.
// The clock override is confined to this child process, never the application.
const directory = await mkdtemp(join(tmpdir(), "no-pressure-expiry-"));
try {
  const clock = join(directory, "clock.cjs");
  await writeFile(clock, 'Date.now = () => Date.parse("2026-12-23T00:00:00+10:00");\n');
  const child = spawn(process.execPath, ["tests/http-smoke.mjs"], {
    env: { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS || ""} --require ${clock}`, QUOTE_SMOKE_PORT: "3086" },
    stdio: "inherit",
  });
  const [code] = await once(child, "exit");
  assert.equal(code, 0, "Expired production page, enquiries, metadata and existing HTTP checks must pass");
  console.log("Expiry HTTP checks passed at 23 December 2026 00:00 Australia/Brisbane.");
} finally {
  await rm(directory, { recursive: true, force: true });
}
