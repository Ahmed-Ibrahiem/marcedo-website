import { useRef, useState } from "react";
import "./Header.css";
import ResNavMenu from "../responsive-navbar-menu/ResNavMenu";
import CartAndFavoriteBtns from "../../ui/cart-and-favorite-btns/CartAndFavoriteBtns";
import Logo from "../../ui/logo/Logo";
import Auth_menu_btn from "../../../features/auth/components/AuthMenuBtn";
import NavbarMenu from "../navbar-menu/NavbarMenu";
import CategoriesMenu from "../header-menus/CategoriesMenu";
import { motion } from "framer-motion";
import { FaLocationDot, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { FaBars } from "react-icons/fa";

const Header = ({ setIsSearchOverlayOpen, isSticky }) => {
  // Controls whether the responsive (mobile) nav menu is open
  const [isResNavActive, setIsResNavActive] = useState(false);
  const search_content = useRef("");

  return (
    <>
      <header className={isSticky ? "stickyHeader" : ""}>
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, ease: "easeOut" }}
          className="header_bottom"
        >
          <div className="container">
            {/* Site logo */}
            <Logo />

            {/* Desktop navigation menu */}
            <NavbarMenu />

            {/* Search bar with category filter */}
            <div className="search_part">
              <CategoriesMenu />
              {/* Clicking the input opens the search overlay instead of typing directly */}
              <input
                onClick={() => setIsSearchOverlayOpen((prev) => !prev)}
                type="text"
                placeholder="Search Anything"
                value={search_content.current}
                readOnly
              />
              <button
                className="search_btn flex-center"
                onClick={() => setIsSearchOverlayOpen((prev) => !prev)}
              >
                <FaMagnifyingGlass />
              </button>
            </div>

            {/* Right side — delivery location, auth button, cart and wishlist */}
            <div className="right_part">
              <div className="deliver">
                <FaLocationDot />
                <p>
                  Deliver to <span>Egypt</span>
                </p>
              </div>
              <Auth_menu_btn />
              <CartAndFavoriteBtns />
            </div>

            {/* Hamburger button — toggles the responsive nav menu on mobile */}
            <button
              onClick={() => setIsResNavActive((prev) => !prev)}
              className="text-lg sm:text-xl text-black border border-border absolute sm:relative top-1 sm:top-0 right-12.5 sm:right-0 
               rounded-sm w-8 h-8 flex-center  hover:bg-orange hover:border-orange hover:text-white lg:hidden!"
            >
              {isResNavActive ? <FaXmark /> : <FaBars />}
            </button>

            {/* Responsive nav menu for mobile screens */}
            <ResNavMenu isresNavMenuActive={isResNavActive} />
          </div>
        </motion.div>
      </header>
    </>
  );
};

export default Header;
