import { useState } from "react";
import { MessageCircle, ShieldCheck, ArrowRight } from "lucide-react";
import { useAppDispatch } from "../app/hooks";
import { showToast } from "../features/toast/toastSlice";
import { buildWhatsAppUrl, openWhatsApp } from "../utils/whatsapp";

const ContactForm = () => {
  const dispatch = useAppDispatch();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Pehle checking
    const newErrors = {};
    if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter your name.";
    }
    // Email optional hai, lekin likhi ho to theek honi chahiye
    if (formData.email.trim() && !/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (formData.message.trim().length < 5) {
      newErrors.message = "Please write a short message.";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // WhatsApp ke liye message banao aur kholo
    const lines = [
      "*New website inquiry*",
      "",
      `Name: ${formData.name.trim()}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : "",
      "",
      formData.message.trim(),
    ];
    openWhatsApp(lines.join("\n"));

    dispatch(showToast("WhatsApp opened. Press Send there to deliver your message."));
    setFormData({ name: "", email: "", message: "" });
  };
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white font-sans antialiased">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
        {/* Left Column: Soft Lavender WhatsApp Card */}
        <div className="lg:col-span-5 bg-[#F4EFF9] rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
          <div>
            {/* Top WhatsApp-style Speech Bubble Icon */}
            <div className="text-[#6941C6] mb-6">
              <MessageCircle className="w-7 h-7" strokeWidth={1.75} />
            </div>

            <h2 className="text-2xl sm:text-[28px] font-bold text-[#1D1B20] tracking-tight leading-[1.2] mb-4">
              Good conversations
              <br />
              start here.
            </h2>

            <p className="text-[14px] text-[#6E6877] leading-relaxed mb-8 max-w-xs">
              Tell us what's on your mind using the form, or take your inquiry
              straight to WhatsApp.
            </p>

            <a
              href={buildWhatsAppUrl("Hello! I have a question about The Phone Shop.")}
              target="_blank"
              rel="noopener noreferrer"
              type="button"
              className="inline-flex items-center gap-2.5 bg-[#6941C6] hover:bg-[#5835AD] text-white text-[13.5px] font-medium px-5 py-3 rounded-lg transition-colors shadow-xs cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              <span>Open WhatsApp inquiry</span>
            </a>
          </div>

          {/* Bottom Privacy Note */}
          <div className="flex items-start gap-3 mt-12 pt-4">
            <ShieldCheck
              className="w-5 h-5 text-[#6941C6] shrink-0 mt-0.5"
              strokeWidth={1.75}
            />
            <p className="text-[11.5px] text-[#7D7787] leading-relaxed">
              Your details stay in your browser. You choose when and how to
              share your message.
            </p>
          </div>
        </div>

        {/* Right Column: Inquiry Form */}
        <div className="lg:col-span-7 flex flex-col justify-center py-2">
          <h2 className="text-2xl sm:text-[28px] font-bold text-[#1D1B20] tracking-tight mb-2">
            Send us a little hello.
          </h2>
          <p className="text-[14px] text-[#7D7787] mb-8">
            Leave a few details and we'll open WhatsApp with your message ready
            to send.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[12.5px] font-medium text-[#37343D] mb-2"
                >
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Alex Taylor"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[12.5px] font-medium text-[#37343D] mb-2"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition"
                />
              </div>
            </div>

            {/* Message Textarea */}
            <div>
              <label
                htmlFor="message"
                className="block text-[12.5px] font-medium text-[#37343D] mb-2"
              >
                How can we help?
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="A question, a product, a little advice..."
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-[14px] text-gray-900 placeholder:text-gray-400 focus:border-[#6941C6] focus:outline-none focus:ring-2 focus:ring-[#6941C6]/15 transition resize-y"
              />
            </div>

            {/* Form ki ghaltiyan */}
            {Object.keys(errors).length > 0 && (
              <ul
                role="alert"
                className="space-y-1 rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                {Object.values(errors).map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
            )}

            {/* Full-Width Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#6941C6] hover:bg-[#5835AD] text-white text-[14px] font-medium py-3.5 px-6 rounded-lg inline-flex items-center justify-center gap-2 transition-colors shadow-xs cursor-pointer group"
            >
              <span>Send on WhatsApp</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                strokeWidth={2}
              />
            </button>

            {/* Disclaimer Caption */}
            <p className="text-[11.5px] text-[#8E8898] leading-relaxed">
              Sending opens WhatsApp with your message ready. Your message is delivered when you press Send in WhatsApp.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;