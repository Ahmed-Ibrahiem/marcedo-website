import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
import { FaXmark } from "react-icons/fa6";
import { useState } from "react";
import { useAuthContext } from "@/features/auth/context/AuthContext";
import LoginWithGoogleBtn from "@/features/auth/components/LoginWithGoogleBtn";

// Local divider ("Or") used twice inside this panel
const Divider = () => (
  <div className="relative my-6">
    <div className="w-full h-px bg-(--border-color)"></div>
    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 bg-(--white-color) text-sm text-(--gray-color)">
      Or
    </div>
  </div>
);

const Auth_popup = () => {
  const { sign_mode, set_sign_mode, auth_open, set_auth_open } =
    useAuthContext();

  const [formLoading, setFormLoading] = useState(false);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed top-0 w-full h-screen bg-black/40 z-109 transition-[right] duration-500! ease-in-out ${
          auth_open ? "right-0" : "-right-full"
        }`}
      ></div>

      {/* Side Panel */}
      <div
        className={`fixed top-0 h-screen w-full max-w-120 bg-(--white-color) shadow-[-4px_0_20px_rgba(0,0,0,0.15)] z-110 overflow-y-auto transition-[right] duration-500! ${
          auth_open ? "right-0 ease-in" : "-right-full ease-out"
        }`}
      >
        {/* Close Button */}
        <button
          className="absolute top-8 right-8 max-sm:top-6 max-sm:right-6 z-10 flex-center w-7 h-7 text-2xl bg-transparent cursor-pointer text-(--gray-color) border border-(--border-color) transition-all duration-200 hover:text-(--black-color) hover:border-(--black-color)"
          onClick={() => set_auth_open(false)}
        >
          <FaXmark size={15} />
        </button>

        {/* Content */}
        <div className="p-7 max-sm:pt-12 max-sm:px-6 max-sm:pb-6">
          {/* Title */}
          <div className="mb-5">
            <h1 className="mb-3 text-center text-[28px] max-sm:text-2xl font-normal text-(--black-color)">
              {sign_mode === "sign_in" ? "Sign In" : "Create Account"}
            </h1>
          </div>

          {/* Form */}
          {sign_mode === "sign_in" ? (
            <SignInForm
              formLoading={formLoading}
              setFormLoading={setFormLoading}
            />
          ) : (
            <SignUpForm
              formLoading={formLoading}
              setFormLoading={setFormLoading}
            />
          )}

          <Divider />

          {/* Toggle sign mode */}
          <button
            type="button"
            className="w-full p-3 text-base cursor-pointer bg-transparent text-(--black-color) border-2 border-(--border-color) transition duration-300 hover:border-(--black-color) hover:bg-(--black-color) hover:text-(--white-color)"
            disabled={formLoading}
            onClick={() => {
              if (formLoading) return;
              set_sign_mode((prev) =>
                prev == "sign_in" ? "create_account" : "sign_in",
              );
            }}
          >
            {sign_mode === "sign_in" ? "Create An Account" : "Sign in"}
          </button>

          <Divider />

          {/* Login With Google */}
          <LoginWithGoogleBtn
            formLoading={formLoading}
            setFormLoading={setFormLoading}
          />
        </div>
      </div>
    </>
  );
};

export default Auth_popup;
