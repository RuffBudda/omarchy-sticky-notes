// Tests for link detection and rendering in Panel.qml.
// Run: node tests/links.test.mjs
//
// The patterns and the length limit are read from Panel.qml, so this test
// always checks the code that the plugin runs.
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const qml = readFileSync(new URL("../Panel.qml", import.meta.url), "utf8");

const scanMax = Number(qml.match(/readonly property int linkScanMax: (\d+)/)[1]);
const detect = new RegExp(qml.match(/&& \/(.+)\/\.test\(body\.text\)/)[1]);
const render = new RegExp(qml.match(/\.replace\(\/(\\\[\(.+)\/g, '<a href="\$2">\$1<\/a>'\)/)[1], "g");

const hasLinks = (t) => t.length <= scanMax && detect.test(t);
const renderLinks = (raw) =>
  String(raw || "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
    .replace(render, '<a href="$2">$1</a>')
    .replace(/\n/g, "<br/>");

let failed = 0;
function test(name, fn) {
  try { fn(); console.log("ok   " + name); }
  catch (e) { failed++; console.log("FAIL " + name + "\n     " + e.message); }
}
function ms(fn) { const t = process.hrtime.bigint(); fn(); return Number(process.hrtime.bigint() - t) / 1e6; }

// Usual links: the same result as before the fix.
test("finds a Markdown link", () => assert.equal(hasLinks("see [Omarchy](https://omarchy.org) now"), true));
test("finds an http link", () => assert.equal(hasLinks("[a](http://x.y)"), true));
test("plain text has no link", () => assert.equal(hasLinks("no links here [just brackets]"), false));
test("other schemes do not open", () => assert.equal(hasLinks("[x](javascript:alert(1))"), false));
test("renders a link and keeps other text", () =>
  assert.equal(renderLinks("a [b](https://c.d) e\nf"), 'a <a href="https://c.d">b</a> e<br/>f'));
test("escapes HTML before links", () =>
  assert.equal(renderLinks('<i>"x"</i> [y](https://z.w)'), '&lt;i&gt;&quot;x&quot;&lt;/i&gt; <a href="https://z.w">y</a>'));
test("a quote cannot leave the href", () =>
  assert.equal(renderLinks('[a](https://x.y"onmouseover=z)'), '<a href="https://x.y&quot;onmouseover=z">a</a>'));

// Limits.
test("a note over the limit shows plain text", () =>
  assert.equal(hasLinks("[a](https://b.c) " + "x".repeat(scanMax)), false));
test("a note at the limit still finds links", () => {
  const t = "[a](https://b.c) ";
  assert.equal(hasLinks(t + "x".repeat(scanMax - t.length)), true);
});

// Speed: text that made the old patterns take time in proportion to the square of its length.
const slow = {
  "many [": "[".repeat(scanMax),
  "many [x](https://": "[x](https://".repeat(Math.floor(scanMax / 12)),
  "long label": "[" + "a".repeat(scanMax - 1),
};
for (const [name, text] of Object.entries(slow)) {
  test(`detect is fast: ${name}`, () => { const t = ms(() => hasLinks(text)); assert.ok(t < 50, `${t.toFixed(1)} ms`); });
  test(`render is fast: ${name}`, () => { const t = ms(() => renderLinks(text)); assert.ok(t < 50, `${t.toFixed(1)} ms`); });
}

console.log(failed ? `\n${failed} failed` : "\nall passed");
process.exit(failed ? 1 : 0);
