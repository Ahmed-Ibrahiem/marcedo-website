import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaAngleRight } from "react-icons/fa6";

const Our_banner = ({ page_data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative w-full h-62.5 rounded-[10px] overflow-hidden flex-center-col gap-5 bg-[radial-gradient(circle_at_center,#f7f7f7_0%,#fff_100%)]"
    >
      <h1 className="text-[42px] font-medium capitalize">{page_data.title}</h1>

      {/* Breadcrumb */}
      <div className="relative z-10 flex-center gap-2.5 text-base text-(--black-color)">
        <Link to={"/home"} className="hover:text-(--orange-color)">
          Home
        </Link>
        <FaAngleRight />
        <p>{page_data.title}</p>
      </div>
    </motion.div>
  );
};

export default Our_banner;
