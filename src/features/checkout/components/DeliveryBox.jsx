import { FaTruck } from "react-icons/fa6";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";
import { FaHome } from "react-icons/fa";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";

const DeliveryBox = () => {
  // Destructure register and errors directly from the payment form in checkout Context
  const {
    payment_form: {
      register,
      formState: { errors },
    },
  } = useCheckoutContext();

  return (
    <div className="mb-5">
      {/* Section header */}
      <div className="title flex items-end justify-between">
        <h2 className="text-xl font-medium">Delivery</h2>
      </div>

      {/* Delivery type options — Ship or Pick Up */}
      <div className="my-2.5">
        {/* Ship option — user receives order at their address */}
        <div className="relative flex items-center gap-2.5 px-5 py-3.75 border-[1.5px] border-(--border-color) text-sm cursor-pointer rounded-t-[10px]">
          <input
            type="radio"
            name="delivery"
            value={"ship"}
            id="ship"
            className="appearance-none relative w-5 h-5 rounded-full border-2 border-(--gray-light-color) cursor-pointer checked:border-6 checked:border-(--orange-color)"
            {...register("delivery_type")} // Register with react-hook-form
          />
          <label htmlFor="ship" className="cursor-pointer">
            Ship
          </label>
          <FaTruck
            className="absolute top-[50%] right-2.5 translate-y-[-50%] text-gray"
            size={18}
          />
        </div>

        {/* Pick Up option — user collects order from a location */}
        <div className="relative flex items-center gap-2.5 px-5 py-3.75 border-[1.5px] border-(--border-color) text-sm cursor-pointer rounded-b-[10px]">
          <input
            type="radio"
            name="delivery"
            value={"Pick-up"}
            id="Pick-up"
            className="appearance-none relative w-5 h-5 rounded-full border-2 border-(--gray-light-color) cursor-pointer checked:border-6 checked:border-(--orange-color)"
            {...register("delivery_type")} // Register with react-hook-form
          />
          <label htmlFor="Pick-up" className="cursor-pointer">
            Pick Up
          </label>
          <FaHome
            className="absolute top-[50%] right-2.5 translate-y-[-50%] text-gray"
            size={18}
          />
        </div>
      </div>

      {/* Show validation error if no delivery type is selected */}
      {errors.delivery_type && (
        <Form_errors_message message={errors.delivery_type.message} />
      )}
    </div>
  );
};

export default DeliveryBox;
