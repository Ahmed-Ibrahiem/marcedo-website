import "./Checkout.css";
import Checkout_form from "./components/CheckoutForm";
import Checkout_header from "./components/CheckoutHeader";
import Payment_type from "./components/PaymentType";
import Pay_now_btn from "./components/PayNowBtn";
import UserItemsView from "./components/UserItemsView";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useCheckoutContext } from "@/context/CheckoutContext";
import { useCartContext } from "@/features/cart/context/CartMenuContext";

const Checkout_page = () => {
  const { payment_form, onSubmit } = useCheckoutContext();
  const { handleSubmit } = payment_form;
  const navigate = useNavigate();
  const { cartItemsData } = useCartContext();

  useEffect(() => {
    if (!Object.keys(cartItemsData).length) {
      navigate("/");
    }
  }, [navigate, cartItemsData]);

  if (Object.keys(cartItemsData).length) {
    return (
      <>
        <div className="checkout_area">
          <Checkout_header />
          <div className={`checkout_content`}>
            <main className="payment_part">
              <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="content"
              >
                <Checkout_form />
                <Payment_type />
                <Pay_now_btn />
              </form>
            </main>
            <section className="products_view">
              <UserItemsView />
            </section>
          </div>
          {/* <DevTool control={control} /> */}
        </div>
      </>
    );
  }

  return null;
};

export default Checkout_page;
