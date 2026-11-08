// Smoke test: drives the built site in Chrome at phone, tablet and desktop sizes and saves screenshots.
import { spawn, execSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const PORT = 4179
const URL_ = `http://localhost:${PORT}/`
const OUT = process.env.SHOTS_DIR || 'test-shots'
mkdirSync(OUT, { recursive: true })

const server = spawn('npx vite preview --port ' + PORT + ' --strictPort', { shell: true, stdio: 'ignore' })
for (let i = 0; i < 60; i++) {
  try { await fetch(URL_); break } catch { await new Promise((r) => setTimeout(r, 250)) }
}

const failures = []
const check = (name, ok) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`); if (!ok) failures.push(name) }

const browser = await chromium.launch({ channel: 'chrome' })

async function run(label, viewport, isMobile) {
  const ctx = await browser.newContext({ viewport, isMobile, hasTouch: isMobile, deviceScaleFactor: 1 })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error' && !/google|youtube|ERR_|Failed to load resource/i.test(m.text())) errors.push(m.text()) })

  const shot = (n) => page.screenshot({ path: `${OUT}/${label}-${n}.png` })
  const scrollTo = async (sel) => { await page.locator(sel).evaluate((el) => el.scrollIntoView({ behavior: 'instant' })); await page.waitForTimeout(800) }
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  const shopCards = () => page.locator('#shop [data-product]').count()

  await page.goto(URL_, { waitUntil: 'load' })
  await page.waitForTimeout(2200)
  await shot('01-hero')
  check(`${label}: no sideways overflow on load`, (await overflow()) <= 0)
  check(`${label}: hero heading visible`, await page.getByRole('heading', { level: 1 }).first().isVisible())

  const urdu = await page.evaluate(() => /[؀-ۿ]/.test(document.body.innerText))
  check(`${label}: no Urdu script on the page`, !urdu)

  // Slider moves on its own, then by dot
  const firstTitle = await page.getByRole('heading', { level: 1 }).first().innerText()
  await page.getByRole('button', { name: 'Go to slide 2' }).click()
  await page.waitForTimeout(1600)
  await shot('02-hero-slide2')
  check(`${label}: slider changes slide`, (await page.getByRole('heading', { level: 1 }).first().innerText()) !== firstTitle)

  await page.evaluate(() => window.scrollTo({ top: 620, behavior: 'instant' }))
  await page.waitForTimeout(900)
  await shot('03-brands')

  await scrollTo('#new-arrivals')
  await page.waitForTimeout(600)
  await shot('04-new-arrivals')

  // Cart: add from a card, badge updates, total is right, WhatsApp order is correct
  const card = page.locator('#new-arrivals [data-product="7490"]')
  await card.getByRole('button', { name: 'Add to cart' }).click()
  await page.waitForTimeout(400)
  await shot('05-added-toast')
  check(`${label}: button shows In cart`, await card.getByRole('button', { name: 'In cart' }).isVisible())
  await page.getByRole('button', { name: /Cart, 1 item/ }).first().click()
  await page.waitForTimeout(600)
  await shot('06-cart')
  const dialog = page.getByRole('dialog', { name: 'Shopping cart' })
  check(`${label}: cart total correct`, (await dialog.locator('[data-cart-total]').innerText()).includes('45,000'))
  const order = await dialog.getByRole('link', { name: /Order on WhatsApp/ }).getAttribute('href')
  check(`${label}: WhatsApp order uses shop number and model`, order.startsWith('https://wa.me/923453252461?text=') && decodeURIComponent(order).includes('Latitude 7490'))
  await dialog.getByRole('button', { name: /Remove/ }).click()
  await page.waitForTimeout(500)
  check(`${label}: item removed, empty cart shown`, await dialog.getByText('Your cart is empty').isVisible())
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  check(`${label}: cart closes on Escape`, (await page.getByRole('dialog').count()) === 0)

  // Finder
  await scrollTo('#finder')
  await page.locator('#finder').getByRole('button', { name: /Gaming/ }).click()
  await page.waitForTimeout(450)
  await page.getByRole('button', { name: /Rs 70,000 to 120,000/ }).click()
  await page.waitForTimeout(800)
  await shot('07-finder')
  check(`${label}: finder shows gaming matches`, (await page.locator('#finder [data-product]').count()) >= 1)

  // Detail sheet
  await page.locator('#finder [data-product]').first().getByRole('button', { name: /^View / }).click()
  await page.waitForTimeout(700)
  await shot('08-detail')
  const sheet = page.getByRole('dialog')
  check(`${label}: detail sheet opens`, await sheet.isVisible())
  check(`${label}: sheet buttons fit on screen`, await sheet.getByRole('button', { name: 'Plan installments' }).evaluate((el) => el.getBoundingClientRect().bottom <= window.innerHeight))
  await sheet.getByRole('button', { name: 'Plan installments' }).click()
  await page.waitForTimeout(1000)
  check(`${label}: plan installments fills calculator`, !(await page.locator('[data-calc-price]').innerText()).includes('65,000'))
  await page.reload({ waitUntil: 'load' })
  await page.waitForTimeout(1200)

  // Shop filters
  await scrollTo('#shop')
  await shot('09-shop')
  check(`${label}: shop starts with 8 cards`, (await shopCards()) === 8)
  await page.getByRole('button', { name: /Load more/ }).click()
  await page.waitForTimeout(500)
  check(`${label}: load more shows 16 of 18`, (await shopCards()) === 16)
  await page.locator('#shop').getByRole('button', { name: 'Gaming', exact: true }).click()
  await page.waitForTimeout(600)
  check(`${label}: gaming filter narrows list`, (await shopCards()) === 6)
  await page.getByLabel('Brand', { exact: true }).selectOption('Dell')
  await page.waitForTimeout(500)
  check(`${label}: brand filter narrows list`, (await shopCards()) === 2)
  await page.locator('#shop-search').fill('zzzz')
  await page.waitForTimeout(500)
  check(`${label}: empty state appears`, await page.getByText('No laptops match this search').isVisible())
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await page.waitForTimeout(500)
  check(`${label}: filters reset`, (await shopCards()) === 8)

  // Wishlist persists across a reload
  await page.locator('#shop [data-product="e7440"]').getByRole('button', { name: /Save/ }).click()
  await page.reload({ waitUntil: 'load' })
  await page.waitForTimeout(1000)
  await scrollTo('#shop')
  await page.locator('#shop').getByRole('button', { name: /Saved \(1\)/ }).click()
  await page.waitForTimeout(500)
  check(`${label}: wishlist survives reload and filters`, (await shopCards()) === 1)
  await page.evaluate(() => localStorage.clear())

  // Installment calculator: Rs 65,000, 30% advance, 6 months => 8,490
  await scrollTo('#installments')
  const monthly = page.locator('[data-monthly]')
  await monthly.scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await shot('10-installments')
  check(`${label}: installment default correct`, (await monthly.innerText()).includes('8,490'))
  await page.locator('#installments').getByRole('button', { name: '12', exact: true }).click()
  await page.waitForTimeout(800)
  check(`${label}: installment updates for 12 months`, (await monthly.innerText()).includes('4,700'))

  // Videos
  await scrollTo('#videos')
  await page.waitForTimeout(800)
  await shot('11-videos')
  await page.locator('#videos button:has(img)').first().click()
  await page.waitForTimeout(500)
  check(`${label}: video opens in player`, (await page.getByRole('dialog').locator('iframe').getAttribute('src')).includes('g_9c0ff3ets'))
  await page.keyboard.press('Escape')
  await page.waitForTimeout(500)
  check(`${label}: video player closes`, (await page.getByRole('dialog').count()) === 0)

  await page.getByRole('heading', { name: 'Why Shop With Us' }).scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  await shot('12-why')
  await scrollTo('#visit')
  await shot('13-visit')
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }))
  await page.waitForTimeout(700)
  await shot('14-footer')
  check(`${label}: no sideways scrolling after use`, (await overflow()) <= 0)

  if (viewport.width < 1024) {
    await page.getByRole('navigation', { name: 'Quick actions' }).getByRole('button', { name: 'Categories' }).click()
    await page.waitForTimeout(500)
    await shot('15-menu')
    const nav = page.getByRole('navigation', { name: 'Mobile' })
    await nav.getByRole('button', { name: 'Lenovo' }).click()
    await page.waitForTimeout(900)
    check(`${label}: menu category filters shop`, (await shopCards()) === 3 && (await nav.count()) === 0)
    const small = await page.evaluate(() => [...document.querySelectorAll('main button, main a, nav button, nav a')]
      .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 36 })
      .map((e) => e.textContent.trim().slice(0, 30)))
    check(`${label}: tap targets big enough (${small.join(' | ') || 'none small'})`, small.length === 0)
  } else {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.locator('#header-search').fill('thinkpad')
    await page.keyboard.press('Enter')
    await page.waitForTimeout(900)
    check(`${label}: header search filters shop`, (await shopCards()) === 2)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    await page.getByRole('button', { name: 'CATEGORIES' }).click()
    await page.waitForTimeout(400)
    await shot('15-categories')
  }

  check(`${label}: no page errors (${errors.join(' | ') || 'none'})`, errors.length === 0)
  await ctx.close()
}

try {
  await run('mobile', { width: 390, height: 844 }, true)
  await run('small', { width: 360, height: 640 }, true)
  await run('tablet', { width: 768, height: 1024 }, true)
  await run('desktop', { width: 1440, height: 900 }, false)

  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(URL_, { waitUntil: 'load' })
  await page.waitForTimeout(1500)
  const title = await page.getByRole('heading', { level: 1 }).first().innerText()
  await page.waitForTimeout(6600)
  check('reduced motion: slider does not auto-advance', (await page.getByRole('heading', { level: 1 }).first().innerText()) === title)
  check('reduced motion: no page errors', errors.length === 0)
  await ctx.close()
} finally {
  await browser.close()
  server.kill()
  if (process.platform === 'win32') {
    try {
      const line = execSync(`netstat -ano | findstr LISTENING | findstr :${PORT}`).toString().trim().split('\n')[0]
      execSync(`taskkill /F /PID ${line.trim().split(/\s+/).pop()}`, { stdio: 'ignore' })
    } catch { /* server already gone */ }
  }
}

console.log(failures.length ? `\n${failures.length} FAILED` : '\nALL PASSED')
process.exit(failures.length ? 1 : 0)
