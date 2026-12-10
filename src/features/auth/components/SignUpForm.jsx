import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Form_errors_message from "../../../components/ui/errors/FormErrorsMessage";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { RiLoader4Line } from "react-icons/ri";
import { signUP } from "@/features/auth/services/AuthServices";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@/features/auth/context/AuthContext";
import { signUpSchema } from "@/features/auth/schema/signUpSchema";

const SignUpForm = ({ formLoading, setFormLoading }) => {
  const [show_password, set_show_password] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { set_auth_open, getErrorMessage, auth_open } = useAuthContext();
  const navigate = useNavigate();

  const form = useForm({
    resolver: yupResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      first_name: "",
      last_name: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const onSubmit = async (data) => {
    if (formLoading) return;

    setIsLoading(true);
    setFormLoading(true);

    try {
      await signUP(data);
      set_auth_open(false);
      navigate("/");
    } catch (error) {
      console.error("Sign Up Error: ", error);
      if (error instanceof Error) {
        if (error.name === "FirebaseError") {
          setError(
            "Something went wrong. Try logging in instead, or use a different email.",
          );
          return;
        }
        setError(error.message);
      } else {
        setError(getErrorMessage(error.code));
      }
    } finally {
      setFormLoading(false);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    form.reset();
    setError("");
  }, [auth_open, form]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex-start-col gap-3.75 relative"
    >
      {/* First Name */}
      <div className="flex-start-col gap-1.5 relative w-full">
        <input
          type="text"
          placeholder="First Name"
          className="w-full px-4 py-3 box-border border border-(--border-color) bg-transparent text-sm text-(--black-color) transition-colors duration-300 placeholder:text-(--gray-color) hover:border-(--gray-color) focus:outline-none focus:border-(--black-color)"
          {...register("first_name")}
        />
        {errors.first_name && (
          <Form_errors_message message={errors.first_name.message} />
        )}
      </div>

      {/* Last Name */}
      <div className="flex-col gap-1.5 relative w-full">
        <input
          type="text"
          placeholder="Last Name"
          className="w-full px-4 py-3 box-border border border-(--border-color) bg-transparent text-sm text-(--black-color) transition-colors duration-300 placeholder:text-(--gray-color) hover:border-(--gray-color) focus:outline-none focus:border-(--black-color)"
          {...register("last_name")}
        />
        {errors.last_name && (
          <Form_errors_message message={errors.last_name.message} />
        )}
      </div>

      {/* Email Input */}
      <div className="flex-col gap-1.5 relative w-full">
        <input
          type="text"
          placeholder="Enter your email"
          className="w-full px-4 py-3 box-border border border-(--border-color) bg-transparent text-sm text-(--black-color) transition-colors duration-300 placeholder:text-(--gray-color) hover:border-(--gray-color) focus:outline-none focus:border-(--black-color)"
          {...register("email")}
        />
        {errors.email && <Form_errors_message message={errors.email.message} />}
      </div>

      {/* Password Input */}
      <div className="flex-col gap-1.5 relative w-full">
        <div className="relative">
          <input
            type={show_password ? "text" : "password"}
            placeholder="Password*"
            className="w-full px-4 py-3 box-border border border-(--border-color) bg-transparent text-sm text-(--black-color) transition-colors duration-300 placeholder:text-(--gray-color) hover:border-(--gray-color) focus:outline-none focus:border-(--black-color)"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => set_show_password(!show_password)}
            className="absolute right-0 top-1/2 -translate-y-1/2 flex-center p-2 text-base bg-transparent border-none cursor-pointer text-(--gray-color) transition-colors duration-200 hover:text-(--black-color)"
          >
            {show_password ? <FaEye /> : <FaEyeSlash />}
          </button>
        </div>
        {errors.password && (
          <Form_errors_message message={errors.password.message} />
        )}
      </div>

      {/* Sign Up Button */}
      <button
        type="submit"
        className="w-full p-3 flex-center gap-2 text-base rounded-none border-none cursor-pointer bg-(--black-color) text-(--white-color) transition-colors duration-300 enabled:hover:bg-(--two-color) disabled:bg-(--gray-light-color) disabled:text-(--gray-color) disabled:cursor-not-allowed"
        disabled={formLoading}
      >
        {isLoading && <RiLoader4Line size={20} className="animate-spin" />}
        {!isLoading ? "Sign Up" : "Sign in..."}
      </button>

      {error && <Form_errors_message message={error} style={"-mt-2"} />}
    </form>
  );
};

export default SignUpForm;
