import type { TestRunnerConfig } from '@storybook/test-runner';
import { getStoryContext } from '@storybook/test-runner';
import { injectAxe, checkA11y, configureAxe } from 'axe-playwright';

/**
 * Storybook test-runner config.
 *
 * Runs against the built Storybook on every CI run. For each story:
 * 1. Visits the story page in a headless Chromium.
 * 2. Injects axe-core into the page.
 * 3. Runs WCAG 2.0 AA rules and fails the run on any violation.
 *
 * Stories can opt out per-story via parameters.a11y.disable: true, and can
 * turn off a rule for one story via parameters.a11y.options.rules (give a reason).
 */
const config: TestRunnerConfig = {
  async preVisit(page) {
    await injectAxe(page);
  },
  async postVisit(page, context) {
    const storyContext = await getStoryContext(page, context);

    // Honor per-story opt-out.
    if (storyContext.parameters?.a11y?.disable) return;

    // Honor per-story axe config overrides.
    if (storyContext.parameters?.a11y?.config) {
      await configureAxe(page, storyContext.parameters.a11y.config);
    }

    // Default rules: WCAG 2.0 A + AA. Violations fail the run.
    // Whole document, not #storybook-root: Mantine portals menus, popovers and
    // palettes to <body>, so a root-only scan never sees them.
    await checkA11y(page, undefined, {
      detailedReport: true,
      detailedReportOptions: { html: true },
      axeOptions: {
        runOnly: {
          type: 'tag',
          values: ['wcag2a', 'wcag2aa'],
        },
        // Per-story exceptions (Storybook's a11y.options.rules); runOnly ignores configureAxe.
        rules: storyContext.parameters?.a11y?.options?.rules,
      },
    });
  },
};

export default config;
