// Run against a production build. Each pass gets a throwaway browser profile.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const baseURL = process.env.QA_URL || "http://127.0.0.1:3188";
const browser = await chromium.launch({channel: process.env.QA_BROWSER || undefined});
const external = new Set();
const routes = ["/","/socials","/join","/about","/calendar","/compete","/compete/roleplay","/compete/practice"];
const clusters = ["marketing","finance","hospitality-tourism","entrepreneurship","business-management"];
const bank = clusters.flatMap(slug => JSON.parse(readFileSync(`src/data/questions/${slug}.ts`,"utf8").match(/=\s*(\[[\s\S]*\]);?\s*$/)[1]));
const normalize = text => text.replace(/\s+/g, " ").trim();
async function verify(width) {
  const ctx = await browser.newContext({baseURL, viewport:{width,height:900}, reducedMotion:"reduce"});
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.setDefaultTimeout(10000);
  const goto = async path => {
    const res = await page.goto(path,{waitUntil:"domcontentloaded"});
    assert.equal(res.status(),200);
    await page.locator("main h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
  };
  const btn = name => page.getByRole("button",{name,exact:typeof name === "string"}).first();
  const click = name => btn(name).click();
  const confirm = accept => page.once("dialog",d => accept ? d.accept() : d.dismiss());
  const checkWidth = async () => assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url());
  const collect = async (scope = page) => {
    // Exercise each link without launching email, sending a form, or leaving
    // the chapter site. Check the destination separately with QA_LINKS.
    for (const anchor of await scope.locator("a[href^='https:'],a[href^='mailto:']").all()) {
      const href = await anchor.getAttribute("href");
      await anchor.evaluate(el => el.addEventListener("click", e => {
        e.preventDefault();
        el.dataset.clicked = el.href;
      }, {once:true}));
      if (await anchor.innerText() === "Open Google Calendar") {
        await anchor.focus();
        await page.keyboard.press("Enter");
      } else {
        await anchor.click();
      }
      assert.equal(await anchor.getAttribute("data-clicked"), new URL(href).href);
      external.add(href);
    }
  };
  let links = 0;
  for (const path of routes) {
    await goto(path);
    const main = page.locator("main");
    await checkWidth();
    await collect();
    if (path === "/") {
      assert.match(await main.innerText(),/We compete at the district, state, and international levels\./);
      assert.match(await main.innerText(),/300\+/);
    }
    if (path === "/about") assert.match(await main.innerText(),/We cover various topics at meetings\./);
    if (path === "/socials") {
      assert.equal(await main.locator("button[aria-pressed]").count(),0);
      assert.doesNotMatch(await main.innerText(),/From practice in Room/);
    }
    if (path === "/socials" || path === "/") {
      const photos = main.locator("button[aria-haspopup=dialog]");
      assert.equal(await photos.count(),path === "/" ? 5 : 14);
      for (const photo of await photos.all()) {
        await photo.click();
        const dialog = page.locator("dialog[open]");
        await dialog.waitFor();
        assert((await photo.innerText()).includes(await dialog.locator("h3").innerText()));
        await dialog.locator("img").evaluate(img=>img.decode());
        await collect(dialog);
        await click("Close photo preview");
        await dialog.waitFor({state:"hidden"});
      }
    }
    if (path === "/join") {
      const faqs = main.locator("button[aria-expanded]");
      assert(await faqs.count()>0);
      for (const faq of await faqs.all()) {
        if (await faq.getAttribute("aria-expanded")==="true") await faq.click();
        await faq.click();
        assert.equal(await faq.getAttribute("aria-expanded"),"true");
        await faq.click();
        assert.equal(await faq.getAttribute("aria-expanded"),"false");
      }
    }
    if (path === "/calendar") console.log(width,"calendar", (await main.innerText()).slice(100,260));
    if (path === "/" && width < 768) await click("Toggle menu");
    const selector = (path === "/" ? "header a[href^='/'],footer a[href^='/']," : "") + "main a[href^='/']";
    const anchors = page.locator(selector);
    const targets = await anchors.evaluateAll(list=>list.map(a=>a.href));
    for (const [i,url] of targets.entries()) {
      if (width<768 && await anchors.nth(i).isHidden()) await click("Toggle menu");
      await anchors.nth(i).click();
      await page.waitForURL(url);
      await page.locator("main h1").waitFor();
      const slug = new URL(url).searchParams.get("cluster");
      if (slug) await btn(new RegExp("^0"+(clusters.indexOf(slug)+1)+" ")).waitFor();
      if (slug) assert.equal(await btn(new RegExp("^0"+(clusters.indexOf(slug)+1)+" ")).getAttribute("aria-pressed"),"true");
      links++;
      await goto(path);
    }
    console.log(width,path,"OK");
  }
  const panel = page.locator('[aria-label="Practice question"]');
  const prompt = panel.locator("h2");
  const opts = panel.locator("button[aria-pressed]");
  const answer = async correct => {
    const text = normalize(await prompt.innerText());
    const q = bank.find(item=>normalize(item.prompt)===text);
    assert(q,text);
    const choice = q.choices[(q.correctIndex + (correct ? 0 : 1)) % 4];
    await opts.filter({has:page.getByText(choice,{exact:true})}).click();
    await page.getByRole("status").filter({hasText:correct ? /^Correct/ : /^Incorrect/}).waitFor();
    await checkWidth();
  };
  await page.locator("summary").click();
  assert(await page.locator("details[open]").count());
  await page.locator("summary").click();
  for (const level of ["Easy","Medium","Hard","All"]) {
    await click(level);
    assert.equal(await btn(level).getAttribute("aria-pressed"),"true");
  }
  for (const label of [/^All \(/,/^100 Qs/,/^25 Qs/,/^10 Qs/]) {
    await click(label);
    assert.equal(await btn(label).getAttribute("aria-pressed"),"true");
    assert.equal(await btn("State").isDisabled(),label.source.includes("All"));
  }
  await click(/^Exam ·/);
  await click(/^Study/);
  await click("State");
  for (const [i,slug] of clusters.entries()) {
    await click(new RegExp("^0"+(i+1)+" "));
    await click(/^Start /);
    await prompt.waitFor();
    await answer(false);
    await click("Next Question");
    await answer(true);
    await click("Previous");
    await click(/^Question 10,/);
    await click(/Finish & See Breakdown/);
    await page.getByText("1 / 10 correct").waitFor();
    await checkWidth();
    for (const filter of [/^Correct \(1\)/,/^Missed \/ Unanswered \(9\)/,/^All \(10\)/]) {
      await click(filter);
      assert.equal(await btn(filter).getAttribute("aria-pressed"),"true");
    }
    await click(/^Practice this topic/);
    await prompt.waitFor();
    await click("Switch");
    await click(/^Retry past mistakes/);
    await answer(false);
    await btn("Done Practicing").click();
    await click(/^Retry Missed/);
    await answer(false);
    await btn("Done Practicing").click();
    await click(/^New .* Set$/);
    await answer(true);
    confirm(false);
    await click("Switch");
    await prompt.waitFor();
    confirm(true);
    await click("Switch");
    if (await btn("Clear").count()) {
      confirm(false);
      await click("Clear");
      confirm(true);
      await click("Clear");
      await btn("Clear").waitFor({state:"hidden"});
    }
    console.log(width,slug,"study and retakes OK");
  }
  await click("District");
  await click(/^Exam ·/);
  await click(/^Start /);
  await prompt.waitFor();
  for (let i=0;i<4;i++) {
    await opts.nth(i).click();
    assert.equal(await opts.nth(i).getAttribute("aria-pressed"),"true");
  }
  assert.equal(await panel.getByRole("status").count(),0);
  for (let i=2;i<=10;i++) await click(new RegExp("^Question "+i+","));
  confirm(true);
  await page.getByRole("button",{name:"Done Practicing"}).last().click();
  await page.getByText(/Attempted 1 of 10 /).waitFor();
  await click("Switch Cluster");
  assert.deepEqual(errors,[]);
  console.log(width,links,"navigation clicks, exam submission OK");
  await ctx.close();
}
try {
  await Promise.all([verify(390),verify(1366)]);
  console.log("Outbound destinations",external.size);
  if (process.env.QA_LINKS) {
    const ctx = await browser.newContext();
    for (const url of external) {
      if (url.startsWith("mailto:")) {assert.match(url,/^mailto:[^@]+@sycamoreschools\.org$/); continue;}
      const res = await ctx.request.get(url,{timeout:12000}).catch(()=>null);
      console.log(res?.status(),new URL(url).hostname,new URL(url).pathname.slice(-24), res && new URL(res.url()).hostname);
      await res?.dispose();
    }
  }
} finally {
  await browser.close();
}
