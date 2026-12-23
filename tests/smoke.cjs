// Run with Node.js and Playwright installed: node tests/smoke.cjs [http://127.0.0.1:8786/]
// Without a URL, run against the local HTML file.
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.FIDE_PLAYWRIGHT_PATH || "playwright");

const url = process.argv[2] || pathToFileURL(path.join(__dirname, "../site/index.html")).href;
const root = new URL(".", url).href;
const sectionOrder = [".hero", "#work", "#services", "#about", "#reviews", "#included", "#process", "#faq", "#start", "#contacts"];
const serviceTypes = ["landing", "corporate", "shop", "shopify", "unknown"];

async function follow(page, link, hash) {
  await link.press("Enter");
  await page.waitForURL((address) => address.hash === hash);
}

async function checkMenu(page) {
  const menu = page.locator('[data-open="menu"]');
  const dialog = page.locator("#details");
  assert.equal(await dialog.locator("#brief").count(), 0);

  if (!(await menu.isVisible())) {
    await follow(page, page.locator('.masthead-nav a[href="#services"]'), "#services");
    await follow(page, page.locator('.masthead a[href="#start"]').filter({ visible: true }), "#start");
    return;
  }

  await menu.press("Space");
  assert.equal(await dialog.isVisible(), true);
  assert.equal(await menu.getAttribute("aria-expanded"), "true");
  assert.equal(await dialog.getByRole("heading", { name: "Меню", exact: true }).count(), 1);
  assert.equal(await page.evaluate(() => document.activeElement.id), "dialog-title");

  await page.keyboard.press("Escape");
  assert.equal(await dialog.isVisible(), false);
  await page.waitForFunction(() => document.activeElement?.dataset.open === "menu" &&
    document.activeElement.getAttribute("aria-expanded") === "false"
  );

  await menu.press("Enter");
  await dialog.locator(".close-button").press("Enter");
  assert.equal(await dialog.isVisible(), false);
  await page.waitForFunction(() => document.activeElement?.dataset.open === "menu");

  for (const hash of ["#services", "#start", "#contacts"]) {
    await menu.press("Enter");
    await follow(page, dialog.locator(`a[href="${hash}"]`), hash);
    assert.equal(await dialog.isVisible(), false);
    await page.waitForFunction((section) => document.activeElement === document.querySelector(`${section} h2`), hash);
  }
}

