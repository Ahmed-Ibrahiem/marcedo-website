import React from "react";
import { motion } from "framer-motion";
import MainImage from "@/features/admin/product-form/steps/step2-components/MainImage";
import GalleryImages from "@/features/admin/product-form/steps/step2-components/GalleryImages";
import VideosGallery from "@/features/admin/product-form/steps/step2-components/VideosGallery";

const Step2 = ({ ...props }) => {
  return (
    <motion.section
      {...props}
      className="w-full min-h-full rounded-sm text-sm flex-start-col gap-4  "
    >
      <div className="images grid grid-cols-1 sm:grid-cols-2 w-full gap-4">
        {/* thumbnail image */}
        <MainImage />
        {/* gallary images */}
        <GalleryImages />
      </div>
      {/* Videos Gallery */}
      <VideosGallery />
    </motion.section>
  );
};

export default React.memo(Step2);
