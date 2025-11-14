import { test } from "@playwright/test";
import { argosScreenshot } from "@argos-ci/playwright";

test("Argos Snapshot POC", async ({ page }) => {
  await page.goto("https://argos-ci.com/"); // เว็บทดสอบ

  // 1. Snapshot แรก: Home Page
  await argosScreenshot(page, "Argos Homepage Baseline"); 
  
  await page.click('[href="/pricing"]'); // คลิกไปหน้า Pricing
  
  // 2. Snapshot ที่สอง: Pricing Page (ควรจะต่างจากรูปแรก)
  await argosScreenshot(page, "Argos Pricing Page"); 
});