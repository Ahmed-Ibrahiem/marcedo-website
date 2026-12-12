import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../../../lib/FirestoreConfig";
import { getAllCategories } from "@/features/products-listing/services/CategoriesServices";
import * as XLSX from "xlsx";

export const getProductsStats = async () => {
  const docRef = collection(db, "products");

  const snapshot = await getDocs(docRef);

  if (snapshot.empty) return null;

  const products = [...snapshot.docs.map((doc) => doc.data())];
  const in_stock = products.filter((pro) => pro.stock_status === "in_stock");
  const outStock = products.filter(
    (pro) => pro.stock_status === "out_of_stock",
  );
  const inDiscount = products.filter((pro) => pro.has_discount);
  const prodcutsRatings = products
    .map((pro) => pro.rating_average)
    .reduce((prev, cur) => prev + (cur || 0), 0);

  const avgRatings = (prodcutsRatings / products.length).toFixed(1);

  if (products.length > 0) {
    return [
      {
        title: "Total Products",
        value: products.length,
        change: 8.2,
        id: "total-products",
      },
      {
        title: "In Stock",
        value: in_stock.length,
        change: 6.5,
        id: "in-stock",
      },
      {
        title: "In Discount",
        value: inDiscount.length,
        change: 12.4,
        id: "in-discount",
      },
      {
        title: "Out Stock",
        value: outStock.length,
        change: 2.1,
        id: "out-of-stock",
      },
      {
        title: "Avg. Ratings",
        value: avgRatings,
        change: 0.3,
        id: "ratings",
      },
    ];
  }
};

export const getAllBrands = async () => {
  const collRef = collection(db, "brands");

  const snapshot = await getDocs(collRef);

  if (snapshot.empty) return null;

  return [...snapshot.docs.map((doc) => doc.data())];
};

export const getAllBrandsMap = async () => {
  const collRef = collection(db, "brands");

  const snapshot = await getDocs(collRef);

  if (snapshot.empty) return null;

  const brandsMap = {};

  snapshot.docs.forEach((doc) => {
    brandsMap[doc.id] = doc.data();
  });

  return brandsMap;
};

export const getLimitedProducts = async (limitNumber) => {
  const collRef = query(collection(db, "products"), limit(limitNumber));

  const snapshot = await getDocs(collRef);

  if (snapshot.empty) return null;

  return snapshot.docs.map((doc) => doc.data());
};

export const getProductsWithPaginations = async (filterOptions) => {
  const constraints = [];

  // Filter Products
  if (filterOptions.categories.id !== "all-categories") {
    constraints.push(
      where("category_ids", "array-contains", filterOptions.categories.id),
    );
  }
  if (filterOptions.brands.id !== "all-brands") {
    constraints.push(where("brand_id", "==", filterOptions.brands.id));
  }
  if (filterOptions.status.id !== "all-status") {
    constraints.push(where("is_active", "==", filterOptions.status.id));
  }
  if (filterOptions.stocks.id !== "all-stocks") {
    constraints.push(where("stock_status", "==", filterOptions.stocks.id));
  }
  // Sort Products
  if (filterOptions.sort.id === "newest")
    constraints.push(orderBy("created_at", "desc"));
  else if (filterOptions.sort.id === "best-seller")
    constraints.push(orderBy("sold_count", "asc"));
  else if (filterOptions.sort.id === "a-to-z")
    constraints.push(orderBy("name", "asc"));
  else if (filterOptions.sort.id === "z-to-a")
    constraints.push(orderBy("name", "desc"));

  // Get Produts Count
  // const countQuery = query(collection(db, "products"), ...constraints);
  // const countSnapshot = await getCountFromServer(countQuery);
  // const totalProducts = countSnapshot.data().count;

  // Get Products
  const productsQuery = query(collection(db, "products"), ...constraints);
  const productsSnapshot = await getDocs(productsQuery);

  if (productsSnapshot.empty) return [];

  return [...productsSnapshot.docs.map((doc) => doc.data())];
};

export const exportAllProductsToExcel = async (productsData) => {
  if (!productsData) return;

  const allBrands = await getAllBrands();
  const allCategories = await getAllCategories();

  if (!allBrands || !allCategories) return;

  const brandsMap = Object.fromEntries(
    allBrands.map((brands) => [brands.id, brands.name]),
  );

  const categoriesMap = Object.fromEntries(
    allCategories.map((categ) => [categ.id, categ.name]),
  );

  const excelData = productsData.map((product) => {
    return {
      SKU: product.sku,

      Name: product.name,

      Brand: brandsMap[product.brand_id],

      Categories: product.category_ids
        .map((id) => categoriesMap[id])
        .filter(Boolean)
        .join(", "),

      "Current Price": `${product.current_price} ${product.currency}`,

      "Old Price": `${product.original_price} ${product.currency}`,

      Discount: `${product.discount_percentage}%`,

      "Sold Count": product.sold_count,

      Stock: product.stock_status === "in_stock" ? "In Stock" : "Out Of Stock",

      Status: product.is_active ? "Published" : "Draft",
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Products");

  XLSX.writeFile(workbook, "products.xlsx");
};
