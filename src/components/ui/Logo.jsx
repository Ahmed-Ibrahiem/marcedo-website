import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const Logo = ({ logoStyle }) => {
  return (
    <Link
      to={"/"}
      className={`logo flex-start gap-2.5 cursor-pointer ${logoStyle ? logoStyle : ""}`}
    >
      <div className="w-12">
        <img
          src={assets.logo_img}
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
