import { FaTruck } from "react-icons/fa6";
import Form_errors_message from "../../../components/ui/errors/FormErrorsMessage";
import style from "../css/DeliveryBox.module.css";
import { FaHome } from "react-icons/fa";
import { useCheckoutContext } from "@/context/CheckoutContext";

const DeliveryBox = () => {
  // Destructure register and errors directly from the payment form in checkout Context
  const {
    payment_form: {
      register,
      formState: { errors },
    },
  } = useCheckoutContext();

  return (
    <div className={style.DeliveryBox}>
      {/* Section header */}
      <div className="title">
        <h2>Delivery</h2>
      </div>

      {/* Delivery type options — Ship or Pick Up */}
      <div className={style.options}>
        {/* Ship option — user receives order at their address */}
        <div className={`${style.ship} ${style.input_box}`}>
          <input
            type="radio"
            name="delivery"
            value={"ship"}
            id="ship"
            {...register("delivery_type")} // Register with react-hook-form
          />
          <label htmlFor="ship">Ship</label>
          <FaTruck
            className="absolute top-[50%] right-2.5 translate-y-[-50%] text-gray"
            size={18}
          />
        </div>

        {/* Pick Up option — user collects order from a location */}
        <div className={`${style.input_box}`}>
          <input
            type="radio"
            name="delivery"
            value={"Pick-up"}
            id="Pick-up"
            {...register("delivery_type")} // Register with react-hook-form
          />
          <label htmlFor="Pick-up">Pick Up</label>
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
