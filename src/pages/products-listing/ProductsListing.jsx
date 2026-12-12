import { useLayoutEffect } from "react";
import Our_banner from "@/components/ui/OurBanner";
import { Link } from "react-router-dom";
import LoadingScreen from "@/components/ui/loading/LoadingScreen";
import ListingSideBar from "@/features/products-listing/components/ListingSideBar";
import ListingContent from "@/features/products-listing/components/ListingContent";
import { FaBoxOpen } from "react-icons/fa6";
import { useProductsListingContext } from "@/features/products-listing/context/ProductsListingContext";

const ProductsListing = () => {
  const { isLoading, isError, productsListingInfo } =
    useProductsListingContext();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen />}
      {!isLoading && !isError && productsListingInfo && (
        <div>
          <Our_banner
            page_data={{ title: productsListingInfo.slug.split("-").join(" ") }}
          />
          <div className="categories-container container mt-10 flex gap-12.5">
            <ListingSideBar />
            <ListingContent />
          </div>
        </div>
      )}

      {!isLoading && isError && (
        <div className="w-full py-20 px-5 flex-center-col gap-8">
          <div className="flex-center-col ">
            <FaBoxOpen className="text-orange text-8xl!" />
            <h2 className=" text-4xl font-semibold">Oops...!</h2>
          </div>
          <p className="text-lg text-gray">Something Went Wrong</p>
          <Link
            className="px-5 py-2.5 rounded-sm text-white! bg-orange border-2 border-orange hover:bg-transparent hover:text-orange! font-semibold"
            to={"/home"}
          >
            Go Back Home
          </Link>
        </div>
      )}
    </>
  );
};

export default ProductsListing;
