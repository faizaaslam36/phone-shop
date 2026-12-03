import { WHATSAPP_NUMBER as whatsappNumber } from "../data/siteConfig";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";

const shopLinks = [
  { name: "Phones", path: "/shop" },
  { name: "Laptops", path: "/shop" },
  { name: "Accessories", path: "/shop" },
];

const helpLinks = [
  { name: "Repair Services", path: "/repairs" },
  { name: "About us", path: "/aboutus" },
  { name: "Contact", path: "/contact" },
];

const linkClass =
  "text-gray-600 decoration-purple-600 decoration-2 underline-offset-8 hover:text-purple-600 hover:underline";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="grid grid-cols-2 gap-8 px-6 py-10 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <span className="text-xl font-bold text-gray-900">
            The Phone <span className="text-purple-600">Shop</span>
          </span>
          <p className="mt-3 text-gray-600 text-sm">
            Your everyday tech.
            <br />A little more connected.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            Find your upgrade
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {shopLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className={linkClass}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            We’re here to help
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {helpLinks.map((link) => (
              <li key={link.name}>
                <Link to={link.path} className={linkClass}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h3 className="mb-4 text-sm font-semibold text-gray-900">
            A question? Just ask.
          </h3>
          <p className="text-sm text-gray-600">
            Real advice from real tech people.
          </p>
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-purple-600 hover:underline"
          >
            <MessageCircle size={18} />
            Let’s chat on WhatsApp
            <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-gray-200 px-6 py-4 text-xs text-gray-500 sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} The Phone Shop. All rights reserved.
        </span>
        <span>UK delivery, returns and warranty information goes here.</span>
      </div>
      <p className="bg-gray-100 px-6 py-2 text-center text-xs text-black">
        This is a sample project.
      </p>
    </footer>
  );
};

export default Footer;