import { useEffect, useState } from "react";
import { useWatch } from "react-hook-form";
import {
  address_15_shopping_cost,
  address_20_shopping_cost,
} from "../../../assets/assets";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import { useCartContext } from "@/features/cart/context/CartMenuContext";

const DEFAULT_SHIPPING = "enter your shipping address";

const CalculatePrice = () => {
  // Get cart items and subtotal price from cart Context
  const { cartItemsData, SubtotalItemsPrice } = useCartContext();

  // Local state to display the shipping cost label in the UI
  const [shopping, set_shopping] = useState(DEFAULT_SHIPPING);

  // Get payment form, address suggestions, shopping_cost setter, total, and discount info from checkout Context
  const { payment_form, suggestions, set_shipping_cost, total, discount_info } =
    useCheckoutContext();

  // Watch the address field in real-time using react-hook-form
  const shopping_address = useWatch({
    name: "address_info.address",
    control: payment_form.control,
  });

  // Recalculate shipping cost and shopping_cost whenever the address changes
  useEffect(() => {
    const normalizedAddress = (shopping_address || "").trim().toLowerCase();

    if (normalizedAddress === "") {
      // Empty address — reset shipping display and remove shopping_cost
      set_shopping(DEFAULT_SHIPPING);
      set_shipping_cost(0);
    } else if (
      // Address matches 15% shopping_cost zone OR is not in the suggestions list (unknown address)
      address_15_shopping_cost.includes(normalizedAddress) ||
      !suggestions.includes(normalizedAddress)
    ) {
      set_shipping_cost(15);
      set_shopping("$15");
    } else if (address_20_shopping_cost.includes(normalizedAddress)) {
      // Address matches 20% shopping_cost zone
      set_shipping_cost(20);
      set_shopping("$20");
    } else {
      // Address is valid and not in any shopping_cost zone — free shipping
      set_shopping("Free");
    }
  }, [shopping_address, set_shipping_cost, suggestions]);

  return (
    <div className="flex flex-col gap-2.5 [&>div]:flex [&>div]:flex-wrap [&>div]:items-center [&>div]:justify-between [&>div]:gap-5 [&>div]:text-sm [&>div]:leading-5">
      {/* Show discount badge only if a valid discount code has been applied */}
      {discount_info && (
        <div className="text-green">
          <p>You have discount</p> <span>15%</span>
        </div>
      )}

      {/* Subtotal row — shows number of items and their combined price */}
      <div className="subtotal">
        <p>Subtotal . {cartItemsData.length} items</p>
        <span>${SubtotalItemsPrice}</span>
      </div>

      {/* Shipping row — dynamically shows cost based on address input */}
      <div className="shopping">
        <p>Shipping</p>
        <span>{shopping}</span>
      </div>

      {/* Total row — final price after applying shopping_cost and discount */}
      <div className="mt-3.75 text-lg! leading-7! font-semibold">
        <p>Total</p>
        <span>EGP ${total}</span>
      </div>
    </div>
  );
};

export default CalculatePrice;
