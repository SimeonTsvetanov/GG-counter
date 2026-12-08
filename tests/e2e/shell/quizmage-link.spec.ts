import { expect, test, type Page } from "@playwright/test";
import { app, l10n } from "../../../app.config.ts";

// DECISIONS 2026-12-08: the page text ends with one plain link to the score keeper in Quizmage. It is in the
// static HTML (crawlers, no JavaScript), visible below the tool on desktop and phone with a 44 px target,
// and follows the UI language: the Bulgarian page links Quizmage's Bulgarian address.

/** Scrolls the Quizmage link into view and checks its text, address, new-tab attributes and tap target. */
async function expectLink(page: Page, label: string, href: string): Promise<void> {
  const link = page.locator("main").getByRole("link", { name: label, exact: true });
  await link.scrollIntoViewIfNeeded();
  await expect(link).toBeInViewport();
  await expect(link).toHaveAttribute("href", href);
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
}

test("the page text links to the score keeper in Quizmage: in the raw HTML and on screen, per language", async ({ page, request }) => {
  const html = await (await request.get("./")).text();
  expect(html).toContain(
    `<a class="text-button" href="${app.alsoIn.url}" target="_blank" rel="noopener noreferrer">${app.alsoIn.label}</a>`,
  );
  expect(html).not.toContain("nofollow");

  await page.goto("./");
  await expect(page.locator("main").getByText(app.alsoIn.lead)).toBeAttached();
  await expectLink(page, app.alsoIn.label, "https://quizmage.com/score-keeper/");

  await page.goto("./?lang=bg");
  await expect(page.locator("html")).toHaveAttribute("lang", "bg");
  await expect(page.locator("main").getByText(l10n.bg.alsoIn.lead)).toBeAttached();
  await expectLink(page, l10n.bg.alsoIn.label, "https://quizmage.com/bg/score-keeper/");
});
