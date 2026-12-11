import { useCheckoutContext } from "@/features/checkout/context/CheckoutContext";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";

const LocationDetails = () => {
  // Get the payment form instance from checkout Context
  const { payment_form } = useCheckoutContext();

  // Destructure register and errors from the form
  const {
    register,
    formState: { errors },
  } = payment_form;

  return (
    // .more_info → full width responsive grid (auto-fill, min 150px per column)
    <div className="grid w-full grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2.5">
      {/* City input field */}
      <div className="w-auto">
        <input
          className="box w-full max-w-full"
          type="text"
          placeholder="City"
          {...register("address_info.city")}
        />
        {/* Show error message if city field is invalid */}
        {errors.address_info?.city && (
          <Form_errors_message message={errors.address_info?.city.message} />
        )}
      </div>

      {/* State input field */}
      <div className="w-auto">
        <input
          className="box w-full max-w-full"
          type="text"
          placeholder="State"
          {...register("address_info.state")}
        />
        {/* Show error message if state field is invalid */}
        {errors.address_info?.state && (
          <Form_errors_message message={errors.address_info?.state.message} />
        )}
      </div>

      {/* Zip Code input field — registered as a number value */}
      <div className="w-auto">
        <input
          className="box w-full max-w-full"
          type="number"
          placeholder="Zip code"
          {...register("address_info.zip_code", { valueAsNumber: true })} // Parse input as number instead of string
        />
        {/* Show error message if zip code field is invalid */}
        {errors.address_info?.zip_code && (
          <Form_errors_message
            message={errors.address_info?.zip_code.message}
          />
        )}
      </div>
    </div>
  );
};

export default LocationDetails;
