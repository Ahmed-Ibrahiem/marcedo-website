import CustomSwiper from "../../../components/ui/CustomSwiper.jsx";
import { SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";
import ProductCard from "../../products/components/ProductCard.jsx";
import SkeletonCard from "../../products/components/SkeletonCard.jsx";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices.js";

const FeaturedProducts = ({ bestSellerProducts, isLoading }) => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1, transition: { delay: 0.2 } }}
      viewport={{ amount: 0.2, once: true }}
      className=" w-full container feature_Product"
    >
      <div className="flex items-center flex-col! lg:flex-row! w-full gap-27.5 py-8.75 px-6.25 border-2 border-border rounded-2xl overflow-hidden">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1, transition: { delay: 0.6 } }}
          viewport={{ amount: 0.2, once: true }}
          className="w-full sm:w-[80%] lg:w-[40%]"
        >
          <h1 className="text-3xl md:text-4xl w-88.75 max-w-full mt-7.5 font-bold">
            Devialet Phantom II <span>Speaker</span>
          </h1>
          <div className="text-xs w-12.5 leading-[1.3] mt-5 flex gap-2.5 ">
            <p>STARTING AT PRICE</p>
            <span className="w-fit!">EGP</span>
            <p className="text-3xl text-orange p-0">77,496</p>
          </div>
          <img
            className="w-110 mt-17.5"
            src={optimizeCloudinaryUrl(
              "https://res.cloudinary.com/dsqaber42/image/upload/v1797159847/feature_product_image_hxbrh6.png",
              500,
            )}
            loading="lazy"
            alt=""
          />
        </motion.div>

        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1, transition: { delay: 0.6 } }}
          viewport={{ amount: 0.2, once: true }}
          className="w-full sm:max-w-[80%] lg:max-w-[50%]"
        >
          {isLoading ? (
            <div className="w-full grid grid-cols-1 min-[720px]:grid-cols-2 gap-4">
              <SkeletonCard />
              <div className="hidden min-[720px]:block">
                <SkeletonCard />
              </div>
            </div>
          ) : (
            bestSellerProducts && (
              <CustomSwiper
                className="max-w-full!"
                loop={bestSellerProducts.length > 2}
                breakpoints={{
                  320: {
                    slidesPerView: 1,
                  },
                  720: {
                    slidesPerView: 2,
                  },
                }}
                pagination={{ type: "fraction" }}
              >
                {bestSellerProducts.slice(0, 4).map((product_data) => (
                  <SwiperSlide key={product_data.id}>
                    <ProductCard product={product_data} />
                  </SwiperSlide>
                ))}
              </CustomSwiper>
            )
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FeaturedProducts;
