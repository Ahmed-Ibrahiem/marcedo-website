import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";
import { Link } from "react-router-dom";

const Logo = ({ logoStyle }) => {
  return (
    <Link
      to={"/"}
      className={`logo flex-start gap-2.5 cursor-pointer ${logoStyle ? logoStyle : ""}`}
    >
      <div className="w-12">
        <img
          src={optimizeCloudinaryUrl(
            "https://res.cloudinary.com/dsqaber42/image/upload/v1797160405/Group_2_btcq0m.png",
            500,
          )}
          alt=""
          loading="lazy"
          className="max-w-full object-contain"
        />
      </div>
      <h2 className="font-[Playfair_Display,serif] text-(length:--font-26) italic text-(--orange-color) font-(--bold-font)">
        Marcedo
      </h2>
    </Link>
  );
};

export default Logo;
