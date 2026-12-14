import { useState } from "react";
import CreateStarsOfRating from "../../../components/ui/CreateStarsOfRating";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

const TestimonialCard = ({ testimonial_data }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="group relative h-57.5 p-2.5 border-2 border-[#ccc] rounded-[15px] transition-all duration-500 hover:bg-orange-lite hover:border-transparent">
      {/* Stars wrapper: moves up when the card is hovered */}
      <div className="absolute top-2.5 right-6.25 transition-all duration-500 group-hover:-top-2.5">
        <CreateStarsOfRating rating_value={testimonial_data.rating} />
      </div>

      <h3 className="my-5 text-[15px] font-bold">{testimonial_data.title}</h3>
      <p className="text-sm max-[950px]:text-xs leading-normal capitalize [word-spacing:2px] line-clamp-3">
        {testimonial_data.content}
      </p>

      {/* Author info */}
      <div className="absolute bottom-3.75 left-2.5 flex items-center gap-5">
        {!loaded && (
          <Skeleton
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "65px",
              height: "65px",
            }}
            circle={true}
          />
        )}
        <img
          alt={`The Image Of User ${testimonial_data.id}`}
          loading="lazy"
          src={optimizeCloudinaryUrl(testimonial_data.avatar, 500)}
          onLoad={() => setLoaded(true)}
          className={`w-15 h-15 rounded-full ${loaded ? "opacity-100" : "opacity-0"}`}
        />
        <div className="flex-col gap-1.25">
          <h4 className="text-[17px] font-bold">
            {testimonial_data.author_name}{" "}
            <span className="text-[10px] text-green">
              {testimonial_data.verified ? "VERFIYIED BUYER" : ""}
            </span>
          </h4>
          <p className="text-xs leading-normal capitalize [word-spacing:2px] text-gray">
            {testimonial_data.location}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
