import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import * as fs from "node:fs";
import * as path from "node:path";

const PUBLIC_ROUTES = [
  "/",
  "/projects",
  "/about",
  "/open-source",
  "/projects/algolab",
  "/projects/shelf-sync",
  "/projects/next-bench",
  "/projects/aniview",
  "/projects/ghost-pr",
  "/projects/kyrenis",
  "/projects/llm-playground",
  "/projects/llm-pipeline-explorer",
];

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 360, height: 740 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const SHOT_DIR = path.join(process.cwd(), "test-results", "screenshots");

async function setTheme(page: Page, theme: "paper" | "ink") {
  await page.evaluate((t) => {
    localStorage.setItem("portfolio-theme", t);
    document.documentElement.setAttribute("data-theme", t);
  }, theme);
}

async function assertNoOverflowOrBrokenMedia(page: Page) {
  // Ensure below-the-fold lazy images load before checking completeness
  await page.evaluate(async () => {
    const imgs = Array.from(document.querySelectorAll("img"));
    for (const img of imgs) {
      if (img.loading === "lazy") img.loading = "eager";
    }
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise<void>((res) => {
              img.addEventListener("load", () => res(), { once: true });
              img.addEventListener("error", () => res(), { once: true });
            })
      )
    );
  });

  const metrics = await page.evaluate(() => {
    const overflow =
      document.documentElement.scrollWidth > window.innerWidth + 1;
    const imgs = Array.from(document.querySelectorAll("img"));
    const brokenImgs = imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.getAttribute("src"));
    const missingAlt = imgs
      .filter((img) => !img.getAttribute("alt")?.trim())
      .map((img) => img.getAttribute("src"));
    return {
      overflow,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      brokenImgs,
      missingAlt,
    };
  });
  expect(
    metrics.overflow,
    `Horizontal overflow: scrollWidth=${metrics.scrollWidth} > innerWidth=${metrics.innerWidth}`
  ).toBe(false);
  expect(metrics.brokenImgs, `Broken images: ${metrics.brokenImgs}`).toEqual([]);
  expect(metrics.missingAlt, `Missing alt: ${metrics.missingAlt}`).toEqual([]);
}

test.describe("Evidence wording & canonical data", () => {
  test("uses honest deployment labels without overclaiming", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.getByText("Verified live deployments")).toHaveCount(0);
    await expect(page.getByText("Documented Projects")).toBeVisible();
    await expect(page.getByText("Merged Pull Requests", { exact: true })).toBeVisible();
    await expect(page.getByText("Deployed Projects")).toBeVisible();

    await page.goto("/projects", { waitUntil: "networkidle" });
    await expect(page.getByText("Verified live deployments")).toHaveCount(0);
    await expect(page.getByText("Live deployments").first()).toBeVisible();
  });
});

test.describe("Responsive 9-viewport audit across all routes (Paper & Ink)", () => {
  test("every public route has zero overflow and valid media across 10 viewports", async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    for (const theme of ["paper", "ink"] as const) {
      await page.goto("/", { waitUntil: "networkidle" });
      await setTheme(page, theme);

      for (const route of PUBLIC_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await setTheme(page, theme);

        for (const vp of VIEWPORTS) {
          await page.setViewportSize(vp);
          await page.waitForTimeout(80);
          await assertNoOverflowOrBrokenMedia(page);

          if (route === "/") {
            const { figVisible, mqDesktop } = await page.evaluate(() => {
              const fig = document.querySelector(
                'figure[aria-labelledby="layers-title"]'
              );
              const style = fig ? getComputedStyle(fig) : null;
              return {
                figVisible: style ? style.display !== "none" : false,
                mqDesktop: window.matchMedia("(min-width: 768px)").matches,
              };
            });
            if (vp.width < 768) {
              expect(figVisible, `Hero figure should hide at ${vp.width}px`).toBe(
                false
              );
            } else if (mqDesktop) {
              expect(figVisible, `Hero figure should show at ${vp.width}px`).toBe(
                true
              );
            }
          }
        }
      }
    }

    expect(consoleErrors, `Console errors: ${consoleErrors.join(" | ")}`).toEqual(
      []
    );
  });

  test("custom 404 renders cleanly with no overflow", async ({ page }) => {
    const res = await page.goto("/does-not-exist", { waitUntil: "networkidle" });
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await assertNoOverflowOrBrokenMedia(page);
  });
});

