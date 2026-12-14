import { FaUserTie, FaXmark } from "react-icons/fa6";
import { FaRegUser, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@/features/auth/context/AuthContext";
import { logOut } from "@/features/auth/services/AuthServices";
import { optimizeCloudinaryUrl } from "@/services/CloudinaryServices";

const UserProfilePopup = () => {
  const { profileOpen, setProfileOpen, user } = useAuthContext();
  const navigate = useNavigate();

  if (user)
    return (
      <>
        {/* Overlay */}
        <div
          className={`fixed top-0 w-full h-screen bg-black/40 z-109 transition-[right] duration-500 ease-in-out ${
            profileOpen ? "right-0" : "-right-full"
          }`}
        ></div>

        {/* Side Panel */}
        <div
          className={`fixed top-0 h-screen w-full max-w-120 bg-(--white-color) shadow-[-4px_0_20px_rgba(0,0,0,0.15)] z-110 overflow-y-auto transition-[right] duration-500 ${
            profileOpen ? "right-0 ease-in" : "-right-full ease-out"
          }`}
        >
          {/* Close Button */}
          <button
            className="absolute top-8 right-8 z-10 flex-center w-7 h-7 text-2xl bg-transparent cursor-pointer text-(--gray-color) border border-(--border-color) transition-all duration-200 hover:text-(--black-color) hover:border-(--black-color)"
            onClick={() => setProfileOpen(false)}
          >
            <FaXmark size={15} />
          </button>

          {/* Content */}
          <div className="p-7 flex-start-col h-full">
            <div className="w-full flex-center-col gap-5 max-w-full">
              {user.avatar ? (
                <div className="img_box">
                  <img
                    src={optimizeCloudinaryUrl(user.avatar, 500)}
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="flex-center hidden! md:flex! w-12 md:w-20 h-12 md:h-20 rounded-full bg-gray-light text-orange text-xl">
                  {user.role === "admin" ? (
                    <FaUserTie size={30} />
                  ) : (
                    <FaRegUser size={30} />
                  )}
                </div>
              )}
              <h3 className="line-clamp-1 block">{user.email}</h3>
            </div>

            <div className="mt-auto w-full flex-between gap-5">
              {/* Sign Out Btn */}
              <button
                onClick={() => {
                  logOut();
                  navigate("/");
                }}
                type="button"
                className="flex-start text-gray gap-2.5 hover:bg-gray-light hover:text-orange p-2"
              >
                <FaSignOutAlt />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </>
    );
};

export default UserProfilePopup;
