import { useEffect, useLayoutEffect, useState } from "react";
import BestSeller from "../../Components/home/best-seller/BestSeller";
import Brands from "../../Components/home/brands/Brands";
import { Collection } from "../../Components/home/collection/Collection";
import Deals from "../../Components/home/Deals/Deals";
import FeaturedProducts from "../../Components/home/featured-products/FeaturedProducts";
import HeroSection from "../../Components/home/hero-section/HeroSection";
import PopularCategories from "../../Components/home/popular-categories/PopularCategories";
import PreOrder from "../../Components/home/pre-order/PreOrder";
import Testimonials from "../../Components/home/Testimonials/Testimonials";
import { getBestSellerProducts } from "../../services/ProductsServices";
import ErrorPage from "../../Components/ui/ErrorPage";

const Home = () => {
  const [bestSellerProducts, setBestSellerProducts] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        const data = await getBestSellerProducts();
        if (!ignore && data) {
          setBestSellerProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          console.error(error);
          setIsError(true);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);
  if (isError) {
    return <ErrorPage />;
  }

  return (
    <div className="Home_page">
      <HeroSection />
      <PopularCategories />
      <Deals />
      <PreOrder />
      <BestSeller
        bestSellerProducts={bestSellerProducts}
        isLoading={isLoading}
      />
      <Brands />
      <Collection />
      <FeaturedProducts
        bestSellerProducts={bestSellerProducts}
        isLoading={isLoading}
      />
      <Testimonials />
    </div>
  );
};

export default Home;
