import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

const Scroll_button = () => {
  const [is_scroll_btn_show, set_scroll_btn_show] = useState(false);

  function scroll_to_top() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    // Show the button only after scrolling past 500px
    const toggle_scroll_btn = () => {
      set_scroll_btn_show(window.scrollY > 500);
    };

    window.addEventListener("scroll", toggle_scroll_btn);

    return () => {
      window.removeEventListener("scroll", toggle_scroll_btn);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={scroll_to_top}
      className={`duration-300 fixed z-100 bottom-5 right-5 md:bottom-12.5 md:right-12.5 flex-center w-10 h-10 md:w-12.5 md:h-12.5 rounded-full text-[22px] text-(--orange-color) bg-(--orange-lite-color) border-2 border-transparent cursor-pointer hover:bg-(--white-color) hover:border-(--orange-color) ${
        is_scroll_btn_show ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      <FaArrowUp />
    </button>
  );
};

export default Scroll_button;
