import { setLoginState } from "@/store/slices/loginState";
import { store } from "@/store/store";
import { AxiosError } from "axios";

export const redirectToLogin = (error:AxiosError) => {
    if (error.response?.status && [401,403].includes(error.response?.status)) {
      // Clear session/localStorage
      sessionStorage.clear();
      localStorage.clear();

      // Dispatch Redux logout state
      store.dispatch(
        setLoginState({
          isLoggedIn: false,
          user: null,
        })
      );

      // Redirect to login page
      if (typeof window !== "undefined") {
        window.location.href = "/auth/login";
      }
    }
};
