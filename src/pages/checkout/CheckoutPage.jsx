import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import { useCartContext } from "@/features/cart/context/CartMenuContext";
import UserItemsView from "@/features/checkout/components/UserItemsView";
import CheckoutHeader from "@/features/checkout/components/CheckoutHeader";
import CheckoutForm from "@/features/checkout/components/CheckoutForm";
import PaymentType from "@/features/checkout/components/PaymentType";
import PayNowBtn from "@/features/checkout/components/PayNowBtn";

// ---------------------------------------------------------------------------
// Styles for elements that live inside child components (header, form, etc.).
// The old Checkout.css targeted them by global class name, so here they're
// applied from the page root using Tailwind's arbitrary descendant variants.
// ---------------------------------------------------------------------------

// .logo
const logo_styles = ["[&_.logo>div]:w-[35px]", "[&_.logo_h2]:text-[20px]"];

// .container
const container_styles = ["[&_.container]:max-w-[1026px]"];

// .box (text inputs)
const box_styles = [
  "[&_.box]:px-5",
  "[&_.box]:py-[15px]",
  "[&_.box]:border",
  "[&_.box]:border-[color:var(--border-color)]",
  "[&_.box]:rounded-[10px]",
  "[&_.box]:text-sm",
  "[&_.box]:outline-none",
];

// input[type="radio"] and its :checked state
const radio_styles = [
  "[&_input[type=radio]]:appearance-none",
  "[&_input[type=radio]]:relative",
  "[&_input[type=radio]]:w-5",
  "[&_input[type=radio]]:h-5",
  "[&_input[type=radio]]:border-2",
  "[&_input[type=radio]]:border-[color:var(--gray-light-color)]",
  "[&_input[type=radio]]:rounded-full",
  "[&_input[type=radio]:checked]:border-[6px]",
  "[&_input[type=radio]:checked]:border-[color:var(--orange-color)]",
];

// .title (section heading with a link on the right)
const title_styles = [
  "[&_.title]:flex",
  "[&_.title]:items-end",
  "[&_.title]:justify-between",
  "[&_.title_h2]:text-[20px]",
  "[&_.title_h2]:font-medium",
  "[&_.title_a]:text-sm",
  "[&_.title_a]:text-[color:var(--orange-color)]",
  "[&_.title_a]:underline",
  "[&_.title_a]:decoration-[color:var(--orange-color)]",
];

// .pay_now button
const pay_now_styles = [
  "[&_.pay_now]:w-full",
  "[&_.pay_now]:p-[15px]",
  "[&_.pay_now]:bg-[color:var(--blue-color)]",
  "[&_.pay_now]:text-[18px]",
  "[&_.pay_now]:text-[color:var(--white-color)]",
  "[&_.pay_now]:rounded-[10px]",
  "[&_.pay_now]:border-none",
  "[&_.pay_now]:outline-none",
];

// .checkout_area (page root)
const checkout_area = [
  "m-auto h-screen flex flex-col",
  ...logo_styles,
  ...container_styles,
  ...box_styles,
  ...radio_styles,
  ...title_styles,
  ...pay_now_styles,
].join(" ");

// Shared by .payment_part and .products_view
const column_base =
  "w-1/2 grow h-full min-w-[300px] p-10 flex flex-col " +
  "max-[1084px]:p-5 " +
  "max-[1025px]:w-full max-[1025px]:h-fit " +
  "max-[768px]:w-full max-[768px]:h-fit max-[768px]:pb-[50px]";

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
        <div className={checkout_area}>
          <CheckoutHeader />
          <div className="flex flex-wrap grow">
            {/* .payment_part */}
            <main className={column_base}>
              {/* .payment_part .content */}
              <form
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                className="w-118.75 self-end flex flex-col max-[1084px]:w-full"
              >
                <CheckoutForm />
                <PaymentType />
                <PayNowBtn />
              </form>
            </main>

            {/* .products_view */}
            <section
              className={`${column_base} gap-5 bg-gray-light border-l border-border`}
            >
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
