import { Swiper } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const CustomSwiper = ({ children, className = "", ...props }) => {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      autoplay={{
        delay: 3000,
        pauseOnMouseEnter: true,
        disableOnInteraction: false,
      }}
      // Grab cursor on hover, grabbing cursor while pressed (was .swiper / .swiper:active)
      className={`cursor-grab active:cursor-grabbing ${className}`}
      spaceBetween={20}
      {...props}
    >
      {children}
    </Swiper>
  );
};

export default CustomSwiper;