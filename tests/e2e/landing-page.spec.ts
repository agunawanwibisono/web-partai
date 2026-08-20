import { test, expect } from "@playwright/test";

test.describe("Landing Page & Request Demo E2E", () => {
  test("loads landing page and verifies key sections and CTA", async ({ page }) => {
    await page.goto("/");

    // 1. Check title & brand
    await expect(page).toHaveTitle(/PartaiOS/);
    await expect(page.getByText("PartaiOS").first()).toBeVisible();

    // 2. Check Hero CTA
    const heroCta = page.getByRole("link", { name: /Request Demo/i }).first();
    await expect(heroCta).toBeVisible();

    // 3. Check Features Section
    await expect(page.getByText("Surat Masuk").first()).toBeVisible();
    await expect(page.getByText("Disposisi Cepat").first()).toBeVisible();

    // 4. Fill and submit demo request form
    await page.fill("#name", "Dr. H. Hendra Wijaya");
    await page.fill("#organization", "Partai Reformasi Keadilan");
    await page.fill("#role", "Sekretaris Wilayah");
    await page.selectOption("#organizationLevel", "provinsi");
    await page.fill("#email", "hendra.wijaya@reformasi.org");
    await page.fill("#phone", "081298765432");
    await page.fill("#message", "Mohon penjelasan modul disposisi mobile.");

    await page.click("button[type='submit']");

    // 5. Verify success confirmation
    await expect(
      page.getByText("Permohonan Demo Berhasil Dikirim!")
    ).toBeVisible({ timeout: 10000 });
  });
});
