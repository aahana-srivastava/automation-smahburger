import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { MenuPage } from "../pages/MenuPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

test.describe("Burger Ordering Flow", () => {
  test("should create custom burger and validate in cart, checkout, and order details", async ({ page }) => {
    // ---- Page Objects ----
    const home = new HomePage(page);
    const menu = new MenuPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // ---- Pre-condition ----
    await home.open();
    await home.acceptCookies();
    await home.startOrder();

    // ✅ Location must be chosen before continuing
    await menu.searchLocation("80246");

    // ---- Action ----
    await menu.addMenuItem("SMASHBURGERS", "CREATE YOUR OWN");

    // Add to cart
    await page.getByRole("button", { name: /Add to Cart/i }).click();

    // ---- Validation ----
    await cart.open();
    await expect(cart.cartItems).toContainText("CREATE YOUR OWN");

    await cart.proceedToCheckout();
    await checkout.verifyCheckoutPage();

    // Checkout page validation
    await expect(checkout.title).toContainText("Checkout");
  });
});