async function checkBrief(page) {
  const form = page.locator("#start form.brief-editor");
  const service = form.locator("#service");
  const brief = form.locator("#brief");
  const description = form.locator("#service-description");
  const copy = form.getByRole("button", { name: "Скопировать бриф", exact: true });
  const status = form.getByRole("status");
  const language = page.locator("#language");
  const drafts = {
    shop: "Магазин с каталогом\nПроверочный черновик 76106",
    landing: "Черновик лендинга 76106",
  };

  assert.equal(await service.inputValue(), "unknown");
  assert.equal(await form.locator("[name]").count(), 0);
  assert.equal(await copy.getAttribute("type"), "button");
  await follow(page, page.locator('.hero a[href="#services"]'), "#services");
  assert.equal(await page.evaluate(() => document.activeElement.id), "services");

  const descriptions = new Set();
  for (const type of serviceTypes) {
    await follow(page, page.locator(`#services a[data-service="${type}"][href="#start"]`), "#start");
    assert.equal(await page.evaluate(() => document.activeElement.id), "start");
    assert.equal(await page.locator("#details").isVisible(), false);
    assert.equal(await service.inputValue(), type);
    const option = await service.locator("option:checked").textContent();
    assert.equal((await brief.inputValue()).split("\n")[0], `Тип проекта: ${option}`);
    const note = await description.textContent();
    assert.ok(note.trim());
    descriptions.add(note);
  }
  assert.equal(descriptions.size, serviceTypes.length);

  await service.selectOption("shop");
  await brief.fill(drafts.shop);
  await copy.press("Enter");
  await page.waitForFunction((value) => window.testClipboard === value, drafts.shop);
  assert.equal(await status.textContent(), "Бриф скопирован.");

  await page.evaluate(() => { window.testManualCopy = true; });
  await copy.click();
  assert.match(await status.textContent(), /Текст выделен/);
  assert.equal(await status.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    return bounds.top >= 0 && bounds.bottom <= innerHeight;
  }), true);
  assert.equal(await brief.evaluate((field) => field.selectionEnd - field.selectionStart), drafts.shop.length);

  await brief.fill("");
  await service.selectOption("landing");
  await brief.fill(drafts.landing);
  await service.selectOption("shop");
  assert.equal(await brief.inputValue(), "");
  await copy.click();
  assert.equal(await status.textContent(), "Добавьте текст в черновик брифа.");
  assert.equal(await page.evaluate(() => document.activeElement.id), "brief");
  assert.equal(await page.evaluate(() => window.testClipboard), drafts.shop);

  await brief.fill(drafts.shop);
  await follow(page, page.locator('.hero a[href="#services"]'), "#services");
  await follow(page, page.locator('#services a[data-service="landing"]'), "#start");
  assert.equal(await brief.inputValue(), drafts.landing);
  await follow(page, page.locator('#services a[data-service="shop"]'), "#start");
  assert.equal(await brief.inputValue(), drafts.shop);

  const prevented = await form.evaluate((element) => {
    let blocked = false;
    element.addEventListener("submit", (event) => { blocked = event.defaultPrevented; }, { once: true });
    element.requestSubmit();
    return blocked;
  });
  assert.equal(prevented, true);
  assert.equal(new URL(page.url()).hash, "#start");
  assert.equal(await page.evaluate(() => [localStorage, sessionStorage].some((storage) =>
    Object.values(storage).some((value) => value.includes("76106"))
  )), false);

  const previousTitle = await page.title();
  const previousAlt = await page.locator('[data-product-view="front"] img').getAttribute("alt");
  const shopifyNotes = new Set();
  for (const locale of [
    { lang: "kk", languageLabel: "Сайт тілі", menu: "Мәзір", prompt: /^Жоба түрі:.*Shopify/m, copied: "Бриф көшірілді." },
    { lang: "en", languageLabel: "Site language", menu: "Menu", prompt: /^Project type:.*Shopify/m, copied: "Brief copied." },
  ]) {
    await language.selectOption(locale.lang);
    assert.equal(await page.locator("html").getAttribute("lang"), locale.lang);
    assert.equal(await language.getAttribute("aria-label"), locale.languageLabel);
    assert.equal(await page.locator("#dialog-title").textContent(), locale.menu);
    assert.notEqual(await page.title(), previousTitle);
    assert.notEqual(await page.locator('[data-product-view="front"] img').getAttribute("alt"), previousAlt);
    assert.equal(await service.inputValue(), "shop");
    assert.equal(await brief.inputValue(), drafts.shop);
    assert.equal(await status.textContent(), locale.lang === "en" ? locale.copied : "");

    await service.selectOption("shopify");
    assert.match(await brief.inputValue(), locale.prompt);
    const note = await description.textContent();
    assert.ok(note.trim());
    shopifyNotes.add(note);
    await service.selectOption("shop");
    assert.equal(await brief.inputValue(), drafts.shop);
    await page.evaluate(() => { window.testManualCopy = false; });
    await form.locator("#copy-brief").click();
    await page.waitForFunction((expected) => document.querySelector("#copy-status").textContent === expected, locale.copied);
    assert.equal(await page.evaluate(() => window.testClipboard), drafts.shop);
  }
  assert.equal(shopifyNotes.size, 2);

  await service.selectOption("shopify");
  await form.locator("#copy-brief").click();
  await page.waitForFunction(() => document.querySelector("#copy-status").textContent === "Brief copied.");
  await language.selectOption("kk");
  assert.equal(await status.textContent(), "");

  const previousTemplate = await brief.inputValue();
  await page.evaluate(() => { window.testDeferCopy = true; });
  await form.locator("#copy-brief").click();
  await page.waitForFunction(() => typeof window.finishClipboardWrite === "function");
  await language.selectOption("en");
  await page.evaluate(() => window.finishClipboardWrite());
  await page.waitForFunction((value) => window.testClipboard === value, previousTemplate);
  assert.match(await brief.inputValue(), /^Project type:.*Shopify/m);
  assert.equal(await status.textContent(), "");

  await page.reload();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert.doesNotMatch(await brief.inputValue(), /76106/);
  await service.selectOption("shop");
  assert.match(await brief.inputValue(), /^Project type:/);
  assert.notEqual(await brief.inputValue(), drafts.shop);
  await language.selectOption("ru");
  assert.equal(await page.locator("html").getAttribute("lang"), "ru");
}

