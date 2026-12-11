import Contact_box from "./ContactBox";
import DeliveryBox from "./DeliveryBox";
import AddressBox from "./AddressBox";
import { useWatch } from "react-hook-form";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";

const CheckoutForm = () => {
  const { payment_form } = useCheckoutContext();

  const delivery_type = useWatch({
    name: "delivery_type",
    control: payment_form.control,
  });

  return (
    <div className="payment_area">
      <Contact_box />
      <DeliveryBox />
      {delivery_type == "ship" && <AddressBox />}
    </div>
  );
};

export default CheckoutForm;
