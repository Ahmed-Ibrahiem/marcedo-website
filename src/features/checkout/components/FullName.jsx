import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";

const FullName = () => {
  // Destructure register and errors directly from the payment form in checkout Context
  const {
    payment_form: {
      register,
      formState: { errors },
    },
  } = useCheckoutContext();

  return (
    <div className="w-full grid grid-cols-[repeat(2,minmax(200px,1fr))] gap-2.5">
      {/* First Name field */}
      <div className="w-full">
        <input
          type="text"
          placeholder="First Name"
          className={`w-full px-5 py-3.75 border rounded-[10px] text-sm outline-none ${
            errors.address_info?.first_name
              ? "border-(--orange-color)"
              : "border-(--border-color)"
          }`}
          {...register("address_info.first_name")}
        />
        {/* Show error message if first name is invalid */}
        {errors.address_info?.first_name && (
          <Form_errors_message
            message={errors.address_info.first_name.message}
          />
        )}
      </div>

      {/* Last Name field */}
      <div className="w-full">
        <input
          type="text"
          placeholder="Last Name"
          className={`w-full px-5 py-3.75 border rounded-[10px] text-sm outline-none ${
            errors.address_info?.last_name
              ? "border-(--orange-color)"
              : "border-(--border-color)"
          }`}
          {...register("address_info.last_name")}
        />
        {/* Show error message if last name is invalid */}
        {errors.address_info?.last_name && (
          <Form_errors_message
            message={errors.address_info.last_name.message}
          />
        )}
      </div>
    </div>
  );
};

export default FullName;
