import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const baseURL = process.env.DESIGNQUEST_URL ?? 'http://127.0.0.1:4173';
const outDir = 'docs/screenshots';

async function click(page, name) {
  await page.getByRole('button', { name }).click();
}

async function run() {
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(baseURL);
  await page.evaluate(() => localStorage.clear());
  await page.screenshot({ path: `${outDir}/01-landing.png`, fullPage: true });
  await page.getByRole('link', { name: /Start challenge/ }).click();
  await page.screenshot({ path: `${outDir}/02-challenge-start.png`, fullPage: true });
  await page.getByRole('button', { name: /Enter workspace/ }).click();
  await page.getByRole('button', { name: /Would a live map fix/ }).click();
  await click(page, 'Save as Assumption');
  await page.getByRole('button', { name: 'Jordan Ellis' }).click();
  await page.getByRole('button', { name: /Tell me about the last time/ }).click();
  await click(page, 'Save as Fact');
  await page.screenshot({ path: `${outDir}/03-empathize-interview.png`, fullPage: true });
  await page.getByRole('link', { name: /Define/ }).click();
  await page.locator('.selector input[type="checkbox"]').nth(0).check();
  await page.locator('.selector input[type="checkbox"]').nth(1).check();
  await page.getByRole('button', { name: /Create insight/ }).click();
  await page.getByLabel('User').fill('Students planning solo or group study');
  await page.getByLabel('needs').fill('a way to judge fit before walking');
  await page
    .getByLabel('because')
    .fill('availability, access, and noise are hard to trust remotely');
  await page.getByLabel('How might we').fill('support students in comparing study-space fit');
  await page.getByLabel('so that').fill('they choose confidently before spending effort walking');
  await page.screenshot({ path: `${outDir}/04-define-synthesis.png`, fullPage: true });
  await page.getByRole('link', { name: /Ideate/ }).click();
  await page.getByRole('button', { name: /Combine ideas/ }).click();
  await page.getByRole('button', { name: 'Select to prototype' }).first().click();
  await page.screenshot({ path: `${outDir}/05-ideation-workspace.png`, fullPage: true });
  await page.getByRole('link', { name: /Prototype/ }).click();
  await page.getByLabel(/Component type for Compare options/).selectOption('Group-size selector');
  await page.getByLabel(/Component label for Compare options/).fill('Group size: 1, 2-4, 5+');
  await page.getByRole('button', { name: 'Add block' }).nth(1).click();
  await page.screenshot({ path: `${outDir}/06-prototype-builder.png`, fullPage: true });
  await page.getByRole('link', { name: /^Test/ }).click();
  await click(page, 'Run simulated test');
  await page.screenshot({ path: `${outDir}/07-first-failed-test.png`, fullPage: true });
  await page.getByRole('button', { name: /Evidence Chain/ }).click();
  await page.screenshot({ path: `${outDir}/08-evidence-chain-trace.png`, fullPage: true });
  await page.keyboard.press('Escape');
  await click(page, 'Apply iteration');
  await click(page, 'Run simulated test');
  await page.screenshot({ path: `${outDir}/09-improved-second-test.png`, fullPage: true });
  await page.getByRole('link', { name: /Open learning report/ }).click();
  await page.screenshot({ path: `${outDir}/10-final-report.png`, fullPage: true });

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  await mobile.goto(`${baseURL}/workspace/prototype`);
  await mobile.screenshot({ path: `${outDir}/11-mobile-workspace.png`, fullPage: true });
  await browser.close();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
