import React from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const SkeletonCard = ({ cardHeight }) => {
  return (
    <div className="product-card h-fit w-full relative">
      {/* Card top */}
      <div className="product-top w-full overflow-hidden relative">
        <div
          className={`flex-center relative bg-gray-light pt-[124%] rounded-md ${cardHeight || ""}`}
        >
          <div
            style={{ height: "80%", width: "80%" }}
            className="absolute inset-0 m-auto"
          >
            <Skeleton height="100%" width="100%" className="rounded-md" />
          </div>
        </div>
      </div>

      {/* Card bottom */}
      <div className="w-full flex-start-col gap-2.5 mt-5">
        {/* Rating stars placeholder */}
        <div className="flex-start gap-1">
          <Skeleton width={88} height={14} />
        </div>

        {/* Product title placeholder (2 lines) */}
        <div className="w-full">
          <Skeleton count={2} height={14} className="leading-6" />
        </div>

        {/* Price placeholder */}
        <div className="w-24">
          <Skeleton height={16} />
        </div>
      </div>
    </div>
  );
};

export default React.memo(SkeletonCard);
