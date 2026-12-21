import { useLayoutEffect, useState } from "react";
import Counter_template from "../../features/about-us/CounterTemplate";
import Our_banner from "../../components/ui/OurBanner";
import Our_video_component from "../../features/about-us/OurVideoComponent";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa6";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

const AboutUs = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const counter_data = [
    {
      title: "Stores Nationwide",
      count: 15,
    },
    {
      title: "Trust Customers",
      count: 2500,
    },
    {
      title: "Years of Experience",
      count: 12,
    },
    {
      title: "Product Types",
      count: 800,
    },
  ];
  const [start_video, set_start_video] = useState(false);
  const stop_video = () => {
    set_start_video(false);
  };

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about_us_area">
      <div className="container">
        <div className="w-[90%] mx-auto">
          {/* Start Banner  */}
          <Our_banner page_data={{ title: "About Us" }} />

          {/* Start Intro (Just Image)  */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.3, once: true }}
            className="relative my-25"
          >
            {/* Skeleton covers the whole intro until the image loads */}
            {!imageLoaded && (
              <div className="absolute top-0 left-0 w-full h-full">
                <Skeleton width="100%" height="100%" />
              </div>
            )}
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/dsqaber42/image/upload/v1797161696/banner2_rhpkkl.png",
                1500,
              )}
              onLoad={() => setImageLoaded(true)}
              className={`block max-w-full h-auto ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              loading="lazy"
              alt=""
            />
          </motion.div>

          {/* Start Discription */}
          <motion.p
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.3, once: true }}
            className="mx-5 my-20 text-center text-sm leading-[1.6] text-(--gray-color)"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis est
            aut, rem consequatur quod eos nam incidunt exercitationem
            blanditiis. Harum incidunt delectus quibusdam nam quas ipsam
            pariatur omnis numquam itaque officia. Blanditiis magni explicabo
            dolor dignissimos nobis rerum iusto temporibus illo dolorem
            deserunt, impedit, odit praesentium aperiam obcaecati placeat! Nemo
            dolorem quas vero incidunt reiciendis, qui animi error voluptas
            maxime, excepturi laborum temporibus quibusdam accusantium, deserunt
            accusamus. Aut repellendus consequuntur quisquam nemo.
          </motion.p>

          {/* Our Counter Template */}
          <Counter_template counter_data={counter_data} />
        </div>
      </div>

      {/* Start Video Section */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.3, once: true }}
        className="group relative flex-center-col w-full h-137.5 my-25 overflow-hidden bg-black"
      >
        {/* Poster image (zooms a bit on hover) */}
        <img
          src={optimizeCloudinaryUrl(
            "https://res.cloudinary.com/dsqaber42/image/upload/v1797161684/modern1_pfivye.jpg",
            1200,
          )}
          className="absolute -top-30 left-1/2 -translate-x-1/2 min-w-full object-cover transition-all duration-500 ease-in-out group-hover:min-w-[110%]"
          alt=""
          loading="lazy"
        />

        {/* Play button */}
        <button
          type="button"
          onClick={() => set_start_video(true)}
          className="relative z-10 flex-center w-25 h-25 rounded-full border-[3px] border-(--white-color) bg-transparent text-[35px] text-(--white-color) cursor-pointer hover:text-(--orange-color) hover:border-(--orange-color)"
        >
          <FaPlay />
        </button>

        {start_video && (
          <Our_video_component
            video_url={
              "https://www.youtube.com/embed/1ap0baidLVo?si=gtVX3jkc-lzWpuDX"
            }
            stop_video={stop_video}
          />
        )}
      </motion.div>
    </div>
  );
};

export default AboutUs;