async function checkWork(page) {
  const projects = await page.locator("#work .project-list a").evaluateAll((links) => links.map((link) => link.href));
  assert.deepEqual(projects.sort(), ["https://arq-8.com/", "https://myvox-9.com/", "https://secretelement.com/"]);
  assert.equal(await page.locator('a[href*="kwork" i]').count(), 0);
  assert.equal(await page.locator('#contacts a[href="mailto:murzak301@gmail.com"]').count(), 1);

  const concept = page.locator("#work details.work-concept");
  assert.equal(await concept.locator(".store").isVisible(), false);
  await concept.locator("summary").press("Enter");
  assert.equal(await concept.locator(".store").isVisible(), true);

  for (const view of ["front", "alpine", "detail", "front"]) {
    const control = concept.locator(`[data-view-button="${view}"]`);
    const image = concept.locator(`[data-product-view="${view}"] img`);
    await control.click();
    assert.equal(await control.getAttribute("aria-pressed"), "true");
    assert.equal(await concept.locator("[data-view-button][aria-pressed=true]").count(), 1);
    assert.equal(await concept.locator("[data-product-view]:visible").count(), 1);
    assert.equal(await image.isVisible(), true);
    await image.evaluate((element) => element.decode());
  }

  assert.equal(await concept.locator(".store-media figure:visible").evaluate((element) => getComputedStyle(element).animationName), "none");
  await concept.locator("summary").press("Enter");
  assert.equal(await concept.locator(".store").isVisible(), false);
}

async function checkPage(browser, viewport) {
  const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
  const pageErrors = [];
  const requestErrors = [];
  const navigationRequests = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    // Anchor navigation can cancel speculative Chrome requests.
    const reason = request.failure()?.errorText;
    if (reason === "net::ERR_ABORTED") return;
    requestErrors.push(`${reason} ${request.url()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400) requestErrors.push(`${response.status()} ${response.url()}`);
  });
  page.on("request", (request) => {
    if (request.isNavigationRequest()) navigationRequests.push(request.url());
    const address = new URL(request.url());
    const type = request.resourceType();
    if (request.method() !== "GET" || request.postData() !== null || address.search || !address.href.startsWith(root) ||
        ["fetch", "xhr", "ping", "websocket"].includes(type)) {
      requestErrors.push(`${request.method()} ${type} ${address.href}`);
    }
  });

  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        async writeText(value) {
          if (window.testManualCopy) throw new Error("Clipboard unavailable");
          if (window.testDeferCopy) await new Promise((resolve) => { window.finishClipboardWrite = resolve; });
          window.testClipboard = value;
        },
      },
    });
    document.execCommand = () => false;
  });

  await page.goto(url);
  const displayFontLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    const fonts = await document.fonts.load("700 32px Onest", "Разработка");
    return fonts.some((font) => font.status === "loaded");
  });
  assert.equal(displayFontLoaded, true);
  await page.locator(".hero-image").evaluate((image) => image.decode());
  assert.equal(await page.locator("html").getAttribute("lang"), "ru");
  assert.equal(await page.locator("h1").innerText(), "Разработка сайтов\nдля бизнеса");
  assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex, nofollow");
  assert.deepEqual(await page.locator(sectionOrder.join(", ")).evaluateAll((sections) =>
    sections.map((section) => section.id ? `#${section.id}` : ".hero")
  ), sectionOrder);

  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement.className), "skip-link");
  await page.keyboard.press("Enter");
  assert.equal(await page.evaluate(() => document.activeElement.id), "content");

  await checkMenu(page);
  await checkBrief(page);
  await checkWork(page);

  const question = page.locator("#faq summary").first();
  await question.press("Enter");
  assert.equal(await page.locator("#faq details[open]").count(), 1);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow <= 0, `Horizontal overflow: ${overflow}px`);
  assert.equal(navigationRequests.length, 2, "Expected a document request only on load and explicit reload");
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(requestErrors, []);

  await page.close();
}

async function main() {
  const browser = await chromium.launch(
    process.env.FIDE_CHROME_PATH ? { executablePath: process.env.FIDE_CHROME_PATH } : {},
  );
  try {
    for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [844, 390], [1024, 768], [1440, 900]]) {
      await checkPage(browser, { width, height });
      console.log(`OK ${width}×${height} ${url}`);
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
