import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";
import { useAuthContext } from "@/features/auth/context/AuthContext";

const ContactBox = () => {
  // Get the payment form instance from checkout Context
  const { payment_form } = useCheckoutContext();
  const { user, set_auth_open } = useAuthContext();

  // Destructure register (for connecting inputs to the form) and errors from form state
  const {
    register,
    formState: { errors },
  } = payment_form;

  return (
    <>
      <div className="mb-5 flex w-full flex-col gap-3.75 [&>input]:outline-none">
        {/* Section header with a "Sign in" link for existing users */}
        <div className="title">
          <h2>Email Contact</h2>
          {!user && (
            <button
              type="button"
              onClick={() => set_auth_open(true)}
              className="text-sm text-orange underline"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Contact input — accepts email or phone number
            Highlights with orange border if validation fails */}
        {user ? (
          <div className="rounded-sm border border-border p-2.5 text-sm leading-5 text-gray">
            {user.email}
          </div>
        ) : (
          <input
            type="text"
            className="box"
            style={
              errors.contact_way ? { borderColor: "var(--orange-color)" } : {}
            }
            placeholder="Enter Your Email"
            {...register("email")}
          />
        )}

        {/* Show validation error message if contact field is invalid */}
        {errors.email && <Form_errors_message message={errors.email.message} />}

        {/* Optional checkbox to subscribe to email offers */}
        <div className="flex items-center gap-2.5 [&_label]:cursor-pointer [&_label]:text-sm [&_label]:leading-5 [&_label]:font-light">
          <input
            type="checkbox"
            className="checkbox"
            id="email_offers"
            {...register("email_me")}
          />
          <label htmlFor="email_offers">Email me with new offers</label>
        </div>
      </div>
    </>
  );
};

export default ContactBox;
