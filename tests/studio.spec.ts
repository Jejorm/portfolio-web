import { expect, test } from '@playwright/test'

const pages = [
	{
		path: '/studio/',
		lang: 'en',
		title: /^JOM Studio \| Web development, design, and custom software$/,
		tagline: 'Web development, design, and custom software.',
		whatsapp: 'Message us on WhatsApp',
		email: 'Email us',
		message: "Hi, I'd like a quote for a project with JOM Studio.",
	},
	{
		path: '/es/studio/',
		lang: 'es',
		title: /^JOM Studio \| Desarrollo web, diseño y software a medida$/,
		tagline: 'Desarrollo web, diseño y software a medida.',
		whatsapp: 'Escríbenos por WhatsApp',
		email: 'Escríbenos por correo',
		message: 'Hola, me gustaría cotizar un proyecto con JOM Studio.',
	},
]

test.describe('JOM Studio page', () => {
	for (const p of pages) {
		test.describe(p.path, () => {
			test('renders the hero, services and formal footer name', async ({
				page,
			}) => {
				await page.goto(p.path)

				await expect(page).toHaveTitle(p.title)
				await expect(page.locator('html')).toHaveAttribute('lang', p.lang)
				await expect(page.getByRole('heading', { level: 1 })).toHaveText(
					'JOM Studio',
				)
				await expect(page.getByText(p.tagline)).toBeVisible()
				await expect(page.locator('#services li')).toHaveCount(5)
				await expect(page.locator('footer')).toContainText(
					'Jeremy Orellana Moscoso Software Studio',
				)
			})

			test('links WhatsApp with a prefilled message and email with mailto', async ({
				page,
			}) => {
				await page.goto(p.path)

				const whatsapp = page.getByRole('link', { name: p.whatsapp }).first()
				const href = (await whatsapp.getAttribute('href')) ?? ''
				const url = new URL(href)
				expect(url.origin + url.pathname).toBe('https://wa.me/593962942185')
				expect(url.searchParams.get('text')).toBe(p.message)

				await expect(
					page.getByRole('link', { name: p.email }).first(),
				).toHaveAttribute('href', 'mailto:hola@jomstudio.dev')
				await expect(page.locator('#contact')).toContainText(
					'hola@jomstudio.dev',
				)
				await expect(page.locator('#contact')).toContainText('+593 96 294 2185')
			})

			test('declares canonical, hreflang alternates and Open Graph tags', async ({
				page,
			}) => {
				await page.goto(p.path)

				const hreflang = (code: string) =>
					page.locator(`link[rel="alternate"][hreflang="${code}"]`)
				await expect(hreflang('en')).toHaveAttribute(
					'href',
					'https://jeremyo.dev/studio/',
				)
				await expect(hreflang('es')).toHaveAttribute(
					'href',
					'https://jeremyo.dev/es/studio/',
				)
				await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
					'content',
					p.title,
				)
				await expect(
					page.locator('meta[property="og:description"]'),
				).toHaveAttribute('content', /.+/)
			})

			test('keeps the copy free of dashes and forbidden content', async ({
				page,
			}) => {
				await page.goto(p.path)
				const text = await page.locator('body').innerText()
				expect(text).not.toMatch(/[–—]/)
				expect(text).not.toMatch(/vikoma|instagram|ruc|\$/i)
			})
		})
	}

	test('is reachable from the nav and keeps the language on switch', async ({
		page,
		isMobile,
	}) => {
		await page.goto('/')
		if (isMobile) await page.locator('#menu-toggle').click()
		const nav = isMobile ? page.locator('#mobile-menu') : page.locator('header')
		await nav.getByRole('link', { name: 'JOM Studio' }).click()
		await expect(page).toHaveURL(/\/studio\/?$/)

		if (isMobile) await page.locator('#menu-toggle').click()
		await nav.getByRole('link', { name: 'Español' }).first().click()
		await expect(page).toHaveURL(/\/es\/studio\/?$/)
	})

	test('points the section anchors back to the home page', async ({ page }) => {
		await page.goto('/es/studio/')
		await expect(page.locator('header a[href="/es/#projects"]')).toHaveCount(1)
	})
})