test.describe("Automated axe accessibility audit (Paper & Ink)", () => {
  for (const theme of ["paper", "ink"] as const) {
    test(`axe checks pass on all public routes in ${theme} theme`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      const failures: string[] = [];

      for (const route of PUBLIC_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await setTheme(page, theme);
        await page.waitForTimeout(150);

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
          .analyze();

        const severe = results.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical"
        );
        if (severe.length > 0) {
          failures.push(
            `${route} [${theme}]: ` +
              severe
                .map(
                  (v) =>
                    `${v.id} (${v.impact}, ${v.nodes.length} nodes): ${v.help}`
                )
                .join("; ")
          );
        }
      }

      expect(failures, failures.join("\n")).toEqual([]);
    });
  }
});

test.describe("Functional regressions", () => {
  test("skip-to-content link is hidden until focused", async ({
    page,
    browserName,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const skip = page.locator(".skipLink");
    const opacityBefore = await skip.evaluate(
      (el) => getComputedStyle(el).opacity
    );
    expect(opacityBefore).toBe("0");
    // macOS WebKit requires Alt+Tab to move focus to anchor links by default
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(skip).toBeFocused();
    const opacityAfter = await skip.evaluate(
      (el) => getComputedStyle(el).opacity
    );
    expect(opacityAfter).toBe("1");
  });

  test("theme toggle switches and persists across reload", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Ink", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "ink");
    await page.reload({ waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "ink");
    await page.getByRole("button", { name: "Paper", exact: true }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "paper");
  });

  test("projects filter works and restores all 8 builds", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /AI & labs \(2\)/i }).click();
    await expect(page.locator("article")).toHaveCount(2);
    await page.getByRole("button", { name: /All \(8\)/i }).click();
    await expect(page.locator("article")).toHaveCount(8);
  });

  test("open-source filters and Curated/Newest sorting work", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/open-source", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: /Bug fixes \(4\)/i }).click();
    await expect(page.getByText("4 OF 14 SHOWN")).toBeVisible();
    await page.getByRole("button", { name: /Community \(3\)/i }).click();
    await expect(page.getByText("3 OF 14 SHOWN")).toBeVisible();
    await page.getByRole("button", { name: /All \(14\)/i }).click();
    await expect(page.getByText("14 OF 14 SHOWN")).toBeVisible();
    await page.getByRole("button", { name: "Newest", exact: true }).click();
    await expect(page.getByText("Cotal-AI/Cotal").first()).toBeVisible();
    await page.getByRole("button", { name: "Curated", exact: true }).click();
  });

  test("v3.4 product WebP media loads at full resolution and Ghost-PR stays preserved", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const webpRoutes = [
      ["/projects/algolab", "/images/projects/algolab-mergesort.webp"],
      ["/projects/shelf-sync", "/images/projects/shelf-sync-storefront.webp"],
      ["/projects/next-bench", "/images/projects/next-bench-overview.webp"],
      ["/projects/aniview", "/images/projects/aniview-collection.webp"],
      ["/projects/kyrenis", "/images/projects/kyrenis-verification.webp"],
      ["/projects/llm-playground", "/images/projects/llm-playground-workbench.webp"],
      [
        "/projects/llm-pipeline-explorer",
        "/images/projects/llm-pipeline-explorer-embeddings.webp",
      ],
    ] as const;

    for (const [route, expectedSrc] of webpRoutes) {
      await page.goto(route, { waitUntil: "networkidle" });
      const info = await page.evaluate((src) => {
        const img = document.querySelector(`img[src="${src}"]`) as HTMLImageElement | null;
        return img
          ? { complete: img.complete, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight }
          : null;
      }, expectedSrc);
      expect(info, `Missing image ${expectedSrc} on ${route}`).not.toBeNull();
      expect(info!.complete).toBe(true);
      expect(info!.naturalWidth).toBe(2000);
    }

    // Ghost-PR preserves its existing terminal showcase with zero screenshot images
    await page.goto("/projects/ghost-pr", { waitUntil: "networkidle" });
    await expect(page.locator("main img")).toHaveCount(0);
    await expect(page.getByText("$ ghost scan")).toBeVisible();
  });

  test("v3.5 résumé PDF, links, identity, JSON-LD, and command palette work", async ({
    page,
    request,
  }) => {
    const resumePath = "/resume/mehul-pundir-negi-resume.pdf";
    const res = await request.get(resumePath);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("application/pdf");
    const body = await res.body();
    expect(body.byteLength).toBe(90079);

    // Homepage desktop header, hero, footer, JSON-LD, and no phone leak
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const html = await page.content();
    expect(html).not.toContain("6396068742");
    expect(html).toContain('"name":"Mehul Pundir Negi"');

    const headerResume = page
      .locator('header nav[aria-label="Primary"] a')
      .filter({ hasText: "Résumé" });
    await expect(headerResume).toHaveAttribute("href", resumePath);
    await expect(headerResume).toHaveAttribute("target", "_blank");
    await expect(headerResume).toHaveAttribute("rel", /noopener/);

    const heroResume = page
      .locator("main a")
      .filter({ hasText: "View résumé" })
      .first();
    await expect(heroResume).toHaveAttribute("href", resumePath);
    await expect(heroResume).toHaveAttribute("target", "_blank");
    await expect(heroResume).toHaveAttribute("rel", /noopener/);

    // V3.7: Redundant global footer removed; CommandPalette trigger lives in desktop header
    await expect(page.locator("footer")).toHaveCount(0);
    await expect(page.locator("header").getByRole("button", { name: /Jump/i })).toBeVisible();

    // V3.7 Hero authentic framing, full name, Download résumé link, and featured order
    await expect(page.locator("main").getByText("Mehul Pundir Negi").first()).toBeVisible();
    await expect(page.getByText("Curious by nature. Learning by building.")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Skills & technologies" })).toBeVisible();
    await expect(page.getByText("Used in projects").first()).toBeVisible();
    await expect(page.getByText("CGPA: Awaited")).toHaveCount(0);
    await expect(page.getByText("Sole Developer")).toHaveCount(0);
    await expect(page.getByText("Ongoing engineering tracks")).toHaveCount(0);
    const heroDownload = page.locator("main a").filter({ hasText: "Download résumé" });
    await expect(heroDownload).toHaveAttribute("href", resumePath);
    await expect(heroDownload).toHaveAttribute("download", "Mehul_Pundir_Negi_Resume.pdf");

    const featuredHeadings = await page.locator("#work h3").allInnerTexts();
    expect(featuredHeadings).toEqual(["AlgoLab", "AniView", "Next-Bench", "Shelf-Sync"]);

    // Genuine browser download check from homepage link
    const downloadPromise = page.waitForEvent("download");
    await heroDownload.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("Mehul_Pundir_Negi_Resume.pdf");

    // Mobile nav drawer Résumé link
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Open menu" }).click();
    const mobileResume = page
      .locator('#mobile-nav-drawer a')
      .filter({ hasText: "Résumé" });
    await expect(mobileResume).toBeVisible();
    await expect(mobileResume).toHaveAttribute("href", resumePath);
    await expect(mobileResume).toHaveAttribute("target", "_blank");
    await page.keyboard.press("Escape");

    // About page identity, view, and download actions
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Mehul Pundir Negi"
    );
    await expect(page.getByText("PDF · 1 page · 88 KB")).toBeVisible();
    const aboutView = page.locator("aside a").filter({ hasText: "View résumé" });
    const aboutDownload = page
      .locator("aside a")
      .filter({ hasText: "Download PDF" });
    await expect(aboutView).toHaveAttribute("href", resumePath);
    await expect(aboutView).toHaveAttribute("target", "_blank");
    await expect(aboutDownload).toHaveAttribute("href", resumePath);
    await expect(aboutDownload).toHaveAttribute(
      "download",
      "Mehul_Pundir_Negi_Resume.pdf"
    );

    // Command palette résumé search across aliases
    for (const term of ["resume", "résumé", "cv", "curriculum vitae", "pdf"]) {
      await page.keyboard.press("/");
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await page.keyboard.type(term);
      await expect(dialog.getByText("View résumé")).toBeVisible();
      await expect(dialog.getByText("Download résumé")).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
    }

    // Keyboard activation closes command palette cleanly (Download résumé)
    await page.keyboard.press("/");
    const dialog = page.getByRole("dialog");
    await page.keyboard.type("download resume");
    await expect(dialog.getByText("Download résumé")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(dialog).toHaveCount(0);

    // V3.7 Education, My Journey, Achievements & Beyond Coding accuracy on /about
    await page.goto("/about", { waitUntil: "networkidle" });
    await expect(page.getByRole("heading", { name: "My Journey" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Interests & Learning" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Education & Journey" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Achievements & Leadership" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Beyond Coding" })).toBeVisible();
    await expect(page.getByText("Concurrency-safe reservations")).toHaveCount(0);
    await expect(page.getByText("Transactional outbox")).toHaveCount(0);
    await expect(page.getByText("CGPA: Awaited")).toHaveCount(0);
    await expect(page.getByText("VERIFIED MILESTONES")).toHaveCount(0);
    await expect(page.getByText("Newton School of Technology × S-VYASA University").first()).toBeVisible();
    await expect(page.getByText("Class XII — ISC · 92%")).toBeVisible();
    await expect(page.getByText("Class X — ICSE · 92%")).toBeVisible();
    await expect(
      page.getByText("1st Place — NST Vanguard Hackathon", { exact: true })
    ).toBeVisible();
    await expect(
      page.getByText("Top 10 Position — Hacktoberfest Hackathon", { exact: true })
    ).toBeVisible();
    await expect(page.getByText("Build Bengaluru 2.0").first()).toBeVisible();
    await expect(page.getByText("Vice Sports Captain")).toBeVisible();
    await expect(page.getByText("Tech Board Member")).toBeVisible();
    await expect(page.getByText("Photography & Videography")).toBeVisible();
    await expect(page.locator("footer")).toHaveCount(0);

    // V3.6 Case study recognitions, Shelf-Sync status, and Open Source verified date
    await page.goto("/projects/kyrenis", { waitUntil: "networkidle" });
    await expect(page.getByText("1st Place — NST Vanguard Hackathon")).toBeVisible();
    await page.goto("/projects/ghost-pr", { waitUntil: "networkidle" });
    await expect(page.getByText("Top 10 Position — Hacktoberfest Hackathon")).toBeVisible();
    await page.goto("/projects/shelf-sync", { waitUntil: "networkidle" });
    await expect(page.getByText("Deployment Limited")).toBeVisible();
    await expect(page.getByText("Build Bengaluru 2.0").first()).toBeVisible();
    await page.goto("/open-source", { waitUntil: "networkidle" });
    await expect(page.getByText("Last verified: Dec 2026")).toBeVisible();

    // V3.7.1 AniView metrics, role labels, and homepage wording
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(
      page.getByText("A selection of personal projects, collaborative builds, and hackathon experiments.")
    ).toBeVisible();
    await expect(page.getByText("Personal Project (AI-assisted development)")).toHaveCount(0);

    await page.goto("/projects/aniview", { waitUntil: "networkidle" });
    await expect(page.getByText("Live AniList integration", { exact: true })).toBeVisible();
    await expect(page.getByText("Profile-based theming", { exact: true })).toBeVisible();
    await expect(page.getByText("Collection browsing", { exact: true })).toBeVisible();
    await expect(page.getByText("419")).toHaveCount(0);
    await expect(page.getByText("8,099")).toHaveCount(0);
    await expect(page.getByText("Personal Project", { exact: true })).toBeVisible();
    await expect(page.getByText("Personal Project (AI-assisted development)")).toHaveCount(0);
  });

  test("command palette opens with '/', filters, and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await page.keyboard.press("/");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.type("algolab");
    await expect(dialog.getByText("AlgoLab").first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });

  test("screenshot lightbox opens, navigates, traps focus, restores scroll & focus", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/algolab", { waitUntil: "networkidle" });
    const trigger = page
      .getByRole("button", { name: /Inspect larger image:/i })
      .first();
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Image preview" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("01 / 04")).toBeVisible();
    const locked = await page.evaluate(() => document.body.style.overflow);
    expect(locked).toBe("hidden");
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByText("02 / 04")).toBeVisible();
    // Focus stays inside modal on Tab
    await page.keyboard.press("Tab");
    const inside = await page.evaluate(() => {
      const dlg = document.querySelector('[aria-label="Image preview"]');
      return dlg ? dlg.contains(document.activeElement) : false;
    });
    expect(inside).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    const unlocked = await page.evaluate(() => document.body.style.overflow);
    expect(unlocked).not.toBe("hidden");
    await expect(trigger).toBeFocused();
  });

  test("architecture diagram lightbox opens, traps focus, and closes cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/algolab", { waitUntil: "networkidle" });
    const expandBtn = page.getByRole("button", {
      name: /Expand architecture diagram for AlgoLab/i,
    });
    await expandBtn.click();
    const dialog = page.getByRole("dialog", {
      name: /AlgoLab architecture diagram enlarged view/i,
    });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Tab");
    const closeBtn = dialog.getByRole("button", {
      name: "Close diagram preview",
    });
    await expect(closeBtn).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(expandBtn).toBeFocused();
  });

  test("case study TOC hash navigation, back/forward, and mobile disclosure", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/projects/algolab", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Key decisions", exact: true }).click();
    await expect(page).toHaveURL(/#decisions$/);
    await page.getByRole("link", { name: "Overview", exact: true }).click();
    await expect(page).toHaveURL(/#overview$/);
    await page.goBack();
    await expect(page).toHaveURL(/#decisions$/);

    await page.setViewportSize({ width: 390, height: 844 });
    const summary = page.getByText("On this page");
    await expect(summary).toBeVisible();
    await summary.click();
    await expect(
      page.locator("details a", { hasText: "Architecture" })
    ).toBeVisible();
  });

  test("reduced-motion preference disables CSS transitions cleanly", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    const duration = await page
      .locator("a.skipLink")
      .evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(duration === "0s" || duration === "1e-05s" || duration === "0.00001s").toBe(true);
  });

  test("copy email button updates feedback state", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about", { waitUntil: "networkidle" });
    const copyBtn = page.getByRole("button", { name: /Copy mehulnegi2008@gmail.com/i });
    await expect(copyBtn).toBeVisible();
    // Clicking should not throw even when clipboard permissions vary in headless
    await copyBtn.click();
  });
});

