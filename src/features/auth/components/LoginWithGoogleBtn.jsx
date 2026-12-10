import { useEffect, useState } from "react";
import { loginWithGoogle } from "@/features/auth/services/AuthServices";
import { RiLoader4Line } from "react-icons/ri";
import Form_errors_message from "../../../components/ui/errors/FormErrorsMessage";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@/features/auth/context/AuthContext";

const LoginWithGoogleBtn = ({ formLoading, setFormLoading }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { auth_open, set_auth_open } = useAuthContext();
  const navigate = useNavigate();

  const handleClick = async () => {
    if (formLoading) return;

    setLoading(true);
    setFormLoading(true);
    try {
      await loginWithGoogle();
      set_auth_open(false);
      navigate("/");
    } catch (err) {
      // popup-closed-by-user is not an error
      if (err.code !== "auth/popup-closed-by-user") {
        setError("Something went wrong, please try again");
      }
      console.log(err);
    } finally {
      setFormLoading(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    setError("");
  }, [auth_open]);

  return (
    <>
      <button
        type="button"
        className="w-full p-3 text-base flex-center gap-2.5 cursor-pointer bg-transparent text-(--black-color) border-2 border-(--border-color) transition duration-300 hover:border-(--black-color) hover:bg-(--black-color) hover:text-(--white-color)"
        onClick={handleClick}
        disabled={formLoading}
      >
        {loading && <RiLoader4Line size={20} className="animate-spin" />}
        <span>Continue with Google</span>
        <img
          src="/assets/images/google.png"
          className="w-7 h-7 object-contain"
          alt=""
        />
      </button>
      {error && <Form_errors_message message={error} />}
    </>
  );
};

export default LoginWithGoogleBtn;
