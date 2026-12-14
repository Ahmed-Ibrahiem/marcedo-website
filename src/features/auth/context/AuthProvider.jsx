import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { AuthContext } from "./AuthContext";
import { auth } from "@/lib/FirestoreConfig";
import { getUserById } from "@/features/auth/services/AuthServices";

function getErrorMessage(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "Something went wrong. Try logging in instead, or use a different email.";
    case "auth/invalid-email":
      return "Invalid email format";
    case "auth/weak-password":
      return "Password must be at least 6 characters";
    case "auth/invalid-credential":
      return "Incorrect email or password";
    case "auth/too-many-requests":
      return "Too many attempts, please try again later";
    case "auth/popup-closed-by-user":
      return ""; // user cancelled themselves, no need to show an error
    default:
      return "Something went wrong, please try again";
  }
}

const Auth_provider = ({ children }) => {
  const [sign_mode, set_sign_mode] = useState("sign_in");
  const [auth_open, set_auth_open] = useState(false);
  const [is_loading, set_is_loading] = useState(true);
  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      const getUser = async () => {
        try {
          if (currentUser) {
            const userData = await getUserById(currentUser.uid);

            setUser(userData);
          } else {
            setUser(null);
          }
        } catch (error) {
          console.error("Get user error:", error);
        } finally {
          set_is_loading(false);
        }
      };
      getUser();
    });

    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({
      user,
      sign_mode,
      set_sign_mode,
      auth_open,
      set_auth_open,
      getErrorMessage,
      is_loading,
      profileOpen,
      setProfileOpen,
    }),
    [user, sign_mode, auth_open, is_loading, profileOpen],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default Auth_provider;
