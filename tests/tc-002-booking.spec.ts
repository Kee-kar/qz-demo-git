import { test, expect } from '@playwright/test';
import testData from './test-data/tc-002.data.json';

test('TC-002: Confirm booking for seeded Bengaluru property room', async ({ page }) => {
  // Navigate to the property's room selection page
  await page.goto(testData.path);

  // Step 1: Open the seeded property's room selection page (handled by goto)

  // Step 2: Select the Deluxe King Room
  // Find the room row containing the room name and click its Select button
  const roomRow = page.getByTestId('room-list').locator('.room-row', { hasText: testData.data.roomName });
  await roomRow.getByRole('button', { name: 'Select' }).click();

  // Step 3: Enter guest details
  await page.getByTestId('guest-name-input').fill(testData.data.guestName);
  await page.getByTestId('guest-email-input').fill(testData.data.guestEmail);
  await page.getByTestId('guest-phone-input').fill(testData.data.guestPhone);

  // Step 4: Confirm booking
  await page.getByTestId('confirm-booking-submit').click();

  // Expected: Confirmation page shows reservation number, property name, and stay dates
  const confirmationPanel = page.getByTestId('confirmation-panel');
  await expect(confirmationPanel).toBeVisible();
  await expect(page.getByTestId('reservation-number')).not.toBeEmpty();
  await expect(page.getByTestId('confirmation-property-name')).toContainText(testData.expected.propertyName);
  await expect(page.getByTestId('confirmation-dates')).toContainText(testData.expected.stayDates);
});
