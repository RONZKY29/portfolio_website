// Run against `npm start` on a LOCAL development instance with no model key.
// This intentionally refuses remote targets; tests create synthetic demo runs.
import assert from "node:assert/strict";

const base = new URL(process.env.LAB_TEST_URL || "http://127.0.0.1:3100");
assert.ok(["localhost", "127.0.0.1", "[::1]"].includes(base.hostname), "Use a local server, not production");
const url = path => new URL(path, base);
const status = await fetch(url("/api/ops/runs")).then(r => r.json());
assert.equal(status.liveModel, false, "Run the smoke test without a model key");
assert.equal(status.durable, false, "Run with isolated ephemeral storage");
const request = (body) => fetch(url("/api/ops/run"), {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
});

async function streamed(agent) {
  const res = await request({ agent, stream: true });
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type") || "", /application\/x-ndjson/);
  const events = (await res.text()).trim().split("\n").map(line => JSON.parse(line));
  const initial = events[0];
  const final = events.at(-1);
  assert.equal(initial.type, "started");
  const id = initial.run.id;
  assert.equal(initial.run.mode, "tool-sandbox");
  assert.equal(final.type, "complete");
  assert.equal(final.status, "done");
  assert.ok(final.result?.length > 20);
  assert.ok(events.some(event => event.type === "step" && event.step.type === "tool"));
  assert.ok(events.slice(1).every(event => event.id === id), "A stream must contain only this run");
  return { id, result: final.result, count: events.length };
}

// Two concurrent runs of the same agent must never borrow one another's trace.
const [a, b] = await Promise.all([streamed("analyst"), streamed("analyst")]);
assert.notEqual(a.id, b.id);
const report = await streamed("reporter");
assert.match(report.result, /WalkWell Weekly/i);
assert.match(report.result, /Product \| Sales \| Units/i);

const old = await request({ agent: "qa" });
assert.equal(old.status, 200);
const oldData = await old.json();
assert.equal(oldData.run.status, "done");
assert.equal(oldData.run.mode, "tool-sandbox");
const bad = await request({ agent: "unknown", stream: true });
assert.equal(bad.status, 400);
console.log("PASS: concurrent isolated traces, report deliverable, legacy JSON client, invalid agent guard.");
console.log(`Stream event counts: analyst ${a.count}/${b.count}, reporter ${report.count}`);
