import { useEffect, useState } from "react";
import { getProductVariants } from "../features/products/services/ProductDetailsServices";
import { toast } from "react-toastify";
import Success_Toast from "../components/ui/confirm-message/SuccessToast";
import useProductVariants from "../features/products/hooks/useProductVariants";
import { ProductDetailsContext } from "@/features/products/context/ProductDetailsContext";
import { useCartContext } from "@/features/cart/context/CartMenuContext";

const ProductDetailsProvider = ({ productData, children }) => {
  const [selectedCount, setSelectedCount] = useState(1);
  const { addItem } = useCartContext();
  const [productVariants, setProductVariants] = useState(null);
  const {
    selectedOptions,
    setSelectedOptions,
    getDefaultOptions,
    validOptions,
    updateValidOptions,
    getSelectedVariants,
  } = useProductVariants({ proVariants: productVariants });

  useEffect(() => {
    if (!productData) return;

    const getVariants = async () => {
      const variants = await getProductVariants(productData.id);
      if (!variants) return;
      setProductVariants(variants);
    };

    getVariants();
  }, [productData]);

  useEffect(() => {
    if (!productVariants) return;
    getDefaultOptions();
  }, [productVariants, getDefaultOptions]);

  const addProductToCart = () => {
    const variants = getSelectedVariants();
    if (!productData) return;

    const data = { ...productData, variants };

    addItem(data, selectedCount);

    toast.success(<Success_Toast message={"The Products Has Been Added"} />);

    setSelectedCount(1);
  };

  const value = {
    selectedOptions,
    setSelectedOptions,
    productVariants,
    addProductToCart,
    selectedCount,
    setSelectedCount,
    validOptions,
    updateValidOptions,
  };

  return (
    <ProductDetailsContext.Provider value={value}>
      {children}
    </ProductDetailsContext.Provider>
  );
};

export default ProductDetailsProvider;
