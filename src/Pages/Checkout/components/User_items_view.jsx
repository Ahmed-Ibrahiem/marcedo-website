import { useState } from "react";
import { useCartContext } from "../../../Context/CartMenuContext";
import style from "../Css/User_items_view.module.css";
import Calculate_price from "./Calculate_price";
import Item from "./Item";
import { discount_codes } from "../../../assets/assets";
import Form_errors_message from "../../../Components/ui/Errors/Form_errors_message";
import { useCheckoutContext } from "../../../Context/CheckoutContext";

const User_items_view = () => {
  // Get cart items from cart context
  const { cartItemsData } = useCartContext();

  // Get discount info state and setter from checkout context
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
    <div className={style.items_area}>
      {/* Render each cart item using the Item component */}
      <div className={style.items_grid}>
        {Object.values(cartItemsData).map((data) => {
          return (
            <Item
              key={data.variants ? data.variants.id : data.id}
              data={data}
            />
          );
        })}
      </div>

      {/* Discount code input section */}
      <div className={`${style.discount_code}`}>
        <input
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
          className={`${style.apply} ${discount_info ? style.disabled : ""}`}
          onClick={handleApplyDiscount}
        >
          Apply
        </button>

        {/* Show error message if user clicked Apply with an invalid code */}
        {!discount_info && is_invalid_code && (
          <Form_errors_message message={"Invalid Code"} />
        )}
      </div>

      {/* Price summary component — receives discount info to calculate final price */}
      <Calculate_price discount_info={discount_info} />
    </div>
  );
};

export default User_items_view;
