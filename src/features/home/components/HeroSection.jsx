import { SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { swiper_slider_info } from "../../../assets/assets";
import { useState } from "react";
import HeroSingle from "./HeroSingle";
import CustomSwiper from "../../../components/ui/CustomSwiper";
import { motion } from "framer-motion";

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4, ease: "easeInOut", duration: 0.5 }}
    >
      <CustomSwiper
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        navigation
        loop={true}
        speed={700}
        // was .hero_section — `flex!` is needed because swiper's own CSS sets display:block
        className="relative mt-5 flex! gap-5"
      >
        {swiper_slider_info.map((slider, index) => {
          return (
            // was the global `.swiper-slide { padding: 10px }`
            <SwiperSlide key={index} className="p-2.5">
              <HeroSingle
                index={index}
                activeIndex={activeIndex}
                slider={slider}
              />
            </SwiperSlide>
          );
        })}
      </CustomSwiper>
    </motion.div>
  );
};

export default HeroSection;
