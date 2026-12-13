import { useEffect, useMemo, useState } from "react";
import Form_errors_message from "../../../components/ui/FormErrorsMessage";
import { FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { useCheckoutContext } from "../context/CheckoutContext";
import { suggestionsAddresses } from "@/data/data";

const SuggestionsPart = () => {
  // --- State Management ---
  const [is_user_closed_menu, set_is_user_closed_menu] = useState(false); // Flag to manually hide the suggestion dropdown
  const { payment_form } = useCheckoutContext();
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = payment_form;

  const address_input = watch("address_info.address") || "";

  // Get The suggestion that will display depend on address input
  const suggestions_display = useMemo(() => {
    if (address_input.trim() == "") return [];
    const all_suggestions = [
      ...suggestionsAddresses.map((word) => word.toLowerCase()),
    ];
    const suggestion_filter = all_suggestions.filter((word) =>
      word.includes(address_input.toLowerCase()),
    );

    return suggestion_filter;
  }, [address_input]);

  // Derived state to determine if the suggestion dropdown should be visible
  let suggest_open =
    !is_user_closed_menu &&
    address_input.trim() !== "" &&
    suggestions_display.length !== 0;

  useEffect(() => {
    set_is_user_closed_menu(false);
  }, [address_input]);

  return (
    <>
      <div className="[&>div]:relative [&>div]:flex [&>div]:w-full [&>div]:items-center [&>div]:justify-between [&>div_input]:grow [&>div_input]:border-none [&>div_input]:text-sm [&>div_input]:leading-5 [&>div_input]:outline-none">
        <div className="box">
          <input
            type="text"
            placeholder="Address"
            {...register("address_info.address")}
          />
          <FaMagnifyingGlass />

          {/* Suggestion Menu */}
          <div
            className={`absolute top-full left-0 z-10 w-full rounded-[5px] border border-border bg-white p-2.5 [&_button]:border-none [&_button]:text-base [&_button]:leading-6 [&_button]:outline-none ${
              suggest_open
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-7.5 opacity-0"
            }`}
          >
            <div className="flex items-center justify-between gap-2.5 [&_p]:text-sm [&_p]:leading-5">
              <p>Suggestions</p>
              <button
                type="button"
                onClick={() => set_is_user_closed_menu(true)}
              >
                <FaXmark />
              </button>
            </div>
            <div className="mt-5 flex max-h-25 flex-col overflow-auto capitalize [&>span]:w-full [&>span]:cursor-pointer [&>span]:p-1.25 [&>span]:text-sm [&>span]:leading-5 [&>span:hover]:bg-gray-light">
              {suggestions_display.map((word, index) => {
                return (
                  <span
                    onClick={() => {
                      setValue("address_info.address", word);
                      set_is_user_closed_menu(true); // Close menu after selection
                    }}
                    key={index}
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
        {errors.address_info?.address && (
          <Form_errors_message message={errors.address_info?.address.message} />
        )}
      </div>
    </>
  );
};

export default SuggestionsPart;
