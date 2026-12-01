import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const origin = "http://127.0.0.1:4173";
const debug = "http://127.0.0.1:9222";
const profile = await mkdtemp(join(tmpdir(), "horus-browser-"));
const preview = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", "4173", "--strictPort"], { stdio: "inherit" });
let browser;
let socket;
async function eventually(fn, label) {
  for (let attempt = 0; attempt < 80; attempt++) {
    try {
      const value = await fn();
      if (value) return value;
    } catch { /* wait for local browser/server startup */ }
    await delay(250);
  }
  throw new Error(label);
}
try {
  await eventually(async () => (await fetch(origin)).ok, "Preview did not start");
  browser = spawn(process.env.CHROME_BIN || "google-chrome", [
    "--headless=new", "--no-sandbox", "--disable-dev-shm-usage",
    "--no-first-run", "--no-default-browser-check", "--remote-debugging-address=127.0.0.1",
    "--remote-debugging-port=9222", "--user-data-dir=" + profile,
    "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "about:blank",
  ], { stdio: "ignore" });
  const target = await eventually(async () => (await (await fetch(debug + "/json/list")).json()).find(item => item.type === "page"), "Browser did not start");
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  let nextId = 0;
  function call(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++nextId;
      const timeout = setTimeout(() => {
        socket.removeEventListener("message", onMessage);
        reject(new Error(method + " timed out"));
      }, 15000);
      function onMessage(event) {
        const message = JSON.parse(event.data);
        if (message.id !== id) return;
        clearTimeout(timeout);
        socket.removeEventListener("message", onMessage);
        if (message.error) reject(new Error(JSON.stringify(message.error)));
        else resolve(message.result);
      }
      socket.addEventListener("message", onMessage);
      socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  await call("Page.navigate", { url: origin + "/horus-system" });
  await eventually(() => evaluate('Boolean(document.querySelector(".horus-product"))'), "Product page did not render");
  assert.equal(await evaluate('document.querySelector(\'.horus-download-grid a\').getAttribute("href")'), "https://apps.microsoft.com/detail/9P74DKR6BX2Q");
  assert.equal(await evaluate('document.querySelector(".horus-store-pending").disabled'), true);
  assert.match(await evaluate('document.querySelector(".horus-store-pending").textContent'), /Coming soon/);
  assert.equal(await evaluate('document.querySelectorAll(".horus-gallery img").length'), 5);
  for (const src of await evaluate('Array.from(document.querySelectorAll(".horus-gallery img"), img => img.src)')) {
    const response = await fetch(src);
    assert.ok(response.ok && response.headers.get("content-type")?.startsWith("image/"), src);
  }
  for (const language of ["en", "ar"]) {
    await evaluate('document.querySelector(\'.horus-language button[lang="' + language + '"]\').click()');
    await eventually(() => evaluate('document.querySelector(".horus-product").lang === "' + language + '"'), "Language change did not render");
    assert.equal(await evaluate('document.querySelector(".horus-product").dir'), language === "ar" ? "rtl" : "ltr");
    for (const width of [1440, 820, 390]) {
      await call("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      await delay(150);
      const sizes = await evaluate('({viewport: innerWidth, document: document.documentElement.scrollWidth, columns: getComputedStyle(document.querySelector(".horus-download-grid")).gridTemplateColumns.split(" ").length})');
      assert.equal(sizes.viewport, width);
      assert.ok(sizes.document <= width + 1, language + " horizontal overflow at " + width + ": " + JSON.stringify(sizes));
      assert.equal(sizes.columns, width <= 640 ? 1 : 2);
      console.log("PASS product layout", language, width);
    }
  }
  await call("Page.navigate", { url: origin });
  await eventually(() => evaluate('document.querySelectorAll(".project-card").length >= 4'), "Project cards did not render");
  const projects = await evaluate('Array.from(document.querySelectorAll(".project-card"), card => ({title: card.querySelector("h3").textContent, links: Array.from(card.querySelectorAll(".project-links a"), link => link.getAttribute("href")), hasLinkRow: Boolean(card.querySelector(".project-links"))}))');
  assert.deepEqual(projects.find(item => item.title === "H.O.R.U.S System").links, ["/horus-system"]);
  for (const title of ["Tools Tracking Demo", "Excel Workforce Scheduler"]) {
    assert.equal(projects.find(item => item.title === title).hasLinkRow, false, title);
  }
  console.log("PASS official link, Android placeholder, screenshots, language and project links");
} finally {
  socket?.close();
  browser?.kill();
  preview.kill();
  await delay(500);
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
