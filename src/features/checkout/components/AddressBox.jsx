import Country_box from "./CountryBox";
import FullName from "./FullName";
import SuggestionsPart from "./SuggestionsPart";
import Location_details from "./LocationDetails";
import Save_to_next from "./SaveToNext";

const AddressBox = () => {
  return (
    <>
      <Country_box />
      <div className="mt-2.5 mb-7.5 flex flex-col gap-2.5">
        {/* --- Full Name Section --- */}
        <FullName />

        {/* --- Address Input with Suggestion Dropdown --- */}
        <SuggestionsPart />

        {/* --- Location Details (City, State, Zip) --- */}
        <Location_details />

        {/* --- Save Information Checkbox --- */}
        <Save_to_next />
      </div>
    </>
  );
};

export default AddressBox;
