import React, { useRef, useState } from "react";
import useOutsideClick from "../../../hooks/useOutsideClick";
import { Link } from "react-router-dom";
import { FaAngleDown } from "react-icons/fa6";
import { categories_options } from "../../../data/data";

const CategoriesMenu = () => {
  const [current_category, setCurrent_category] = useState("All Categories");
  const [categories_menu, setCategories_menu] = useState(false);

  const menu_ref = useRef(null);
  useOutsideClick(menu_ref, () => setCategories_menu(false));

  return (
    <div
      ref={menu_ref}
      className={`categories ${categories_menu ? "show_category_menu" : ""}`}
      onClick={() => {
        setCategories_menu((prev) => (prev ? false : true));
      }}
    >
      <div className="current_option">
        <span>{current_category}</span>
      </div>
      <FaAngleDown />
      <div className={`category_options`}>
        {categories_options.map((option, index) => {
          return (
            <Link
              to={option.page}
              key={index}
              className="option"
              onClick={() => {
                setCurrent_category(option.title);
              }}
            >
              <p>{option.title}</p>
              {option.img && (
                <img src={option.img} alt={option.title} loading="lazy" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(CategoriesMenu);
