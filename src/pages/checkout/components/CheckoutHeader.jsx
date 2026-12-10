import { useCartContext } from "@/features/cart/context/CartMenuContext";
import Logo from "../../../components/ui/logo/Logo";
import { FaBagShopping } from "react-icons/fa6";

const CheckoutHeader = () => {
  const { setIsOpenCart } = useCartContext();
  return (
    <header className="relative w-full border-b border-[#ccc] py-5 [&>div]:flex [&>div]:items-center [&>div]:justify-between">
      <div className="container">
        <Logo />
        <button
          onClick={() => setIsOpenCart((prev) => !prev)}
          className="border-none bg-transparent text-2xl leading-none text-orange outline-none"
        >
          <FaBagShopping />
        </button>
      </div>
    </header>
  );
};

export default CheckoutHeader;
