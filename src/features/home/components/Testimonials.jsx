import { SwiperSlide } from "swiper/react";
import CustomSwiper from "../../../components/ui/CustomSwiper.jsx";
import TestimonialCard from "./TestimonialCard.jsx";
import { motion } from "framer-motion";
import { testmonialsListing } from "@/data/data.js";

const Testimonials = () => {
  return (
    <div className="mt-12.5 w-full">
      {/* "container" is the global layout class */}
      <div className="container">
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1, transition: { delay: 0.2 } }}
          viewport={{ amount: 0.5, once: true }}
          className="mb-7.5 text-(length:--font-32) font-(--bold-font)"
        >
          Best Selling Speakers
        </motion.h1>
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1, transition: { delay: 0.4 } }}
          viewport={{ amount: 0.2, once: true }}
        >
          <CustomSwiper
            loop={testmonialsListing.length > 3}
            breakpoints={{
              320: { slidesPerView: 1 },
              720: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="py-2.5!"
          >
            {/* Render a slide for each testimonial */}
            {testmonialsListing.map((data) => {
              return (
                <SwiperSlide key={data.id}>
                  <TestimonialCard testimonial_data={data} />
                </SwiperSlide>
              );
            })}
          </CustomSwiper>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;
