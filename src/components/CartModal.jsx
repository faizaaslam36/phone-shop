import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
} from "lucide-react";
import Modal from "./Modal";
import EmptyState from "./EmptyState";
import PRODUCTS from "../data/Products";
import { SHOP_NAME } from "../data/siteConfig";
import { formatPrice } from "../utils/formatPrice";
import { openWhatsApp } from "../utils/whatsapp";
import { getColorOptions } from "../utils/colors";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  selectCartItems,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";
import { showToast } from "../features/toast/toastSlice";

const emptyDetails = { name: "", phone: "", address: "", note: "" };
const inputClass =
  "w-full rounded-lg border border-[#e5e2eb] bg-[#fdfcff] px-4 py-2.5 text-sm text-[#25252c] outline-none transition placeholder:text-[#a19ba8] focus:border-[#7349b5] focus:ring-2 focus:ring-[#7349b5]/20";

const CartModal = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector(selectCartItems); // [{ id, quantity }]

  // Do steps: "cart" (items dekhna) aur "checkout" (details bhar ke WhatsApp)
  const [step, setStep] = useState("cart");
  const [details, setDetails] = useState(emptyDetails);
  const [errors, setErrors] = useState({});

  // Cart ki id se poora product dhoondo (title, price, image ke liye).
  // color = cart line ka apna color, option = us color ka naam/image.
  // Edge case: agar saved id ka product data se hat chuka ho to usay chhor do.
  const detailedItems = cartItems
    .map((cartItem) => {
      const product = PRODUCTS.find((p) => p.id === cartItem.id);
      if (!product) return null;

      const color = cartItem.color ?? "";
      const options = getColorOptions(product);
      const option = options.find((o) => o.hex === color) ?? options[0];

      return { product, option, color, quantity: cartItem.quantity };
    })
    .filter(Boolean);

  const total = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const handleClose = () => {
    setStep("cart");
    setErrors({});
    onClose();
  };

  const handleDetailsChange = (event) => {
    const { name, value } = event.target;
    setDetails({ ...details, [name]: value });
  };

  const validate = () => {
    const newErrors = {};
    if (details.name.trim().length < 2) {
      newErrors.name = "Please enter your name.";
    }
    // Phone: kam az kam 7 ginti ke digits (spaces/+ ko ginti mein nahi gintay)
    if (details.phone.replace(/\D/g, "").length < 7) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    if (details.address.trim().length < 5) {
      newErrors.address = "Please enter your delivery address.";
    }
    return newErrors;
  };

  const handleSendOrder = (event) => {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Cart se WhatsApp ka message banao
    const itemLines = detailedItems.map(
      ({ product, option, quantity }, index) =>
        `${index + 1}. ${product.title}${option.name ? ` (${option.name})` : ""} x${quantity} - ${formatPrice(product.price * quantity)}`,
    );

    const lines = [
      `*New order - ${SHOP_NAME}*`,
      "",
      `Name: ${details.name.trim()}`,
      `Phone: ${details.phone.trim()}`,
      `Address: ${details.address.trim()}`,
      "",
      "*Items*",
      ...itemLines,
      "",
      `*Total: ${formatPrice(total)}*`,
    ];
    if (details.note.trim()) {
      lines.push("", `Note: ${details.note.trim()}`);
    }

    openWhatsApp(lines.join("\n"));
    dispatch(
      showToast("WhatsApp opened. Press Send there to place your order."),
    );
    // Cart jaan bujh kar clear nahi karte: order tab hi jata hai jab customer WhatsApp mein Send dabaye
  };

  // ---------- Step 2: Checkout ----------
  if (step === "checkout" && detailedItems.length > 0) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={handleClose}
        title="Checkout"
        maxWidth="max-w-lg"
        note="Your order opens in WhatsApp and is placed when you press Send there."
      >
        <button
          type="button"
          onClick={() => setStep("cart")}
          className="mb-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#7349b5] hover:underline"
        >
          <ArrowLeft size={14} />
          Back to bag
        </button>

        {/* Chhota summary */}
        <div className="rounded-xl bg-[#f7f5fa] p-4 text-sm text-[#25252c]">
          {detailedItems.map(({ product, option, color, quantity }) => (
            <div
              key={`${product.id}-${color}`}
              className="flex justify-between gap-4 py-0.5"
            >
              <span className="truncate">
                {product.title}
                {option.name ? ` (${option.name})` : ""} x{quantity}
              </span>
              <span className="shrink-0 font-medium">
                {formatPrice(product.price * quantity)}
              </span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-[#e5e2eb] pt-2 font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        <form onSubmit={handleSendOrder} noValidate className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#25252c]">
              Full name
            </label>
            <input
              name="name"
              value={details.name}
              onChange={handleDetailsChange}
              autoComplete="name"
              placeholder="Your name"
              className={inputClass}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#25252c]">
              Phone number
            </label>
            <input
              name="phone"
              type="tel"
              value={details.phone}
              onChange={handleDetailsChange}
              autoComplete="tel"
              placeholder="07123 456789"
              className={inputClass}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#25252c]">
              Delivery address
            </label>
            <textarea
              name="address"
              rows={3}
              value={details.address}
              onChange={handleDetailsChange}
              autoComplete="street-address"
              placeholder="House number, street, city, postcode"
              className={`${inputClass} resize-y`}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-600">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#25252c]">
              Note (optional)
            </label>
            <input
              name="note"
              value={details.note}
              onChange={handleDetailsChange}
              placeholder="Colour, delivery time, anything else"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#7349b5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5f3a98]"
          >
            <MessageCircle size={16} />
            Send order on WhatsApp
          </button>
        </form>
      </Modal>
    );
  }

  // ---------- Step 1: Bag ----------
  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Your bag">
      {detailedItems.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="A little room for something good."
          text="Your bag is empty. Let's find your next upgrade."
        >
          <Link
            to="/shop"
            onClick={handleClose}
            className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-5 py-3 text-xs font-semibold text-[#25252c] transition hover:-translate-y-0.5 hover:bg-[#f5f3f8]"
          >
            Explore the shop
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </EmptyState>
      ) : (
        <>
          <ul className="divide-y divide-[#ece8f2]">
            {detailedItems.map(({ product, option, color, quantity }) => (
              <li
                key={`${product.id}-${color}`}
                className="flex items-center gap-4 py-4"
              >
                <img
                  src={option.image}
                  alt={product.title}
                  className="h-16 w-16 rounded-lg bg-[#f5f5f7] object-contain p-1"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#25252c]">
                    {product.title}
                  </p>
                  <p className="text-xs text-[#77717e]">
                    {formatPrice(product.price)} each
                  </p>
                  {option.hex && (
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#77717e]">
                      <span
                        style={{ backgroundColor: option.hex }}
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                      />
                      {option.name}
                    </p>
                  )}

                  {/* Quantity - 1 + */}
                  <div className="mt-2 inline-flex items-center gap-3 rounded-lg border border-[#e5e2eb] px-2 py-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => dispatch(decreaseQuantity({ id: product.id, color }))}
                      className="cursor-pointer text-[#25252c] hover:text-[#7349b5]"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="min-w-4 text-center text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => dispatch(increaseQuantity({ id: product.id, color }))}
                      className="cursor-pointer text-[#25252c] hover:text-[#7349b5]"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className="text-sm font-bold text-[#25252c]">
                    {formatPrice(product.price * quantity)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${product.title}`}
                    onClick={() => dispatch(removeFromCart({ id: product.id, color }))}
                    className="cursor-pointer text-[#a19ba8] hover:text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Total + buttons */}
          <div className="mt-4 border-t border-[#ece8f2] pt-4">
            <div className="flex items-center justify-between text-base font-bold text-[#25252c]">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => dispatch(clearCart())}
                className="cursor-pointer rounded-lg border border-[#e5e2eb] px-4 py-2.5 text-xs font-semibold text-[#25252c] hover:bg-[#f5f3f8]"
              >
                Clear bag
              </button>
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="flex-1 cursor-pointer rounded-lg bg-[#7349b5] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5f3a98]"
              >
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </Modal>
  );
};

export default CartModal;