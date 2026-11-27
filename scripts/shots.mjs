import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const BASE = process.env.BASE_URL || 'http://127.0.0.1:5174'
const OUT = process.env.SHOT_DIR || '/workspace/the-lesson-app-shots'

await mkdir(OUT, { recursive: true })

const browser = await chromium.launch()
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
})
const page = await context.newPage()

async function shot(name) {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(350)
  const path = `${OUT}/${name}.png`
  await page.screenshot({ path, fullPage: false })
  console.log('wrote', path)
}

await page.goto(BASE, { waitUntil: 'networkidle' })
await page.evaluate(() => localStorage.clear())
await page.reload({ waitUntil: 'networkidle' })
await shot('01-welcome')

await page.getByRole('link', { name: 'Get started' }).click()
await page.waitForURL('**/onboarding')
await shot('02-onboarding-index')

await page.getByPlaceholder('18.4').fill('18.4')
await page.getByRole('button', { name: 'Next' }).click()
await page.getByRole('heading', { name: 'What usually goes wrong?' }).waitFor()
await shot('03-onboarding-misses')

await page.getByRole('button', { name: /A slice/ }).click()
await page.getByRole('button', { name: /Three-putts/ }).click()
await page.getByRole('button', { name: 'Build my plan' }).click()
await page.waitForURL('**/plan')
await page.locator('h1').waitFor()
await shot('04-plan')

await page.getByRole('link', { name: 'Library', exact: true }).click()
await page.waitForURL('**/library')
await shot('05-library')

await page.getByRole('link', { name: /Driving/ }).first().click()
await page.waitForURL('**/library/driving')
await shot('06-library-driving')

await page.goto(`${BASE}/coaches/gankas`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: 'George Gankas' }).waitFor()
await shot('07-coach-gankas')

// Save the coach and the first catalog video so Saves isn't empty
const saveCoach = page.getByRole('button', { name: 'Save this coach' })
if (await saveCoach.count()) await saveCoach.click()
const saveBtns = page.getByRole('button', { name: 'Save', exact: true })
if (await saveBtns.count()) await saveBtns.first().click()

await page.getByRole('link', { name: 'Books', exact: true }).click()
await page.waitForURL('**/books')
await page.getByRole('heading', { name: 'Books' }).waitFor()
await shot('08-books')
const bookSave = page.getByRole('button', { name: 'Save', exact: true })
if (await bookSave.count()) await bookSave.first().click()

await page.getByRole('link', { name: 'Saves', exact: true }).click()
await page.waitForURL('**/saves')
await shot('09-saves')

await page.goto(`${BASE}/ask`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: 'Ask a Pro' }).waitFor()
await shot('10-ask-a-pro')

await page.getByRole('link', { name: 'You', exact: true }).click()
await page.waitForURL('**/you')
await shot('11-you')

await browser.close()
console.log('done')
