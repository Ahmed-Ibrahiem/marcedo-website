import React, { useEffect, useState } from "react";
import ProductsGridOfCategories from "./ProductsGridOfCategories";
import { sortProducts } from "../services/CategoriesPageServices";
import { useCategoriesContext } from "../context/CategoriesContext";
import CategoriesHead from "@/features/categories/components/CategoriesHead";
import PaginationBtns from "@/components/ui/PaginationBtns";

const CategoriesContent = () => {
  const { filteredProducts, setActiveFilters, categoriesPageInfo } =
    useCategoriesContext();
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
      <CategoriesHead
        gridMode={gridMode}
        setGridMode={setGridMode}
        selectedSort={selectedSort}
        setSelectedSort={setSelectedSort}
      />
      <ProductsGridOfCategories
        categoriesPageInfo={categoriesPageInfo}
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

export default React.memo(CategoriesContent);
