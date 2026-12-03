import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingBag, MessageCircle } from "lucide-react";
import PRODUCTS from "../data/Products";
import { formatPrice } from "../utils/formatPrice";
import { getColorOptions } from "../utils/colors";
import { PLACEHOLDER_IMAGE } from "../utils/placeholder";
import { openWhatsApp } from "../utils/whatsapp";
import { useAppSelector } from "../app/hooks";
import { selectWishlistIds } from "../features/wishlist/wishlistSlice";
import useShopActions from "../app/useShopActions";

// Asli page: product mil chuka hai, ab color select karne ki state yahan hai
const ProductView = ({ product }) => {
  const { addProductToCart, toggleProductWishlist } = useShopActions();
  const wishlistIds = useAppSelector(selectWishlistIds);
  const isSaved = wishlistIds.includes(product.id);

  const colorOptions = getColorOptions(product);

  // Card se aate waqt URL mein ?color=2 ho sakta hai => wohi color pehle se selected
  const [searchParams] = useSearchParams();
  const colorFromUrl = Number(searchParams.get("color"));
  const startIndex =
    Number.isInteger(colorFromUrl) && colorOptions[colorFromUrl]
      ? colorFromUrl
      : 0;

  const [colorIndex, setColorIndex] = useState(startIndex);
  const selectedColor = colorOptions[colorIndex];

  const orderText = selectedColor.name
    ? `${product.title} (${selectedColor.name})`
    : product.title;

  return (
    <section className="bg-white px-5 py-12">
      <div className="mx-auto max-w-[1100px]">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm text-[#77717e] hover:text-[#7349b5]"
        >
          <ArrowLeft size={16} />
          Back to shop
        </Link>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {/* Badi image: jo color chuna, uski image */}
          <div className="flex h-96 items-center justify-center rounded-2xl bg-[#f5f5f7] p-8">
            <img
              key={selectedColor.image}
              src={selectedColor.image}
              alt={orderText}
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = PLACEHOLDER_IMAGE;
              }}
              className="h-72 object-contain"
            />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8c8994]">
              {product.brand} · {product.category}
            </p>
            <h1 className="mt-3 text-3xl font-bold text-[#222126]">
              {product.title}
            </h1>
            <p className="mt-2 text-sm text-[#77717e]">{product.specs}</p>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#25252c]">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-base text-[#a19ba8] line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            {/* Color chooser */}
            {selectedColor.hex && (
              <div className="mt-6">
                <p className="text-sm text-[#25252c]">
                  Colour:{" "}
                  <span className="font-semibold">{selectedColor.name}</span>
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {colorOptions.map((option, index) => (
                    <button
                      key={option.hex}
                      type="button"
                      aria-label={`Colour ${option.name}`}
                      aria-pressed={index === colorIndex}
                      title={option.name}
                      onClick={() => setColorIndex(index)}
                      style={{ backgroundColor: option.hex }}
                      className={`h-9 w-9 cursor-pointer rounded-full border border-black/15 transition ${
                        index === colorIndex
                          ? "ring-2 ring-[#7349b5] ring-offset-2"
                          : "hover:scale-110"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={() => addProductToCart(product, selectedColor.hex)}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#7349b5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5f3a98]"
              >
                <ShoppingBag size={16} />
                Add to bag
              </button>

              <button
                type="button"
                aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                onClick={() => toggleProductWishlist(product, isSaved)}
                className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#e5e2eb] hover:border-[#7349b5]"
              >
                <Heart
                  size={18}
                  fill={isSaved ? "#7349b5" : "none"}
                  className={isSaved ? "text-[#7349b5]" : "text-[#25252c]"}
                />
              </button>
            </div>

            {/* Sirf ye product (chuna hua color) seedha WhatsApp par order karo */}
            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  `Hi! I'd like to order:\n${orderText} - ${formatPrice(product.price)}\n${window.location.href}`,
                )
              }
              className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#7349b5] px-5 py-3 text-sm font-semibold text-[#7349b5] hover:bg-[#f5f3f8]"
            >
              <MessageCircle size={16} />
              Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProductDetails = () => {
  // URL /product/5 mein se "5" nikalta hai. Ye hamesha STRING hota hai,
  // isliye Number() se number banate hain warna === match nahi hoga.
  const { id } = useParams();
  const product = PRODUCTS.find((item) => item.id === Number(id));
  const [searchParams] = useSearchParams();
  const colorParam = searchParams.get("color") ?? "";

  // Edge case: URL mein ghalat id (jaise /product/999)
  if (!product) {
    return (
      <section className="px-5 py-24 text-center">
        <h1 className="text-2xl font-bold text-[#25252c]">Product not found</h1>
        <p className="mt-2 text-sm text-[#77717e]">
          Ye product maujood nahi hai.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block text-sm font-semibold text-[#7349b5] hover:underline"
        >
          Back to shop
        </Link>
      </section>
    );
  }

  // key mein product.id aur ?color= dono: doosre product ya doosre color ke link par
  // aate hi page naye sire se bane aur sahi color select ho
  return <ProductView key={`${product.id}-${colorParam}`} product={product} />;
};

export default ProductDetails;