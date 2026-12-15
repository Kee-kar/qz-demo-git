import { test, expect } from '@playwright/test';
import testData from './test-data/tc-001.data.json';

test('TC-001: Search for Bengaluru hotels returns seeded property', async ({ page }) => {
  // Navigate to starting page
  await page.goto(testData.path);

  // Step 1: Open the hotel search page (handled by goto)

  // Step 2: Enter destination
  await page.getByTestId('destination-input').fill(testData.data.destination);

  // Step 3: Set check-in and check-out dates
  await page.getByTestId('check-in-input').fill(testData.data.checkIn);
  await page.getByTestId('check-out-input').fill(testData.data.checkOut);

  // Step 4: Set rooms and adults
  await page.getByTestId('rooms-input').fill(testData.data.rooms);
  await page.getByTestId('adults-input').fill(testData.data.adults);

  // Step 5: Click search
  await page.getByTestId('search-submit').click();

  // Expected: Results show the seeded property with an available room and nightly rate
  const results = page.getByTestId('search-results');
  await expect(results).toContainText(testData.expected.propertyName);
});
