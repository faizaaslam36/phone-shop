import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  ShoppingBag,
  Smartphone,
  Menu,
  X,
  Heart,
  User,
} from "lucide-react";
import WishlistModal from "./WishlistModal";
import CartModal from "./CartModal";
import AuthModal from "./AuthModal";
import { useAppSelector } from "../app/hooks";
import { selectCartCount } from "../features/cart/cartSlice";
import { selectWishlistIds } from "../features/wishlist/wishlistSlice";
import { selectCurrentUser } from "../features/auth/authSlice";

const links = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "Repairs", path: "/repairs" },
  { name: "About us", path: "/aboutus" },
  // { name: "Contact", path: "/contact" },
];

// Icon ke upar chhota number (0 ho to kuch nahi dikhta)
const Badge = ({ count }) => {
  if (count === 0) return null;

  return (
    <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white">
      {count}
    </span>
  );
};

const iconButtonClass =
  "relative cursor-pointer p-2 text-gray-700 hover:text-purple-600";

const Navbar = () => {
  // Menu/modals kholne band karne ki state sirf Navbar ko chahiye => useState
  const [isOpen, setIsOpen] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const currentUser = useAppSelector(selectCurrentUser);

  // Shared data (badge ke numbers) => Redux se
  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistIds).length;

  // NavLink ko batata hai ke active page ka style kya ho
  const desktopLinkClass = ({ isActive }) =>
    `text-sm font-medium decoration-purple-600 decoration-2 underline-offset-8 hover:text-purple-600 hover:underline ${
      isActive ? "text-purple-600 underline" : "text-gray-500"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block py-3 font-medium hover:text-purple-600 ${
      isActive ? "text-purple-600" : "text-gray-700"
    }`;

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="rounded-lg bg-purple-600 p-2 text-white">
              <Smartphone size={20} />
            </span>
            <span className="text-xl font-bold text-gray-900">
              The Phone <span className="text-purple-600">Shop</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <li key={link.name}>
                {/* end = "/" sirf Home par active ho, har page par nahi */}
                <NavLink to={link.path} end className={desktopLinkClass}>
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Wishlist"
              onClick={() => setShowWishlist(true)}
              className={iconButtonClass}
            >
              <Heart size={20} />
              <Badge count={wishlistCount} />
            </button>

            <button
              type="button"
              aria-label="Shopping bag"
              onClick={() => setShowCart(true)}
              className={iconButtonClass}
            >
              <ShoppingBag size={20} />
              <Badge count={cartCount} />
            </button>

            <span className="hidden h-6 w-px bg-gray-300 sm:block"></span>

            {/* Login ho to naam ka pehla harf, warna user icon. Click par popup khulta hai */}
            <button
              type="button"
              aria-label={currentUser ? "My account" : "Log in or sign up"}
              onClick={() => setShowAuth(true)}
              className={iconButtonClass}
            >
              {currentUser ? (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-600 text-xs font-bold text-white">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <User size={22} strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              className="cursor-pointer p-2 text-gray-700 lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <ul className="border-t border-gray-200 px-6 py-2 lg:hidden">
            {links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  end
                  onClick={() => setIsOpen(false)}
                  className={mobileLinkClass}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>

      <WishlistModal
        isOpen={showWishlist}
        onClose={() => setShowWishlist(false)}
      />
      <CartModal isOpen={showCart} onClose={() => setShowCart(false)} />
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
};

export default Navbar;