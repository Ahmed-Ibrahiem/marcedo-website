import React from "react";
import { motion } from "framer-motion";
import ProductCard from "../../../features/products/components/ProductCard";
import SkeletonCard from "../../../features/products/components/SkeletonCard";
import { useNavigate } from "react-router-dom";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

const BestSeller = ({ bestSellerProducts, isLoading }) => {
  const navigate = useNavigate();

  const shouldRenderSection = isLoading || bestSellerProducts?.length > 0;

  return (
    <div className="container my-15 ">
      {shouldRenderSection && (
        <div className=" w-full! flex-start-col gap-8">
          <motion.h1
            className="text-3xl text-black-lite font-semibold "
            initial={{ x: -100, opacity: 0 }}
            whileInView={{
              x: 0,
              opacity: 1,
              transition: { delay: 0.2, ease: "linear" },
            }}
            viewport={{ amount: 0.2, once: true }}
          >
            Best <span className="text-orange">Seller</span>
          </motion.h1>

          {isLoading ? (
            <div className="w-full grid xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={`skeleton-${index}`} className="col">
                  <SkeletonCard />
                </div>
              ))}
            </div>
          ) : (
            <motion.div
              key="bestseller-loaded"
              className="w-full grid xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {bestSellerProducts.map((productData, index) => (
                <motion.div
                  variants={cardVariants}
                  key={productData.id || index}
                  className="col"
                >
                  <ProductCard product={productData} />
                </motion.div>
              ))}
            </motion.div>
          )}

          <button
            onClick={() => navigate("/shop/electronics")}
            className="px-5 py-2.5 font-semibold text-white bg-orange! mx-auto my-10 border-orange border-2 hover:text-orange hover:bg-transparent! rounded-sm"
          >
            See All Products
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(BestSeller);
