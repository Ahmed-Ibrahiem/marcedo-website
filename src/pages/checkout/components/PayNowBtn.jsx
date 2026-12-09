import { useCheckoutContext } from "@/context/CheckoutContext";

const PayNowBtn = () => {
  const {
    payment_form: {
      formState: { isValid, isSubmitting },
    },
  } = useCheckoutContext();

  return (
    <button
      type="submit"
      disabled={!isValid || isSubmitting}
      style={
        isValid
          ? { color: "var(--white-color)", background: "var(--blue-color)" }
          : {
              color: "var(--gray-color)",
              background: "#ccc",
              cursor: "not-allowed",
            }
      }
      className="pay_now"
    >
      {isSubmitting ? "loading.." : " Pay Now"}
    </button>
  );
};

export default PayNowBtn;
