import React, { useEffect, useState } from "react";
import ProductsGridOfCategories from "./ProductsGridOfCategories";
import { sortProducts } from "../services/CategoriesPageServices";
import { useProductsListingContext } from "../context/ProductsListingContext";
import ListingHead from "@/features/products-listing/components/ListingHead";
import PaginationBtns from "@/components/ui/PaginationBtns";

const ListingContent = () => {
  const { filteredProducts, setActiveFilters, productsListingInfo } =
    useProductsListingContext();
  const [gridMode, setGridMode] = useState(2);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [sortedProducts, setSortedProducts] = useState([]);
  const [selectedSort, setSelectedSort] = useState("best selling");

  useEffect(() => {
    if (!filteredProducts) return;
    const products = sortProducts(filteredProducts, selectedSort);
    setSortedProducts(products);
  }, [filteredProducts, selectedSort]);

  return (
    <div className="grow">
      <ListingHead
        gridMode={gridMode}
        setGridMode={setGridMode}
        selectedSort={selectedSort}
        setSelectedSort={setSelectedSort}
      />
      <ProductsGridOfCategories
        productsListingInfo={productsListingInfo}
        setActiveFilters={setActiveFilters}
        products={displayProducts}
        gridMode={gridMode}
        setGridMode={setGridMode}
      />

      <PaginationBtns
        sortedProducts={sortedProducts}
        setDisplayProducts={setDisplayProducts}
      />
    </div>
  );
};

export default React.memo(ListingContent);
