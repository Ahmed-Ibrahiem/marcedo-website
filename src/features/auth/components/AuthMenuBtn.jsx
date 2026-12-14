import { useAuthContext } from "@/features/auth/context/AuthContext";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";
import React from "react";
import { FaRegUser, FaUserTie } from "react-icons/fa";

const Auth_menu_btn = () => {
  const { setProfileOpen, set_auth_open, user } = useAuthContext();

  return (
    <>
      {!user && (
        <div
          className="flex-center gap-2.5 cursor-pointer"
          onClick={() => set_auth_open((prev) => !prev)}
        >
          <FaRegUser className="text-orange size-7 md:size-8" />
          <div className="text-sm text-gray hidden! lg:block!">
            <span>Sign In</span>
            <p>Account</p>
          </div>
        </div>
      )}

      {user && (
        <div className="relative">
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            className="w-8.5 lg:w-10 h-8.5 lg:h-10 rounded-[50%] bg-gray-light text-orange text-2xl font-semibold
         flex-center border-2 border-gray-light hover:bg-orange hover:text-white hover:border-orange"
          >
            {user.avatar ? (
              <div className="img_box">
                <img
                  src={optimizeCloudinaryUrl(user.avatar, 500)}
                  loading="lazy"
                />
              </div>
            ) : user.role === "admin" ? (
              <FaUserTie size={20} />
            ) : (
              <FaRegUser size={20} />
            )}
          </button>
        </div>
      )}
    </>
  );
};

export default React.memo(Auth_menu_btn);
