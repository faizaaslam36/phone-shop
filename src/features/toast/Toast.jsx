import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { hideToast } from "./toastSlice";

const Toast = () => {
  const dispatch = useAppDispatch();
  const message = useAppSelector((state) => state.toast.message);
  const toastKey = useAppSelector((state) => state.toast.key);

  // Jab bhi naya message aaye, 2.5 second baad chhupa do
  useEffect(() => {
    if (!message) return;

    const timerId = setTimeout(() => dispatch(hideToast()), 2500);

    // Cleanup: naya message aaye to purana timer cancel
    return () => clearTimeout(timerId);
  }, [toastKey, message, dispatch]);

  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[#25252c] px-5 py-3 text-sm font-medium text-white shadow-xl"
    >
      <CheckCircle2 size={18} className="text-green-400" />
      {message}
    </div>
  );
};

export default Toast;