import { useEffect, useLayoutEffect, useState } from "react";
import BestSeller from "../../components/home/best-seller/BestSeller";
import Brands from "../../components/home/brands/Brands";
import { Collection } from "../../components/home/collection/Collection";
import Deals from "../../components/home/deals/Deals";
import FeaturedProducts from "../../components/home/featured-products/FeaturedProducts";
import HeroSection from "../../components/home/hero-section/HeroSection";
import PopularCategories from "../../components/home/popular-categories/PopularCategories";
import PreOrder from "../../components/home/pre-order/PreOrder";
import Testimonials from "../../components/home/testimonials/Testimonials";
import { getBestSellerProducts } from "../../features/products/services/ProductsServices";
import ErrorPage from "../../components/ui/ErrorPage";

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
