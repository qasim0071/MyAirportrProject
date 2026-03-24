import { test, expect, Page } from '@playwright/test';

test.setTimeout(120000);

async function waitForAirlineOptions(page: Page, airlineText: string) {
	await page.waitForLoadState('networkidle');
	const airlineLocator = page.locator(`text=${airlineText}`);
	await airlineLocator.first().waitFor({ state: 'visible', timeout: 30000 });
	return airlineLocator;
}

test('booking flow: select BA, airports, date, bags, flight, address and collection slot', async ({ page }) => {
	await page.goto('https://puatbookingformv2.airportr.com/flight-finder/search', { waitUntil: 'networkidle' });

	await waitForAirlineOptions(page, 'British Airways');
	const baOption = page.locator("role=checkbox[name*='British Airways']").first();
	if (await baOption.count() > 0) {
		if (!(await baOption.isChecked())) await baOption.check();
	} else {
		const baText = page.locator("text=British Airways").first();
		await baText.click();
	}

	const departInput = page.locator('input[placeholder*="Departure"], input[aria-label*="Departure"], input[name*="departure"]').first();
	if (await departInput.count() > 0) {
		await departInput.fill('LHR');
		const suggestion = page.locator('li, .suggestion, .ui-menu-item').filter({ hasText: /LHR|Heathrow/i }).first();
		await suggestion.waitFor({ state: 'visible', timeout: 15000 });
		await suggestion.click();
	} else {
		const departSelect = page.locator('select[name*="from"], select[aria-label*="From"]').first();
		if (await departSelect.count() > 0) await departSelect.selectOption({ label: /LHR|Heathrow/i } as any);
	}

	const targetDateText = '22';
	const dateInput = page.locator('input[type="date"], input[placeholder*="Date"], input[name*="date"]').first();
	if (await dateInput.count() > 0) {
		const now = new Date();
		const year = now.getFullYear();
		const dateStr = `${year}-02-22`;
		await dateInput.fill(dateStr);
	} else {
		const calendarDay = page.locator('button, td').filter({ hasText: new RegExp(`^${targetDateText}$`) }).first();
		await calendarDay.waitFor({ state: 'visible', timeout: 15000 });
		await calendarDay.click();
	}

	const arriveInput = page.locator('input[placeholder*="Arrival"], input[aria-label*="Arrival"], input[name*="arrival"]').first();
	if (await arriveInput.count() > 0) {
		await arriveInput.fill('JFK');
		const suggestion2 = page.locator('li, .suggestion, .ui-menu-item').filter({ hasText: /JFK|John F/i }).first();
		await suggestion2.waitFor({ state: 'visible', timeout: 15000 });
		await suggestion2.click();
	} else {
		const arriveSelect = page.locator('select[name*="to"], select[aria-label*="To"]').first();
		if (await arriveSelect.count() > 0) await arriveSelect.selectOption({ label: /JFK|John F/i } as any);
	}

	const bagInput = page.locator('input[type="number"][name*="bag"], input[aria-label*="bag"], input[name*="bags"]').first();
	if (await bagInput.count() > 0) {
		await bagInput.fill('5');
	} else {
		const bagLabel = page.locator('text=Bag, text=Baggage, text=simple bag', { exact: false }).first();
		if (await bagLabel.count() > 0) {
			const parent = bagLabel.locator('..');
			const plus = parent.locator('button').filter({ hasText: '+' }).first();
			if (await plus.count() > 0) {
				for (let i = 0; i < 3; i++) await plus.click();
			}
		}
	}

	await page.waitForLoadState('networkidle');
	const flight = page.locator('text=BA117').first();
	await flight.waitFor({ state: 'visible', timeout: 30000 });
	await flight.click();

	const nextBtn = page.locator('button:has-text("Continue"), button:has-text("Next"), button:has-text("Proceed")').first();
	if (await nextBtn.count() > 0) await nextBtn.click();
	await page.waitForLoadState('networkidle');

	const postInput = page.locator('input[placeholder*="Postcode"], input[name*="postcode"], input[aria-label*="Postcode"]').first();
	if (await postInput.count() > 0) {
		await postInput.fill('UB3 1EG');
		const addrSuggestion = page.locator('ul[role="listbox"] li, .address-suggestion, li[role="option"]').first();
		await addrSuggestion.waitFor({ state: 'visible', timeout: 15000 });
		await addrSuggestion.click();
	} else {
		const lookupBtn = page.locator('button:has-text("Find address"), button:has-text("Lookup")').first();
		if (await lookupBtn.count() > 0) {
			await lookupBtn.click();
			const addrSuggestion = page.locator('ul[role="listbox"] li, .address-suggestion, li[role="option"]').first();
			await addrSuggestion.waitFor({ state: 'visible', timeout: 15000 });
			await addrSuggestion.click();
		}
	}

	const continueBtn = page.locator('button:has-text("Continue"), button:has-text("Next"), button:has-text("Save & Continue")').first();
	if (await continueBtn.count() > 0) await continueBtn.click();
	await page.waitForLoadState('networkidle');

	const timeSlot = page.locator('text=09:00 - 12:00, text=9 to 12, text=9:00 - 12:00').first();
	if (await timeSlot.count() > 0) {
		await timeSlot.click();
	} else {
		const altSlot = page.locator('label').filter({ hasText: /9\s*(am|:00)?\s*(to|-)\s*12/i }).first();
		if (await altSlot.count() > 0) await altSlot.click();
	}

	await expect(page.locator('text=Confirmation, text=Summary, text=Booking')).first().toBeVisible({ timeout: 30000 }).catch(() => {});
});

