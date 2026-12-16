import { defineConfig, devices } from '@playwright/test'

// The dev server's port. Set PORT when 4321 belongs to another server on this
// machine: Playwright would otherwise reuse that server and test it.
const port = Number(process.env.PORT ?? 4321)
const origin = `http://localhost:${port}`

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
	testDir: './tests',
	fullyParallel: true,
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 2 : 0,
	workers: process.env.CI ? 1 : undefined,
	reporter: 'html',
	use: {
		baseURL: origin,
		trace: 'on-first-retry',
	},

	projects: [
		{
			name: 'chromium',
			use: { ...devices['Desktop Chrome'] },
		},
		{
			name: 'mobile-safari',
			use: { ...devices['iPhone 12'] },
		},
	],

	webServer: {
		// --ignore-lock keeps the server in the foreground (Astro 7 auto-backgrounds it
		// when it detects an AI agent), which Playwright needs to manage the process.
		command: `pnpm astro dev --ignore-lock --port ${port}`,
		url: origin,
		reuseExistingServer: !process.env.CI,
	},
})
