import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const base = process.env.QA_URL || "http://127.0.0.1:3188";
const browser = await chromium.launch({ channel: process.env.QA_BROWSER || undefined });
const context = await browser.newContext({ baseURL: base, reducedMotion: "reduce" });
const page = await context.newPage();
page.setDefaultTimeout(12000);
const failures = [];
page.on("pageerror", err => failures.push(err.message));
page.on("response", res => {
  if (res.url().startsWith(base) && res.status() >= 400) failures.push(res.url());
});
const button = name => page.getByRole("button", { name }).first();
const click = name => button(name).click();
async function inspect(name) {
  const widths = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  if (widths[0] > widths[1]) failures.push([name, widths]);
  const scan = new AxeBuilder({page});
  if (name === "/calendar") {
    const iframe = page.locator("iframe[title='Sycamore DECA Google Calendar']");
    if (await iframe.isHidden()) await page.locator("label[for=show-month]").click();
    const src = await iframe.getAttribute("src");
    assert.equal(new URL(src).hostname, "calendar.google.com");
    assert(await page.locator("main a").evaluateAll((links, url)=>links.some(link=>link.href===url), src));
    // Google owns the cross-origin document. Surface its issues separately.
    const embedded = await new AxeBuilder({page}).analyze();
    console.log("Google Calendar frame", embedded.violations.flatMap(v =>
      v.nodes.filter(n=>n.target.length>1).map(n=>[v.id,n.target])));
    scan.exclude("iframe");
  }
  const { violations } = await scan.analyze();
  for (const v of violations.filter(v => ["critical","serious"].includes(v.impact))) {
    failures.push([name, v.id, v.nodes.length, v.nodes[0].html.slice(0,150), v.nodes[0].failureSummary]);
  }
  console.log(name, widths, violations.map(v=>v.id));
}
try {
  const links = new Set();
  const titles = new Set();
  const origin = "https://sycamoredeca.com";
  const sitemap = await context.request.get("/sitemap.xml");
  assert.equal(sitemap.status(), 200);
  const indexed = new Set([...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).href));
  const robots = await context.request.get("/robots.txt");
  assert.equal(robots.status(), 200);
  assert((await robots.text()).includes("Sitemap: " + origin + "/sitemap.xml"));
  for (const path of ["/favicon.ico", "/apple-icon.png"]) {
    const icon = await context.request.get(path);
    assert.equal(icon.status(), 200);
    assert.match(icon.headers()["content-type"], /^image\//);
  }
  const missing = await context.request.get("/missing-page-check");
  assert.equal(missing.status(), 404);
  assert((await missing.text()).includes("Page not found"));
  for (const route of ["/", "/about", "/join", "/socials", "/calendar", "/compete", "/compete/roleplay", "/compete/practice?cluster=finance"]) {
    await page.setViewportSize({ width: 1366, height: 900 });
    const res = await page.goto(route, {waitUntil:"domcontentloaded"});
    assert.equal(res.status(), 200);
    await page.locator("main h1").first().waitFor();
    const canonical = new URL(route.split("?")[0], origin).href;
    assert(indexed.delete(canonical), canonical);
    assert.equal(new URL(await page.locator('link[rel="canonical"]').getAttribute("href")).href, canonical);
    assert.equal(new URL(await page.locator('meta[property="og:url"]').getAttribute("content")).href, canonical);
    assert.equal(res.headers()["x-content-type-options"], "nosniff");
    const title = await page.title();
    assert(title.includes("Sycamore DECA") && !titles.has(title), title);
    titles.add(title);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1366, 768, 375, 320]) {
      await page.setViewportSize({ width, height: 840 });
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) failures.push([route, width, "overflow"]);
    }
    await inspect(route);
    const paths = await page.locator("a[href^='/']").evaluateAll(a => a.map(link=>link.pathname));
    paths.forEach(path=>links.add(path));
    await page.locator("main img").evaluateAll(imgs=>Promise.all(imgs.map(img=>{
      img.loading = "eager";
      return img.decode();
    })));
    if (route === "/") {
      await click("Toggle menu");
      await page.locator("nav:visible").first().waitFor();
      await page.keyboard.press("Escape");
      assert.equal(await button("Toggle menu").getAttribute("aria-expanded"), "false");
    }
    if (route === "/join") {
      assert.equal(await page.getByText(/currently taking a marketing class/).count(), 2);
      const faq = page.locator("main button[aria-expanded=false]").first();
      const title = await faq.innerText();
      await faq.click();
      assert.equal(await button(title).getAttribute("aria-expanded"), "true");
    }
    if (route === "/socials") {
      const photo = page.locator("button[aria-haspopup=dialog]").first();
      await photo.click();
      await page.locator("dialog[open]").waitFor();
      await page.keyboard.press("Escape");
      await page.locator("dialog[open]").waitFor({ state:"hidden" });
    }
    if (route === "/compete/roleplay") {
      assert.deepEqual(await page.locator("main tbody tr").evaluateAll(rows =>
        rows.map(row => [...row.querySelectorAll("td")].map(cell => cell.textContent))
      ), [["10 min", "10 min"], ["30 min", "15 min"], ["20 min", "10 min"]]);
      assert.equal(await page.locator("main a[target='_blank']").count(), 6);
      assert.equal(await page.getByText(/Northgate Outfitters/).count(), 0);
    }
  }
  assert.equal(indexed.size, 0);
  for (const path of links) assert.equal((await context.request.get(path)).status(), 200, path);
  console.log("Internal links", links.size);
  await button(/^Start practice/).waitFor();
  await page.evaluate(() => localStorage.setItem("sycamore-deca-mistakes-v1", '{"marketing":3}'));
  await page.goto("/compete/practice?cluster=invalid");
  await click(/^10$/i);
  await click(/^Start practice/);
  const bank = JSON.parse(readFileSync("src/data/questions/marketing.ts","utf8").match(/=\s*(\[[\s\S]*\]);?\s*$/)[1]);
  const prompt = page.locator('[aria-label="Practice question"] h2');
  async function answer(correct) {
    const text = await prompt.innerText();
    const q = bank.find(item => item.prompt.replace(/\s+/g," ").trim() === text.replace(/\s+/g," ").trim());
    assert(q, text);
    await page.getByText(q.choices[(q.correctIndex + (correct ? 0 : 1)) % 4], {exact:true}).first().click();
    await page.getByRole("status").filter({hasText:correct ? /^Correct/i : /^Incorrect/i}).waitFor();
  }
  await answer(false);
  await inspect("Study");
  await page.keyboard.press("ArrowRight");
  await page.getByText("Question 2 of 10",{exact:true}).waitFor();
  await answer(true);
  await click(/Finish set/i);
  await page.getByText("1 / 10 correct").waitFor();
  await inspect("Results");
  await click(/Switch subject/i);
  await page.reload();
  await click(/Retry past mistakes/i);
  await answer(true);
  await click(/Finish set/i);
  await click(/Switch subject/i);
  await page.reload();
  await button(/^Start practice/).waitFor();
  assert.equal(await button(/Retry past mistakes/i).count(),0);
  await page.clock.install();
  await click(/^100$/i);
  await click(/Exam · 60 min/i);
  await click(/^Start exam/);
  await prompt.waitFor();
  await click(/^Questions ·/);
  await page.keyboard.press("Control+a");
  await button("Question 1, unanswered").waitFor();
  await page.keyboard.press("a");
  await button("Question 1, answered").waitFor();
  page.once("dialog", dialog => dialog.dismiss());
  await click(/Finish set/i);
  await prompt.waitFor();
  await page.clock.fastForward(3601000);
  await page.getByText(/Attempted 1 of 100/i).waitFor();
  console.log("Study, scoring, mistakes, exam and timeout passed");
} finally {
  await browser.close();
  if (failures.length) {
    console.error(failures);
    process.exitCode = 1;
  }
}
