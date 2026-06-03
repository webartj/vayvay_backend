import { toast, ToastOptions, TypeOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const setToast = (type, data) => {
  const commonOptions = {
    type,
    autoClose: 2000,
  };

  toast(data, {
    ...commonOptions,
    position: "top-right",
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    rtl: false,
  });
};
