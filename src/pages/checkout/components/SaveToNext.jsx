import { useCheckoutContext } from "../../../context/CheckoutContext";

const SaveToNext = () => {
  const {
    payment_form: { register },
  } = useCheckoutContext();

  return (
    <div className="flex items-center gap-2.5 [&>label]:cursor-pointer [&>label]:text-sm [&>label]:leading-5">
      <input
        type="checkbox"
        id="save_to_next"
        {...register("save_address_info_next")}
        className="checkbox"
      />
      <label htmlFor="save_to_next">Save this information for next time</label>
    </div>
  );
};

export default SaveToNext;
