import { useEffect } from "react";
import { X } from "lucide-react";

// Ek hi reusable popup. Cart, Wishlist aur Login teeno isi ko use karte hain.
// title = upar heading, children = andar ka content
const DEFAULT_NOTE =
  "Frontend demo only. Live order, repair, and stock alerts are not connected.";

// maxWidth = popup ki chaurai (Tailwind class), note = neeche chhota text
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = "max-w-2xl",
  note = DEFAULT_NOTE,
}) => {
  // Escape dabane par band ho jaye
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    // Andhera background: is par click karne se band hota hai
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2538]/40 p-4 font-sans antialiased backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        // Andar click karne par band nahi hona chahiye
        onClick={(event) => event.stopPropagation()}
        className={`flex max-h-[90vh] min-h-[380px] w-full ${maxWidth} flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-2xl sm:p-9`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-[#1D1B20] sm:text-[22px]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#F4F2F7] text-[#37343D] transition-colors hover:bg-[#EAE6F0]"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        {/* Content: lamba ho to sirf yahi scroll hoga */}
        <div className="mt-4 flex flex-1 flex-col overflow-y-auto">
          {children}
        </div>

        <p className="mt-4 text-[11.5px] text-[#8E8898]">{note}</p>
      </div>
    </div>
  );
};

export default Modal;