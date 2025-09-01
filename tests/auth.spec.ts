import { test, expect } from "@playwright/test";

import axios from "axios";

const TEST_FIRSTNAME = "Billy";
const TEST_LASTNAME = "Joel";

const NAME = `${TEST_FIRSTNAME} ${TEST_LASTNAME}`;

const MAILDEV_URL = "http://localhost:1080";

// Dumb polling function (no polling interval etc)
async function waitForEmail(to: string, timeout: number = 5000) {
  const start = Date.now();

  while (Date.now() - start <= timeout) {
    const res = await axios.get(MAILDEV_URL + "/email");
    const emails = res.data;

    // console.log(emails);

    const email = emails.find((email) => email.to[0].address === to);
    if (email != null) return email;
  }
}

test("OTP login flow", async ({ page }) => {
  const randomString = Math.random().toString(36).substring(7);
  const testEmail = `${randomString}@example.com`;

  // 1. Goto login page
  await page.goto("/login");

  // 2. Request a one time password
  await page.fill('input[type="email"]', testEmail);
  await page.getByRole("button", { name: "Request OTP" }).click();

  const email = await waitForEmail(testEmail, 5000);
  const otp = email.text.match(/\d+/)[0];

  // 4. Enter OTP in frontend
  await page.fill('input[name="otp"]', otp);
  await page.click('button[type="submit"]');
  await page.waitForURL("/");

  // 5. Fill in details
  // await page.locator('a[href*="/details"]').click();
  await page.goto("/details");

  await page.fill('input[name="firstName"]', TEST_FIRSTNAME);
  await page.fill('input[name="lastName"]', TEST_LASTNAME);

  await page.click('button[type="submit"]');

  // 6. Check user details have been persisted
  await page.waitForURL("/");
  await expect(page.getByText(NAME)).toBeVisible();

  // 7. Log user out
  await page.click('button[type="submit"]');

  // Could also check for presence of logout button
  await expect(page.getByText(NAME)).toHaveCount(0);
});

test("random password not allowed", async ({ page }) => {
  const randomString = Math.random().toString(36).substring(7);
  const testEmail = `${randomString}@example.com`;

  const DIGITS = 8;
  const randomCode = (
    Math.floor(Math.random() * (10 ** DIGITS - 10 ** (DIGITS - 1) + 1)) +
    10 ** (DIGITS - 1)
  ).toString();

  // Fill in random password
  await page.goto("/login");
  await page.fill('input[type="email"]', testEmail);
  await page.getByRole("button", { name: "Request OTP" }).click();
  await page.fill('input[name="otp"]', randomCode);
  await page.click('button[type="submit"]');

  await page.goto("/");
  await expect(page.getByText("Sign In")).toBeVisible();
});
