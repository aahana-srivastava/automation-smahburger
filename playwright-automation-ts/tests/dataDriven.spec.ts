import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { MenuPage } from "../pages/MenuPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { CreateYourOwnPage } from "../pages/CreateYourOwnPage";
import { OrderSummaryPage } from "../pages/OrderSummaryPage";
import { LocationPage } from "../pages/LocationPage";

test.describe("Data-driven Smashburger Order Flow", () => {
  const zip = "80246"; // Test zip code
  const itemsWithoutImages = [
    "ALL-AMERICAN MEAL DEAL",
    "DELUXE MEAL DEAL",
    "CLASSIC MEAL DEAL",
    "4 CLASSICS BUNDLE",
    "AMERICANA DOG",
    "CHILI CHEESE DOG",
    "CHILI CHEESE JALAPENO DOG",
    "CHILLED CHICKEN CHEF SALAD",
    "CREATE YOUR OWN",
  ];

  test("should create burger, add extra items, and verify at checkout", async ({ page }) => {
    const home = new HomePage(page);
    const location = new LocationPage(page);
    const menu = new MenuPage(page);
    const createYourOwn = new CreateYourOwnPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);
    const summary = new OrderSummaryPage(page);

    // -----------------------------
    // Step 1: Pre-condition
    // -----------------------------
    await home.open();
    await home.acceptCookies();
    await home.startOrder();
    await location.searchByZip(zip);

    // -----------------------------
    // Step 2: Create Your Own Burger
    // -----------------------------
    await createYourOwn.addRandomBurgerToppings(5, 6);

    // Track added items for later validation
    const expectedItems: string[] = ["CREATE YOUR OWN"];


    const shuffled = itemsWithoutImages.sort(() => 0.5 - Math.random());
    const extraItems = shuffled.slice(0, 3 + Math.floor(Math.random() * 2));

    for (const item of extraItems) {
      await menu.addMenuItem("ALL-THE-TIME VALUE MENU", item);
      expectedItems.push(item);
    }

    // -----------------------------
    // Step 4: Go to Cart
    // -----------------------------
    await cart.open();
    for (const item of expectedItems) {
      await expect(cart.cartItems).toContainText(item);
    }

    // -----------------------------
    // Step 5: Checkout
    // -----------------------------
    await cart.proceedToCheckout();
    await checkout.verifyCheckoutPage();
    await expect(checkout.title).toContainText("Checkout");

    // -----------------------------
    // Step 6: Verify Order Summary
    // -----------------------------
    await summary.verifyItems(expectedItems);

    // Close test with pass
    console.log("✅ Test completed successfully with items:", expectedItems);
  });
});
