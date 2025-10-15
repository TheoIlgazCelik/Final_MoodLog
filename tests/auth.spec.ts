import { test, expect } from "@playwright/test";

test.describe.configure({ mode: "serial" });

const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const alphabetic = lowercase + uppercase;
const digits = "0123456789";
const special = "!@#$%^&*";

const testEmail = randomEmail();
const strongPassword = randomStrongPassword();

test("should reject password without lowercase letters", async ({ page }) => {
  //1. Goto Login page.
  await page.goto("/signup");

  //2. Create a weak password.
  const weakPassword = mixedRequirements({
    lowercase: 0,
    uppercase: 3,
    digits: 3,
    special: 3,
  });

  //3. Enter email + password into form
  await page.fill('input[name="password"]', weakPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert
  await expect(
    page.getByText("password must contain at least 1 lowercase letter"),
  ).toBeVisible();
});

test("should reject password without uppercase letters", async ({ page }) => {
  //1. Goto Login page.
  await page.goto("/signup");

  //2. Create a weak password.
  const weakPassword = mixedRequirements({
    lowercase: 3,
    uppercase: 0,
    digits: 3,
    special: 3,
  });

  //3. Enter email + password into form
  await page.fill('input[name="password"]', weakPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert
  await expect(
    page.getByText("password must contain at least 1 uppercase letter"),
  ).toBeVisible();
});

test("should reject password without digit", async ({ page }) => {
  //1. Goto Login page.
  await page.goto("/signup");

  //2. Create a weak password.
  const weakPassword = mixedRequirements({
    lowercase: 3,
    uppercase: 3,
    digits: 0,
    special: 3,
  });

  //3. Enter email + password into form
  await page.fill('input[name="password"]', weakPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert
  await expect(
    page.getByText("password must contain at least 1 digit"),
  ).toBeVisible();
});

test("should reject password without special character", async ({ page }) => {
  //1. Goto Login page.
  await page.goto("/signup");

  //2. Create a weak password.
  const weakPassword = mixedRequirements({
    lowercase: 3,
    uppercase: 3,
    digits: 3,
    special: 0,
  });

  //3. Enter email + password into form
  await page.fill('input[name="password"]', weakPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert
  await expect(
    page.getByText("password must contain at least 1 special character"),
  ).toBeVisible();
});

test("should reject password less than 8 characters", async ({ page }) => {
  //1. Goto Login page.
  await page.goto("/signup");

  //2. Create a weak password.
  const weakPassword = mixedRequirements({
    lowercase: 4,
    uppercase: 1,
    digits: 1,
    special: 1,
  });

  //3. Enter email + password into form
  await page.fill('input[name="password"]', weakPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert
  await expect(
    page.getByText("password must be at least 8 characters"),
  ).toBeVisible();
});

test("should allow creation of strong account", async ({ page }) => {
  //1. Goto Login page.
  await page.goto("/signup");

  //2. Enter email + password into form
  await page.fill('input[name="password"]', strongPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert.
  await page.waitForURL("/");
  await expect(page.getByText("Login")).not.toBeVisible();
});

test("should allow login with correct credentials", async ({ page }) => {
  //1. Navigate to Login
  await page.goto("/login");

  //2. Enter email + password into form
  await page.fill('input[name="password"]', strongPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //3. Assert.
  await page.waitForURL("/");
  await expect(page.getByText("Login")).not.toBeVisible();
});

test("should allow logout", async ({ page }) => {
  // 1. Goto login page
  await page.goto("/login");

  //2. Enter email + password into form
  await page.fill('input[name="password"]', strongPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');
  await page.waitForURL("/");

  // In home page attempt logout
  await page.click("#dropdown-menu");
  await page.click("#logout");

  await page.waitForURL("/");
  await expect(page.getByText("Login")).toBeVisible();
});

test("should reject login with invalid credentials", async ({ page }) => {
  //1. Get a strong password which doesn't match the account password.
  let badPassword = strongPassword;
  while (badPassword === strongPassword) {
    badPassword = randomStrongPassword();
  }

  //2. Navigate to Login
  await page.goto("/login");

  //3. Enter email + bad password into form
  await page.fill('input[name="password"]', badPassword);
  await page.fill('input[name="email"]', testEmail);
  await page.click('button[type="submit"]');

  //4. Assert
  await expect(page.getByText("invalid password")).toBeVisible();
});

function choice(arr: string): string {
  return arr.charAt(Math.floor(Math.random() * arr.length));
}

function randomEmail(): string {
  let result = "";
  for (let i = 0; i < 50; i++) {
    result += choice(alphabetic);
  }
  result += "test@gmail.com";
  return result;
}

function randomStrongPassword() {
  return mixedRequirements({
    lowercase: 5,
    uppercase: 1,
    digits: 1,
    special: 1,
  });
}

function mixedRequirements(amount: {
  lowercase: number;
  uppercase: number;
  digits: number;
  special: number;
}): string {
  const chars: string[] = [];

  for (let i = 0; i < amount.lowercase; i++) {
    chars.push(choice(lowercase));
  }

  for (let i = 0; i < amount.uppercase; i++) {
    chars.push(choice(uppercase));
  }

  for (let i = 0; i < amount.digits; i++) {
    chars.push(choice(digits));
  }

  for (let i = 0; i < amount.special; i++) {
    chars.push(choice(special));
  }

  // Randomly shuffles the array.
  // Could use other algorithms but this is fine
  const shuffled = chars
    .map((char) => ({ char, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ char }) => char);

  return shuffled.join("");
}