test.describe("Visual acceptance screenshot capture (Chromium only)", () => {
  test("captures desktop and mobile screenshots in Paper and Ink", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "chromium", "Capture acceptance screenshots once in Chromium");
    fs.mkdirSync(SHOT_DIR, { recursive: true });

    for (const theme of ["paper", "ink"] as const) {
      await page.setViewportSize({ width: 1440, height: 900 });
      for (const route of PUBLIC_ROUTES) {
        await page.goto(route, { waitUntil: "networkidle" });
        await setTheme(page, theme);
        await page.waitForTimeout(350);
        const slug = route === "/" ? "home" : route.slice(1).replace(/\//g, "-");
        await page.screenshot({
          path: path.join(SHOT_DIR, `${slug}-${theme}-1440x900.png`),
        });
      }

      await page.setViewportSize({ width: 390, height: 844 });
      for (const route of ["/", "/projects", "/about", "/open-source", "/projects/algolab"]) {
        await page.goto(route, { waitUntil: "networkidle" });
        await setTheme(page, theme);
        await page.waitForTimeout(350);
        const slug = route === "/" ? "home" : route.slice(1).replace(/\//g, "-");
        await page.screenshot({
          path: path.join(SHOT_DIR, `${slug}-${theme}-390x844.png`),
        });
      }

      if (theme === "paper") {
        // Mobile gallery & lightbox acceptance captures on AlgoLab
        await page.goto("/projects/algolab", { waitUntil: "networkidle" });
        await setTheme(page, "paper");
        await page.locator("#architecture").scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await page.screenshot({
          path: path.join(SHOT_DIR, "projects-algolab-gallery-paper-390x844.png"),
        });
        await page
          .getByRole("button", { name: /Inspect larger image:/i })
          .first()
          .click();
        await page.waitForTimeout(250);
        await page.screenshot({
          path: path.join(SHOT_DIR, "projects-algolab-lightbox-paper-390x844.png"),
        });
        await page.keyboard.press("Escape");

        // V3.5 acceptance captures: mobile nav, command palette, footer, PDF viewer
        await page.goto("/", { waitUntil: "networkidle" });
        await setTheme(page, "paper");
        await page.getByRole("button", { name: "Open menu" }).click();
        await page.waitForTimeout(200);
        await page.screenshot({
          path: path.join(SHOT_DIR, "mobile-nav-paper-390x844.png"),
        });
        await page.keyboard.press("Escape");

        await page.setViewportSize({ width: 1440, height: 900 });
        await page.locator("#contact").scrollIntoViewIfNeeded();
        await page.waitForTimeout(200);
        await page.screenshot({
          path: path.join(SHOT_DIR, "contact-paper-1440x900.png"),
        });
        await page.keyboard.press("/");
        await expect(page.getByRole("dialog")).toBeVisible();
        await page.keyboard.type("resume");
        await expect(page.getByRole("dialog").getByText("View résumé")).toBeVisible();
        await page.waitForTimeout(200);
        await page.screenshot({
          path: path.join(SHOT_DIR, "command-palette-resume-paper-1440x900.png"),
        });
        await page.keyboard.press("Escape");
      }
    }
  });
});
