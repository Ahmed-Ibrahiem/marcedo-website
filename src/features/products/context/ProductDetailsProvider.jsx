import { useCallback, useEffect, useMemo, useState } from "react";
import { getProductVariants } from "../services/ProductDetailsServices";
import { toast } from "react-toastify";
import Success_Toast from "../../../components/ui/SuccessToast";
import useProductVariants from "../hooks/useProductVariants";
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

  const addProductToCart = useCallback(() => {
    const variants = getSelectedVariants();
    if (!productData) return;

    const stock = variants ? variants.stock : productData.stock;

    if (stock < selectedCount) {
      toast(<p>The currently available quantity {stock}</p>);
      return;
    }

    const data = { ...productData, variants };

    addItem(data, selectedCount);

    toast(<Success_Toast message={"The Products Has Been Added"} />);

    setSelectedCount(1);
  }, [getSelectedVariants, productData, selectedCount, addItem]);

  const value = useMemo(
    () => ({
      selectedOptions,
      setSelectedOptions,
      productVariants,
      addProductToCart,
      selectedCount,
      setSelectedCount,
      validOptions,
      updateValidOptions,
    }),
    [
      selectedOptions,
      setSelectedOptions,
      productVariants,
      addProductToCart,
      selectedCount,
      setSelectedCount,
      validOptions,
      updateValidOptions,
    ],
  );

  return (
    <ProductDetailsContext.Provider value={value}>
      {children}
    </ProductDetailsContext.Provider>
  );
};

export default ProductDetailsProvider;
