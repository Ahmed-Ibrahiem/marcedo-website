import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";
import { motion } from "framer-motion";

const PreOrder = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 0.8, delay: 0.3 } }}
      viewport={{ once: true }}
      className="w-full mt-12.5"
    >
      {/* "container" is the global layout class, the rest is the banner layout */}
      <div
        className="container mt-5 px-12.5 py-3.75 flex items-center justify-between gap-5 rounded-[20px] bg-black-lite
        max-[1050px]:grid max-[1050px]:grid-cols-[repeat(2,minmax(200px,1fr))] max-[1050px]:grid-rows-[repeat(3,minmax(50px,1fr))] max-[1050px]:gap-2.5
        max-[650px]:flex max-[650px]:flex-col max-[650px]:justify-center max-[650px]:gap-5"
      >
        {/* Text 1 */}
        <div className="flex-col gap-2 max-[650px]:text-center">
          <h2 className="text-(length:--font-24) font-bold text-green-lite max-[1200px]:text-[18px] max-[650px]:text-[25px]">
            PRE ORDER
          </h2>
          <span className="block text-xs text-gray">
            BE AMONG THE FIRST TO OWN IT!
          </span>
          <p className="text-sm text-white">FROM 35,000 EGP</p>
        </div>

        {/* Image */}
        <div className="relative w-41.25 max-[1200px]:w-33.75 max-[1050px]:w-75 max-[1050px]:row-[1/4] max-[1050px]:col-[2/3] max-[1050px]:text-center">
          <img
            src={optimizeCloudinaryUrl(
              "https://res.cloudinary.com/dsqaber42/image/upload/v1797160282/gaming_monitor_qm2v5v.png",
              500,
            )}
            loading="lazy"
            className="relative max-w-full object-contain drop-shadow-[0_0_25px_#67fffaa3]"
          />
        </div>

        {/* Text 2 */}
        <div className="max-[650px]:text-center">
          <div>
            <p className="text-xl text-green-lite max-[1200px]:text-[18px]">
              180Hz Curved Ultra
            </p>
            <p className="text-xl text-green-lite max-[1200px]:text-[18px]">
              Gaming Monitor
            </p>
          </div>
          <p className="mt-2.5 text-xl text-(--white-color) max-[1200px]:text-[18px]">
            Dive Into An Unmatched Gaming Experience{" "}
          </p>
        </div>

        <a
          href="##"
          className="px-5 py-2.5 rounded-[20px] bg-white text-black text-sm font-bold no-underline transition-all duration-300 hover:bg-green-lite max-[1050px]:w-fit"
        >
          Discover Now
        </a>
      </div>
    </motion.div>
  );
};

export default PreOrder;
