import { useEffect } from "react";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";

const CreditCardForm = () => {
  const { payment_form } = useCheckoutContext();
  const {
    register,
    formState: { errors },
  } = payment_form;

  useEffect(() => {
    localStorage.credit_card_info = JSON.stringify();
  }, []);

  return (
    <div className="grid w-full grid-cols-2 gap-6.25 bg-gray-light p-5 [&_div]:relative [&_div_input]:w-full [&_div_input]:rounded-sm [&_div_input]:border [&_div_input]:border-[#ccc] [&_div_input]:bg-white [&_div_input]:px-4 [&_div_input]:py-3 [&_div_input]:outline-2 [&_div_input]:outline-transparent [&_div_input]:transition-[0.3s] [&_div_input:focus]:border-transparent [&_div_input:focus]:outline-2 [&_div_input:focus]:outline-blue">
      <div className="col-span-2">
        <input
          type="number"
          placeholder="Card number"
          {...register("credit_info.card_number")}
        />
        {errors.credit_info?.card_number && (
          <Form_errors_message
            message={errors.credit_info?.card_number?.message}
          />
        )}
      </div>
      <div>
        <input
          type="month"
          placeholder="Expiration date (MM / YY)"
          {...register("credit_info.expiration_data", { valueAsDate: true })}
        />
        {errors.credit_info?.expiration_data && (
          <Form_errors_message
            message={errors.credit_info?.expiration_data?.message}
          />
        )}
      </div>
      <div>
        <input
          type="number"
          placeholder="Security Code"
          {...register("credit_info.cvv")}
        />
        {errors.credit_info?.cvv && (
          <Form_errors_message message={errors.credit_info?.cvv?.message} />
        )}
      </div>
      <div className="col-span-2">
        <input
          type="text"
          placeholder="Name of card"
          {...register("credit_info.card_name")}
        />
        {errors.credit_info?.card_name && (
          <Form_errors_message
            message={errors.credit_info?.card_name?.message}
          />
        )}
      </div>
    </div>
  );
};

export default CreditCardForm;
