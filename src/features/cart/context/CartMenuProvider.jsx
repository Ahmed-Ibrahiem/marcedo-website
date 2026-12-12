import { useCallback, useEffect, useMemo, useState } from "react";
import { CartContext } from "@/features/cart/context/CartMenuContext";
import { UpdateCartItemsStorage } from "@/services/UpdateLocalStorage";
import { readStorage } from "@/utils/readStorage";

const CartMenuProvider = ({ children }) => {
  // Lazy initializer: reads from localStorage once, and falls back to {} safely
  const [cartItemsData, setCartItemsData] = useState(() =>
    readStorage("CartItemsStorage", {}),
  );

  // Adjust the cart button progress
  const [isOpenCart, setIsOpenCart] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(1);

  useEffect(() => {
    const getRate = async () => {
      try {
        const res = await fetch(
          "https://api.exchangerate-api.com/v4/latest/USD",
        );
        const data = await res.json();
        setExchangeRate(data.rates.EGP);
      } catch {
        setExchangeRate(49.5); // fallback rate
      }
    };
    getRate();
  }, []);

  const SubtotalItemsPrice = useMemo(() => {
    let totalPrice = 0;
    Object.values(cartItemsData).forEach((item) => {
      const price = item.variants ? item.variants.price : item.current_price;
      const currency = item.variants ? item.variants.currency : item.currency;
      const priceInEGP = currency === "USD" ? price * exchangeRate : price;
      totalPrice += item.quantity * priceInEGP;
    });

    return totalPrice.toFixed(2);
  }, [cartItemsData, exchangeRate]);

  // Add an item (or increase its quantity) in the cart
  const addItem = useCallback((data, count = 1) => {
    const itemId = data.variants ? data.variants.id : data.id;

    setCartItemsData((prev) => ({
      ...prev,
      [itemId]: {
        ...data,
        quantity: prev[itemId] ? prev[itemId].quantity + count : count,
      },
    }));

    setIsOpenCart(true);
  }, []);

  // Decrease the quantity of a variant item (never below 1)
  const decrementItemCount = useCallback((data) => {
    const itemId = data.variants ? data.variants.id : data.id;

    setCartItemsData((prev) => {
      // Guard against a missing item or a quantity that is already 1
      if (!prev[itemId] || prev[itemId].quantity <= 1) return prev;

      return {
        ...prev,
        [itemId]: {
          ...data,
          quantity: prev[itemId].quantity - 1,
        },
      };
    });
  }, []);

  // Remove a product from the cart
  const removeItem = useCallback((data) => {
    const dataId = data.variants ? data.variants.id : data.id;

    setCartItemsData((prev) => {
      const nextCart = { ...prev };
      delete nextCart[dataId];
      return nextCart;
    });
  }, []);

  // Clear all items from the cart.
  // Returns the same state if it is already empty, so React skips the re-render
  const clearCartItems = useCallback(() => {
    setCartItemsData((prev) => (Object.keys(prev).length === 0 ? prev : {}));
  }, []);

  // Update local storage when cart items have changed
  useEffect(() => {
    UpdateCartItemsStorage(cartItemsData);
  }, [cartItemsData]);

  const value = useMemo(
    () => ({
      isOpenCart,
      setIsOpenCart,
      cartItemsData,
      removeItem,
      SubtotalItemsPrice,
      setCartItemsData,
      clearCartItems,
      addItem,
      decrementItemCount,
    }),
    [
      isOpenCart,
      cartItemsData,
      removeItem,
      SubtotalItemsPrice,
      clearCartItems,
      addItem,
      decrementItemCount,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartMenuProvider;
