import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";
import { useNotificationContext } from "../../../context/NotificationContext";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      ease: "linear",
    },
  },
};

const Brands = () => {
  const { add_message } = useNotificationContext();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { delay: 0.2 } }}
      viewport={{ amount: 0.2, once: true }}
      className="mt-12.5 w-full"
    >
      {/* "container" is the global layout class, the rest is the brands wrapper */}
      <div className="container rounded-[15px] bg-(--orange-lite-color) p-7.5">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1, transition: { delay: 0.4 } }}
          viewport={{ amount: 0.8, once: true }}
          className="mb-7.5 text-(length:--font-28) font-(--bold-font) text-(--black-color)"
        >
          Popular Brands
        </motion.h1>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.8, once: true }}
          className="w-full flex-center flex-wrap gap-7.5"
        >
          {/* Brand one */}
          <motion.div
            variants={cardVariants}
            className="relative w-102.5 min-w-70 max-w-full h-65 p-5 rounded-[15px] overflow-hidden bg-(--one-color)"
          >
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/dsqaber42/image/upload/v1797160040/brand_one_tbptct.png",
                500,
              )}
              loading="lazy"
              alt=""
              className="absolute bottom-0 -right-0.5 z-0 h-full max-h-full max-md:max-h-[70%]! object-contain"
            />
            <p className="relative mb-5 font-medium tracking-[2px] text-(--gray-color)">
              ACELOS 3D
            </p>
            <h1 className="relative w-50 text-(length:--font-22) font-(--bold-font) text-(--black-color)">
              VR Headset and Controllers
            </h1>
            <button
              onClick={() =>
                add_message({ title: "This Page Will Coming Soon" })
              }
              className="absolute left-5 bottom-5 px-5 py-1.25 rounded-[5px] border-2
               border-transparent text-(length:--font-16) font-(--bold-font) bg-(--three-color) text-(--white-color) hover:bg-transparent hover:border-(--three-color) hover:text-(--three-color) duration-300"
            >
              Shop Now
            </button>
          </motion.div>

          {/* Brand two */}
          <motion.div
            variants={cardVariants}
            className="relative w-102.5 min-w-70 max-w-full h-65 p-5 rounded-[15px] overflow-hidden bg-(--two-color)"
          >
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/dsqaber42/image/upload/v1797160047/brand_two_pvslbd.png",
                500,
              )}
              loading="lazy"
              alt=""
              className="absolute bottom-0 -right-0.5 z-0 h-full max-h-full max-md:max-h-[70%]! object-contain"
            />
            <h1 className="relative w-50 text-(length:--font-22) font-(--bold-font) text-(--white-color)">
              MASSAGE CHAIR LUXURY
            </h1>
            <p className="relative w-37.5 text-(length:--font-14) leading-normal text-(--white-color)">
              Fuka Relax Full Body Massage Chair
            </p>
            <button
              onClick={() =>
                add_message({ title: "This Page Will Coming Soon" })
              }
              className="absolute left-5 bottom-5 px-5 py-1.25 rounded-[5px] border-2 border-transparent text-(length:--font-16)
               font-(--bold-font) bg-(--white-color) text-(--orange-color) hover:bg-transparent hover:border-(--white-color)
                hover:text-(--white-color) duration-300"
            >
              Shop Now
            </button>
          </motion.div>

          {/* Brand three */}
          <motion.div
            variants={cardVariants}
            className="relative w-102.5 min-w-70 max-w-full h-65 p-5 rounded-[15px] overflow-hidden bg-(--three-color)"
          >
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/dsqaber42/image/upload/v1797160084/brand_three1_yhqbjv.png",
                180,
              )}
              alt=""
              loading="lazy"
              className="absolute top-0 right-0 z-0 object-contain max-md:max-h-[50%]!"
            />
            <img
              src={optimizeCloudinaryUrl(
                "https://res.cloudinary.com/dsqaber42/image/upload/v1797160083/brand_three2_jrgwce.png",
                180,
              )}
              alt=""
              loading="lazy"
              className="absolute bottom-0 right-0 z-0 object-contain max-md:max-h-[50%]!"
            />
            <p className="relative mt-5 text-(length:--font-26) font-(--bold-font) text-(--white-color)">
              OKODo
            </p>
            <h1 className="relative w-37.5 text-(length:--font-26) font-light text-(--white-color)">
              hero 11+ black
            </h1>
            <button
              onClick={() =>
                add_message({ title: "This Page Will Coming Soon" })
              }
              className="duration-300 absolute left-5 bottom-5 px-5 py-1.25 rounded-[5px] border-2 border-transparent text-(length:--font-16) font-(--bold-font) bg-(--two-color) text-(--white-color) hover:bg-transparent hover:border-(--orange-color)"
            >
              Shop Now
            </button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Brands;
