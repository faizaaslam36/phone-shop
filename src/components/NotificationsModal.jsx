import { X, Bell } from "lucide-react";

const NotificationsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2538]/40 backdrop-blur-xs p-4 font-sans antialiased">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Notifications"
        className="w-full max-w-2xl rounded-2xl bg-white p-7 sm:p-9 shadow-2xl border border-gray-100 flex flex-col justify-between min-h-[380px]"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-[22px] font-bold text-[#1D1B20] tracking-tight">
            Notifications
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="w-8 h-8 rounded-full bg-[#F4F2F7] hover:bg-[#EAE6F0] text-[#37343D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>

        {/* Center Empty State */}
        <div className="flex flex-col items-center justify-center text-center my-auto py-12">
          <div className="text-[#7E6B96] mb-4">
            <Bell size={36} strokeWidth={1.75} />
          </div>
          <h3 className="text-lg sm:text-[20px] font-bold text-[#1D1B20] mb-1.5">
            You’re all caught up.
          </h3>
          <p className="text-[13.5px] text-[#7D7787]">
            No notifications right now.
          </p>
        </div>

        {/* Bottom Footer Note */}
        <p className="text-[11.5px] text-[#8E8898]">
          Frontend demo only. Live order, repair, and stock alerts are not
          connected.
        </p>
      </div>
    </div>
  );
};

export default NotificationsModal;
