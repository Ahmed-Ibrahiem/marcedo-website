import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import CreditCardForm from "./CreditCardForm";
import { useWatch } from "react-hook-form";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

// Shared classes for every option row (was `.payment_options section`)
const option_base = "flex items-center gap-2.5 border p-5 cursor-pointer";

// Border color changes when the option is active (was `section.active`)
const option_border = (active) =>
  active
    ? "border-[color:var(--orange-color)]"
    : "border-[color:var(--border-color)]";

// Label color changes when the option is active (was `section.active > label`)
const option_label = (active) =>
  `text-sm cursor-pointer ${
    active
      ? "text-[color:var(--black-color)]"
      : "text-[color:var(--gray-color)]"
  }`;

const PaymentType = () => {
  // Get the payment form instance from checkout Context
  const { payment_form } = useCheckoutContext();

  // Destructure register and setValue from the form
  const { register, setValue } = payment_form;

  // Watch the payment_type field in real-time to reflect the active selection in the UI
  const payment_type = useWatch({
    name: "payment_type",
    control: payment_form.control,
  });

  const is_card = payment_type == "credit_card";
  const is_cod = payment_type == "cash_on_delivery";
  const is_visa = payment_type == "visa";

  // Handler — updates the payment_type field and triggers validation immediately
  const update_payment_type = (value) => {
    setValue("payment_type", value, {
      shouldValidate: true, // Run validation after update
      shouldDirty: true, // Mark field as modified
    });
  };

  return (
    <div className="w-full mb-7.5">
      {/* Section header */}
      <div className="mb-5">
        <h2 className="text-[20px] font-normal mb-2.5">Payment</h2>
        <p className="text-sm text-gray">
          All transactions are secure and encrypted.
        </p>
      </div>

      <div>
        {/* Credit Card option — highlights when selected */}
        <section
          onClick={() => update_payment_type("credit_card")}
          className={`${option_base} ${option_border(is_card)} relative rounded-t-[10px]`}
        >
          <input
            type="radio"
            name="payment_type"
            id="credit_card"
            value="credit_card"
            {...register("payment_type")}
          />
          <label htmlFor="credit_card" className={option_label(is_card)}>
            Credit card
          </label>
          <img
            src={optimizeCloudinaryUrl(
              "https://res.cloudinary.com/dsqaber42/image/upload/v1797160588/credit_card_sfxwtp.svg",
              500,
            )}
            className="w-8.75 absolute top-1/2 right-5 -translate-y-1/2"
            loading="lazy"
          />
        </section>

        {/* Credit card form — collapsed by default, expands when credit_card is selected */}
        <section
          className={`flex items-center gap-2.5 border border-y-0 border-border p-0 overflow-hidden transition-all duration-400 ease-out ${
            is_card ? "max-h-75" : "max-h-0"
          }`}
        >
          <CreditCardForm />
        </section>

        {/* Cash on Delivery option — highlights when selected */}
        <section
          onClick={() => update_payment_type("cash_on_delivery")}
          className={`${option_base} ${option_border(is_cod)}`}
        >
          <input
            type="radio"
            name="payment_type"
            id="cash_on_delivery"
            value="cash_on_delivery"
            {...register("payment_type")}
          />
          <label htmlFor="cash_on_delivery" className={option_label(is_cod)}>
            Cash on Delivery (COD)
          </label>
        </section>

        {/* Visa option — highlights when selected */}
        <section
          onClick={() => update_payment_type("visa")}
          className={`${option_base} ${option_border(is_visa)} rounded-b-[10px]`}
        >
          <input
            type="radio"
            name="payment_type"
            id="visa"
            value="visa"
            {...register("payment_type")}
          />
          <label htmlFor="visa" className={option_label(is_visa)}>
            Visa
          </label>
        </section>
      </div>
    </div>
  );
};

export default PaymentType;
