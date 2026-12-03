import { X, ArrowRight } from "lucide-react";
import { useAppDispatch } from "../app/hooks";
import { showToast } from "../features/toast/toastSlice";
import { openWhatsApp } from "../utils/whatsapp";

const InquiryForm = ({ isOpen = true, onClose, defaultService = "" }) => {
  // Hook hamesha early return se PEHLE
  const dispatch = useAppDispatch();

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();

    // Form ki saari values ek saath (inputs ke name se)
    const data = new FormData(event.currentTarget);

    const lines = [
      "*New repair request*",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Device: ${data.get("device")}`,
      `Service: ${data.get("service")}`,
      "",
      `Issue: ${data.get("message")}`,
    ];
    openWhatsApp(lines.join("\n"));

    dispatch(showToast("WhatsApp opened. Press Send there to deliver your request."));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 font-sans antialiased">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Let’s get it working again."
        className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-xl border border-gray-100 relative max-h-[90vh] overflow-y-auto"
      >
        {/* Modal Heading */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1D1B20] tracking-tight">
            Let’s get it working again.
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X size={20} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <p className="text-[13.5px] text-[#7D7787] leading-relaxed mb-5">
            Tell us a little about your device. We’ll open WhatsApp with your
            repair request ready to send.
          </p>

          {/* Row 1: Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block text-[12.5px] font-medium text-[#37343D]">
              Your name
              <input
                required
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Alex Taylor"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition"
              />
            </label>

            <label className="block text-[12.5px] font-medium text-[#37343D]">
              Email address
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@example.com"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition"
              />
            </label>
          </div>

          {/* Row 2: Device Model & Service Select */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block text-[12.5px] font-medium text-[#37343D]">
              Device model
              <input
                required
                name="device"
                type="text"
                placeholder="e.g. iPhone 15 Pro"
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition"
              />
            </label>

            <label className="block text-[12.5px] font-medium text-[#37343D]">
              What needs fixing?
              <select
                name="service"
                required
                defaultValue={defaultService}
                key={defaultService}
                className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-normal text-gray-900 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition"
              >
                <option value="" disabled>
                  Select a service
                </option>
                <option value="Screen replacement">Screen replacement</option>
                <option value="Battery replacement">Battery replacement</option>
                <option value="Charging & diagnostics">
                  Charging &amp; diagnostics
                </option>
                <option value="Laptop repair">Laptop repair</option>
                <option value="Something else">Something else</option>
              </select>
            </label>
          </div>

          {/* Row 3: Message */}
          <label className="block text-[12.5px] font-medium text-[#37343D]">
            Tell us what happened
            <textarea
              name="message"
              required
              rows={4}
              placeholder="What’s happening with your device?"
              className="mt-1.5 w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition resize-y"
            />
          </label>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#6941C6] hover:bg-[#5835AD] text-white text-[14px] font-medium py-3.5 px-6 rounded-lg inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer group mt-2"
          >
            <span>Send on WhatsApp</span>
            <ArrowRight
              size={18}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </button>

          {/* Disclaimer */}
          <p className="text-[11.5px] text-[#8E8898] leading-relaxed pt-1">
            Sending opens WhatsApp with your request ready. It is delivered when you press Send in WhatsApp.
          </p>
        </form>
      </div>
    </div>
  );
};

export default InquiryForm;