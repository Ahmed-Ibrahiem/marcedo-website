import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getProductsListingInfo,
  getFilterProducts,
} from "../services/CategoriesPageServices";
import { ProductsListingContext } from "@/features/products-listing/context/ProductsListingContext";

const ProductsListingProvider = ({ children }) => {
  const { categorySlug } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [productsListingInfo, setProductsListingInfo] = useState(null);
  const [activeFilters, setActiveFilters] = useState({});
  const [filteredProducts, setFilteredProducts] = useState([]);

  const handleFilterChange = useCallback((key, value) => {
    setActiveFilters((prev) => {
      if (prev.variants) {
        const currentValue = prev.variants[key] || [];

        if (currentValue.includes(value)) {
          const updated = currentValue.filter((item) => item !== value);
          const copy = {
            ...prev,
            variants: { ...prev.variants, [key]: updated },
          };
          if (updated.length === 0) delete copy.variants[key];
          return copy;
        } else {
          return {
            ...prev,
            variants: { ...prev.variants, [key]: [...currentValue, value] },
          };
        }
      } else {
        return {
          ...prev,
          variants: { [key]: [value] },
        };
      }
    });
  }, []);

  useEffect(() => {
    const getProducts = async () => {
      setIsLoading(true);
      try {
        const productsInfo = await getProductsListingInfo(categorySlug);

        if (productsInfo)
          setProductsListingInfo({ ...productsInfo, slug: categorySlug });
      } catch (error) {
        console.error("Get category error:", error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };
    getProducts();
  }, [categorySlug]);

  useEffect(() => {
    if (!productsListingInfo) return;
    setActiveFilters((prev) => ({
      ...prev,
      price: {
        min: productsListingInfo.price.min,
        max: productsListingInfo.price.max,
      },
    }));
  }, [productsListingInfo]);

  useEffect(() => {
    if (!productsListingInfo) return;

    const getProducts = async () => {
      const products = await getFilterProducts(
        activeFilters,
        productsListingInfo.variants,
        productsListingInfo.products,
      );

      if (products) setFilteredProducts(products);
    };

    getProducts();
  }, [activeFilters, productsListingInfo]);

  const value = useMemo(
    () => ({
      isLoading,
      setIsLoading,
      isError,
      setIsError,
      isSidebarOpen,
      setIsSidebarOpen,
      productsListingInfo,
      setProductsListingInfo,
      activeFilters,
      setActiveFilters,
      handleFilterChange,
      filteredProducts,
      setFilteredProducts,
    }),
    [
      isLoading,
      isError,
      isSidebarOpen,
      productsListingInfo,
      activeFilters,
      handleFilterChange,
      filteredProducts,
    ],
  );

  return (
    <ProductsListingContext.Provider value={value}>
      {children}
    </ProductsListingContext.Provider>
  );
};

export default ProductsListingProvider;