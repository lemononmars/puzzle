import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
	await page.route(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//, (route) => route.abort());
});

test('finds rhymes while typing and changes vowel length and syllable filters', async ({
	page
}) => {
	await page.goto('/tools/rhymes');
	const input = page.getByLabel('คำที่ต้องการค้นหา', { exact: true });
	await input.fill('รัก');
	const results = page.getByRole('list', { name: 'คำคล้องจอง', exact: true });
	await expect(results.getByText('พัก', { exact: true })).toBeVisible();
	await expect(results.getByText('มาก', { exact: true })).toHaveCount(0);
	await page.getByLabel('เสียงสระ', { exact: true }).selectOption('both');
	await expect(results.getByText('มาก', { exact: true })).toBeVisible();
	await input.fill('ความรัก');
	await expect(page.getByRole('heading', { name: 'คำที่คล้องจองกับ “ความรัก”' })).toBeVisible();
	await expect(results.getByText('พัก', { exact: true })).toHaveCount(0);
	await page.getByLabel('จำนวนพยางค์', { exact: true }).selectOption('any');
	await expect(results.getByText('พัก', { exact: true })).toBeVisible();
});

test('filters written tone marks and restores a shared search', async ({ page }) => {
	await page.goto('/tools/rhymes?q=บ้าน');
	const results = page.getByRole('list', { name: 'คำคล้องจอง', exact: true });
	await expect(results.getByText('งาน', { exact: true })).toHaveCount(0);
	await page.getByLabel('รูปวรรณยุกต์', { exact: true }).selectOption('any');
	await expect(results.getByText('งาน', { exact: true })).toBeVisible();
	await page.reload();
	await expect(page.getByLabel('คำที่ต้องการค้นหา', { exact: true })).toHaveValue('บ้าน');
	await expect(page.getByLabel('รูปวรรณยุกต์', { exact: true })).toHaveValue('any');
});

test('fits mobile and handles empty and unknown words', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/tools/rhymes');
	await expect(page.getByText('พิมพ์คำเพื่อเริ่มค้นหาคำคล้องจอง', { exact: true })).toBeVisible();
	await page.getByLabel('คำที่ต้องการค้นหา', { exact: true }).fill('abc');
	await expect(page.getByText('ไม่พบคำนี้ในพจนานุกรม ลองค้นหาด้วยคำอื่น')).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
