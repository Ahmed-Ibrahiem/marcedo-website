import FeaturesSection from "../../features/products/components/FeaturesSection";
import ReviewsSection from "../../features/reviews/components/ReviewsSection";
import ProductDetails from "../../features/products/components/ProductDetails";
import ProductInfo from "../../features/products/components/ProductInfo";
import ProductMedia from "../../features/products/components/ProductMedia";
import { useEffect, useLayoutEffect, useState } from "react";
import CreateReviewForm from "../../features/reviews/components/CreateReviewForm";
import RecommendedProducts from "../../features/products/components/RecommendedProducts";
import { getProductBySlug } from "../../features/products/services/ProductsServices.js";
import { Link, useParams } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa6";
import ProductDetailsProvider from "../../features/products/context/ProductDetailsProvider.jsx";
import ReviewsProvider from "@/features/reviews/context/ReviewsProvider";
import ReviewsUIProvider from "@/features/reviews/context/ReviewsUIProvider";

const ProductDetailsPage = () => {
  const [productData, setProductData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isWrong, setIsWrong] = useState(false);
  const { productSlug } = useParams();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0 });
  }, [productSlug]);

  useEffect(() => {
    const get_product = async () => {
      try {
        setIsLoading(true);
        const data = await getProductBySlug(productSlug);
        if (data) {
          setProductData(data);
        } else {
          throw new Error("");
        }
      } catch (error) {
        console.log(error);
        setIsWrong(true);
      } finally {
        setIsLoading(false);
      }
    };

    get_product();
  }, [productSlug]);

  return (
    <>
      {isWrong && <div>Something went wrong</div>}
      {isLoading && <div>Loading...</div>}
      {productData && (
        <div>
          <div className="container ">
            {/* Path */}
            <div className="access-path flex-start my-10 text-sm! gap-2 font-semibold">
              <Link to={"/"} className="master-page">
                Home
              </Link>
              <FaAngleRight />
              <span className="current-page text-orange">
                {productData.name}
              </span>
            </div>

            <div className="product-info w-full grid grid-cols-1 lg:grid-cols-2 px-5 sm:px-0 relative ">
              {/* Product Images Gallary */}
              <ProductMedia productData={productData} />
              {/* Product Basics info */}
              <ProductDetailsProvider productData={productData}>
                <ProductInfo productData={productData} />
              </ProductDetailsProvider>
            </div>

            {/* Product Detials */}
            <ProductDetails productData={productData} />
          </div>

          {/* Start Features Section */}
          <FeaturesSection />

          {/* Start Reviews Section */}
          {productData && (
            <ReviewsProvider productData={productData}>
              <ReviewsUIProvider>
                <ReviewsSection />
                {/* Start CreateReviewForm Popup */}
                <CreateReviewForm />
              </ReviewsUIProvider>
            </ReviewsProvider>
          )}

          {/* Recommended Products Section  */}
          <RecommendedProducts productData={productData} />
        </div>
      )}
    </>
  );
};

export default ProductDetailsPage;
