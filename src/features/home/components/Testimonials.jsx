import { SwiperSlide } from "swiper/react";
import CustomSwiper from "../../../components/ui/CustomSwiper.jsx";
import TestimonialCard from "./TestimonialCard.jsx";
import { motion } from "framer-motion";
import axios from "axios";
import { useEffect, useState } from "react";

const Testimonials = () => {
  const data_url = "listingTestmonials.json";

  // Fetch testimonials data at the top level of the component
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const req = await axios.get(data_url);
        if (req.status === 200) {
          const res = req.data;
          // Make the current quantity default 1
          const data = res.map((data) => ({
            ...data,
            quantity: 1,
          }));

          setTestimonials(data);
        }
      } catch (err) {
        console.error("testimoials errors: ", err);
      }
    };
    getData();
  }, [data_url]);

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
            loop={testimonials.length > 3}
            breakpoints={{
              320: { slidesPerView: 1 },
              720: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {/* Render a slide for each testimonial */}
            {testimonials &&
              testimonials.map((data) => {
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
