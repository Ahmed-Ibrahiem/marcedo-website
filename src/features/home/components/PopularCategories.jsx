import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { popular_categories } from "../../../data/data";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

const boxVeriants = {
  hidden: {
    opacity: 0,
    y: -30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: "linear",
    },
  },
};

const containerVeriants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      ease: "linear",
      staggerChildren: 0.2,
    },
  },
};

const PopularCategories = () => {
  return (
    <section className="mt-5 w-full">
      {/* "container" is the global layout class, the rest is the section layout */}
      <div className="container flex-center-col gap-11.25">
        <motion.h3
          initial={{ y: -30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1, transition: { delay: 0.6 } }}
          viewport={{ amount: 0.9, once: true }}
          className="w-[max(200px,40vw)] text-center text-[max(var(--font-24),2vw)] font-extrabold text-black"
        >
          Popular <span className="text-orange">Categories</span>
        </motion.h3>

        <motion.div
          variants={containerVeriants}
          initial="hidden"
          whileInView={"visible"}
          viewport={{ amount: 0.8, once: true }}
          className="flex-center flex-wrap gap-7.5 w-[80%] max-w-full"
        >
          {popular_categories.map((category, index) => {
            return (
              <motion.div
                variants={boxVeriants}
                key={index}
                className="min-w-75 h-20"
              >
                <Link
                  to={category.category_page}
                  className="flex items-center w-full h-full p-2.5 border-2 border-gray-light rounded-[10px] hover:bg-border hover:border-border"
                >
                  <div>
                    <img
                      src={optimizeCloudinaryUrl(category.img, 500)}
                      alt=""
                      loading="lazy"
                      className="max-w-12.5 mr-5 object-contain"
                    />
                  </div>
                  <p className="text-xl font-bold)">{category.category_name}</p>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default PopularCategories;
