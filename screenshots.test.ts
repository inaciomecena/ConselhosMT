import { test } from '@playwright/test';

const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop-small', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'desktop-large', width: 1920, height: 1080 },
];

for (const viewport of viewports) {
  test(`Design System - ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('http://localhost:3000/design-system', { waitUntil: 'networkidle' });
    
    // Wait for the page to fully render
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1000);
    
    // Take full page screenshot
    await page.screenshot({ 
      path: `screenshots/design-system-${viewport.name}-${viewport.width}x${viewport.height}.png`,
      fullPage: true 
    });
    
    // Also take viewport screenshot
    await page.screenshot({ 
      path: `screenshots/design-system-${viewport.name}-${viewport.width}x${viewport.height}-viewport.png`,
      fullPage: false 
    });
    
    console.log(`Screenshot saved for ${viewport.name}: ${viewport.width}x${viewport.height}`);
  });
}