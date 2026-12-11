import { useState } from "react";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";
import { FaAngleRight } from "react-icons/fa6";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";

const CountryBox = () => {
  // Track whether the country dropdown menu is open or closed
  const [is_menu_open, set_is_menu_open] = useState(false);

  // Get the payment form instance from checkout Context
  const { payment_form } = useCheckoutContext();

  // Destructure setValue (to update field), watch (to read field value), and errors
  const {
    setValue,
    watch,
    formState: { errors },
  } = payment_form;

  // Handler — sets the selected country in the form and triggers validation
  const handle_select_country = (country) => {
    setValue("address_info.country", country, {
      shouldDirty: true, // Mark field as modified
      shouldValidate: true, // Run validation immediately after setting value
    });
  };

  return (
    <>
      {/* Country dropdown container — toggles menu open/close on click */}
      <div
        className="box relative cursor-pointer [&>p]:text-sm [&>p]:leading-5 [&>p]:text-black [&>span]:text-xs [&>span]:leading-4 [&>span]:text-gray"
        onClick={() => set_is_menu_open(!is_menu_open)}
      >
        <span>Country/Region</span>

        {/* Display the currently selected country, or a placeholder if none selected */}
        <p className="current_option">
          {watch("address_info.country") || "select country..."}
        </p>

        {/* Arrow icon — indicates dropdown behavior */}
        <FaAngleRight
          className="absolute top-1/2 right-2.5 -translate-y-1/2 text-gray"
          size={15}
        />
        {/* Dropdown options — visible only when is_menu_open is true */}
        <div
          className={`absolute top-full left-0 z-10 flex w-full flex-col rounded-sm border border-border bg-white px-1.25 py-2.5 shadow-[0_0_5px_var(--gray-light-color)] [&>span]:p-1.25 [&>span:hover]:bg-gray-light ${
            is_menu_open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-7.5 opacity-0"
          }`}
        >
          <span onClick={() => handle_select_country("Egypt")}>Egypt</span>
          <span onClick={() => handle_select_country("United States")}>
            United States
          </span>
        </div>
      </div>

      {/* Show validation error if no country is selected */}
      {errors.address_info?.country && (
        <Form_errors_message message={errors.address_info?.country.message} />
      )}
    </>
  );
};

export default CountryBox;
