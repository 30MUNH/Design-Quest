import { expect, test } from '@playwright/test';

const consoleFailures = (pageErrors: string[]) =>
  pageErrors.filter(
    (message) =>
      !message.includes('favicon.ico') &&
      !message.includes('Failed to load resource: the server responded with a status of 404'),
  );

test.beforeEach(async ({ page }) => {
  const failures: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') failures.push(message.text());
  });
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('requestfailed', (request) =>
    failures.push(`${request.failure()?.errorText} ${request.url()}`),
  );
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  test
    .info()
    .annotations.push({ type: 'consoleFailuresRef', description: String(failures.length) });
  (page as typeof page & { __failures?: string[] }).__failures = failures;
});

test.afterEach(async ({ page }) => {
  const failures = (page as typeof page & { __failures?: string[] }).__failures ?? [];
  expect(consoleFailures(failures)).toEqual([]);
});

test('complete decision-to-iteration golden path through real controls', async ({ page }) => {
  await expect(page.getByRole('heading', { name: /Learn design thinking/ })).toBeVisible();
  await page.getByRole('link', { name: /Start challenge/ }).click();
  await expect(page.getByRole('heading', { name: /Students waste time/ })).toBeVisible();
  await page.getByRole('button', { name: /Enter workspace/ }).click();
  await expect(page.getByRole('heading', { name: 'Empathize' })).toBeVisible();
  await expect(page.getByText('Saved locally')).toBeVisible();

  await page.getByRole('button', { name: /Would a live map fix the problem/ }).click();
  await page.getByRole('button', { name: 'Save as Assumption' }).click();
  await expect(page.getByText(/That question invited agreement/)).toBeVisible();
  await expect(page.getByText(/A live map alone/)).toBeVisible();
  await page.getByRole('button', { name: 'Open transcript' }).click();
  await expect(page.getByRole('dialog', { name: 'Interview transcript' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Interview transcript' })).toHaveCount(0);
  await page.getByRole('button', { name: /Evidence Chain/ }).click();
  await expect(page.getByRole('dialog', { name: 'Evidence Chain' })).toContainText('Observation');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: 'Jordan Ellis' }).click();
  await page.getByRole('button', { name: /Tell me about the last time/ }).click();
  await page.getByRole('button', { name: 'Save as Fact' }).click();
  await page.getByRole('button', { name: 'Samira Okafor' }).click();
  await page.getByRole('button', { name: /What made you decide/ }).click();
  await page.getByRole('button', { name: 'Save as Fact' }).click();

  await page.getByRole('link', { name: /Define/ }).click();
  await expect(page.getByRole('heading', { name: 'Define' })).toBeVisible();
  await page
    .getByRole('button', { name: /Add A live map alone/ })
    .first()
    .click();
  await page
    .getByLabel(/Cluster name/)
    .first()
    .fill('Risky solution assumptions');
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
  await expect(page.getByText(/Contradictory evidence/)).toBeVisible();

  await page.getByRole('link', { name: /Ideate/ }).click();
  await expect(page.getByRole('heading', { name: 'Fit-first study finder' })).toBeVisible();
  await page.getByRole('button', { name: /Combine ideas/ }).click();
  await page.getByRole('button', { name: 'Select to prototype' }).first().click();

  await page.getByRole('link', { name: /Prototype/ }).click();
  await expect(page.getByText('Selected idea')).toBeVisible();
  await page.getByLabel(/Component type for Compare options/).selectOption('Group-size selector');
  await page.getByLabel(/Component label for Compare options/).fill('Group size: 1, 2-4, 5+');
  await page.getByRole('button', { name: 'Add block' }).nth(1).click();
  await page.getByLabel('Assumption to test').first().fill('Students understand status colors');
  await page.getByLabel('Evidence link').first().selectOption({ index: 1 });
  await expect(page.getByText('Prototype preview')).toBeVisible();
  await expect(page.getByText(/Accessibility-related information is missing/)).toBeVisible();

  await page.getByRole('link', { name: /^Test/ }).click();
  await page.getByRole('button', { name: 'Run simulated test' }).click();
  await expect(page.getByText(/Round 1: not completed/)).toBeVisible();
  await page
    .getByLabel(/Finding classification/)
    .first()
    .selectOption('said');
  await expect(page.getByText('recorded').first()).toBeVisible();
  await page.getByRole('button', { name: /Evidence Chain/ }).click();
  await expect(page.getByRole('dialog', { name: 'Evidence Chain' })).toContainText('Test finding');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: 'Apply iteration' }).click();
  await page.getByRole('button', { name: 'Run simulated test' }).click();
  await expect(page.getByText(/Round 2: completed/)).toBeVisible();
  await page.getByRole('link', { name: /Open learning report/ }).click();
  await expect(page.getByRole('heading', { name: /overall learning score/ })).toBeVisible();
  await expect(page.getByText(/First test versus latest test/)).toContainText('failed');
  await page.getByRole('link', { name: /Reviewer docs/ }).click();
  await expect(page.getByRole('heading', { name: /Mechanics, rationale/ })).toBeVisible();
});

test('direct nested routes render after production preview refresh', async ({ page }) => {
  for (const route of [
    '/workspace/define',
    '/workspace/ideate',
    '/workspace/prototype',
    '/workspace/test',
    '/report',
    '/docs',
  ]) {
    await page.goto(route);
    await expect(page.locator('body')).toContainText(
      /DesignQuest|Learning report|Reviewer documentation/,
    );
  }
});
