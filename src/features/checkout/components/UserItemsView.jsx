import { useState } from "react";
import CalculatePrice from "./CalculatePrice";
import { discount_codes } from "../../../assets/assets";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import { useCartContext } from "@/features/cart/context/CartMenuContext";
import CheckoutItem from "./Item";

const UserItemsView = () => {
  // Get cart items from cart Context
  const { cartItemsData } = useCartContext();

  // Get discount info state and setter from checkout Context
  const { discount_info, set_discount_info } = useCheckoutContext();

  // Local state to track the discount code input value
  const [discount_code, set_dicount_code] = useState("");

  // Tracks whether an invalid code attempt occurred for the current input
  const [is_invalid_code, set_is_invalid_code] = useState(false);

  const handleApplyDiscount = () => {
    const normalizedCode = discount_code.trim();
    const matchedDiscount = discount_codes.find(
      (dis) => dis.code === normalizedCode,
    );

    if (!matchedDiscount) {
      set_is_invalid_code(true);
      return;
    }

    set_is_invalid_code(false);
    set_discount_info(matchedDiscount);
  };

  return (
    // .items_area — sticky sidebar on desktop, normal full-width block at <= 1025px
    <div className="sticky top-5 left-0 flex w-118.75 flex-col self-start max-[1025px]:relative max-[1025px]:top-0 max-[1025px]:h-fit max-[1025px]:w-full">
      {/* Render each cart item using the Item component */}
      <div className="flex max-h-70 flex-col gap-5 overflow-auto px-1.25 py-2.5">
        {Object.values(cartItemsData).map((data) => {
          return (
            <CheckoutItem
              key={data.variants ? data.variants.id : data.id}
              data={data}
            />
          );
        })}
      </div>

      {/* Discount code input section */}
      <div className="relative my-6 flex flex-wrap items-center gap-5">
        <input
          className="grow rounded-sm border border-border bg-white px-5 py-2.5 text-base outline-1
           outline-transparent focus:border-blue focus:outline-blue"
          disabled={Boolean(discount_info)} // Disable input if a valid discount is already applied
          type="text"
          placeholder="Discount code or gift card"
          onBlur={(e) => {
            set_dicount_code(e.target.value);
            if (e.target.value.trim() === "") {
              set_is_invalid_code(false);
            }
          }}
          onChange={(e) => {
            if (discount_info) {
              set_dicount_code(discount_info.code);
            } else {
              set_dicount_code(e.target.value);
              set_is_invalid_code(false);
            }
          }}
          // Show the applied discount code if one exists, otherwise show typed input
          value={discount_info ? discount_info.code : discount_code}
        />

        {/* Apply button */}
        <button
          type="button"
          disabled={Boolean(discount_info)} // Disable if discount already applied
          className={`rounded-[5px] border-none p-2.5 text-base outline-none ${
            discount_info
              ? "cursor-auto bg-gray-light text-gray"
              : "cursor-pointer bg-blue-600! text-white"
          }`}
          onClick={handleApplyDiscount}
        >
          Apply
        </button>

        {/* Show error message if user clicked Apply with an invalid code */}
        {!discount_info && is_invalid_code && (
          <Form_errors_message
            message={"Invalid Code"}
            style={"absolute -bottom-5 left-0"}
          />
        )}
      </div>

      {/* Price summary component — receives discount info to calculate final price */}
      <CalculatePrice discount_info={discount_info} />
    </div>
  );
};

export default UserItemsView;
