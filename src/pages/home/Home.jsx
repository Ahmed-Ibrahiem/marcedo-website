import { useEffect, useLayoutEffect, useState } from "react";
import BestSeller from "@/features/home/components/BestSeller";
import Brands from "@/features/home/components/Brands";
import { Collection } from "@/features/home/components/Collection";
import Deals from "@/features/home/components/Deals";
import FeaturedProducts from "@/features/home/components/FeaturedProducts";
import HeroSection from "@/features/home/components/HeroSection";
import PopularCategories from "@/features/home/components/PopularCategories";
import PreOrder from "@/features/home/components/PreOrder";
import Testimonials from "@/features/home/components/Testimonials";
import { getBestSellerProducts } from "@/features/products/services/ProductsServices";
import ErrorPage from "@/components/ui/ErrorPage";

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
