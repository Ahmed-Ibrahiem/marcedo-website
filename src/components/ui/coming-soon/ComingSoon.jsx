import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";
import { Link } from "react-router-dom";

const Coming_soon = () => {
  return (
    <div className="mt-12.5 flex w-full flex-col items-center justify-center gap-75">
      <img
        className="w-125 max-w-[90%]"
        src={optimizeCloudinaryUrl(
          "https://res.cloudinary.com/dsqaber42/image/upload/v1797163993/coming_soon_nemxpn.png",
          800,
        )}
        alt=""
      />
      <Link
        className="rounded-lg border-[3px] border-orange bg-white px-7.5 py-2.5 text-xl text-black hover:bg-orange hover:text-white"
        to={"/home"}
      >
        Home Page
      </Link>
    </div>
  );
};

export default Coming_soon;
