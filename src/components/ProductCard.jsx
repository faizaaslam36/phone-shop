import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowRight, Heart } from "lucide-react";
import { formatPrice } from "../utils/formatPrice";
import { useAppSelector } from "../app/hooks";
import { selectWishlistIds } from "../features/wishlist/wishlistSlice";
import useShopActions from "../app/useShopActions";
import { getColorOptions } from "../utils/colors";
import { PLACEHOLDER_IMAGE } from "../utils/placeholder";

const ProductCard = ({ product }) => {
  const { addProductToCart, toggleProductWishlist } = useShopActions();

  // Kaun sa color chuna hua hai (index). Default = pehla
  const colorOptions = getColorOptions(product);
  const [colorIndex, setColorIndex] = useState(0);
  const selectedColor = colorOptions[colorIndex];

  // Kya ye product wishlist mein hai? (heart bhara dikhana hai ya khali)
  const wishlistIds = useAppSelector(selectWishlistIds);
  const isSaved = wishlistIds.includes(product.id);

  return (
    <article className="group">
      {/* relative wrapper: heart button image-link ke SAATH baitha hai, andar nahi
          (link ke andar button/link rakhna invalid HTML hai) */}
      <div className="relative">
        <Link
          to={
            colorIndex > 0
              ? `/product/${product.id}?color=${colorIndex}`
              : `/product/${product.id}`
          }
          aria-label={`View ${product.title}`}
          className="relative flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-[#f5f5f7] p-6"
        >
          {product.badge && (
            <span
              className={`absolute left-3.5 top-3.5 rounded-md px-2.5 py-1 text-[9px] font-bold tracking-wider ${product.badgeColor}`}
            >
              {product.badge}
            </span>
          )}

          <img
            key={selectedColor.image}
            src={selectedColor.image}
            alt={product.title}
            onError={(event) => {
              event.currentTarget.onerror = null; // infinite loop se bachao
              event.currentTarget.src = PLACEHOLDER_IMAGE;
            }}
            className="h-44 object-contain transition-transform duration-300 group-hover:scale-105"
          />

          {/* Hover par neeche se aane wali bar (ab <span>, link nahi) */}
          <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-[#25252c]/90 py-3 text-xs font-semibold text-white transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
            Take a closer look
            <ArrowRight size={14} />
          </span>
        </Link>

        <button
          type="button"
          aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
          onClick={() => toggleProductWishlist(product, isSaved)}
          className="absolute right-3.5 top-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#25252c] shadow-sm transition hover:text-[#7349b5]"
        >
          <Heart
            size={16}
            fill={isSaved ? "#7349b5" : "none"}
            className={isSaved ? "text-[#7349b5]" : ""}
          />
        </button>
      </div>

      {/* Colour dots: click karne par us color ki image dikhti hai */}
      {selectedColor.hex && (
        <div className="mt-3.5 flex items-center gap-1.5">
          {colorOptions.map((option, index) => (
            <button
              key={option.hex}
              type="button"
              aria-label={`Colour ${option.name}`}
              aria-pressed={index === colorIndex}
              title={option.name}
              onClick={() => setColorIndex(index)}
              style={{ backgroundColor: option.hex }}
              className={`h-3.5 w-3.5 cursor-pointer rounded-full border border-black/15 ${
                index === colorIndex ? "ring-1 ring-[#25252c] ring-offset-1" : ""
              }`}
            />
          ))}
        </div>
      )}

      {/* Title & specs */}
      <h3 className="mt-2.5 text-sm font-bold text-[#25252c]">
        {product.title}
      </h3>
      <p className="mt-0.5 text-[11px] text-[#77717e]">{product.specs}</p>

      {/* Price & add button */}
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-[#25252c]">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-[#a19ba8] line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={`Add ${product.title} to cart`}
          onClick={() => addProductToCart(product, selectedColor.hex)}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e5e2eb] text-[#25252c] transition hover:border-[#7349b5] hover:bg-[#7349b5] hover:text-white"
        >
          <Plus size={15} />
        </button>
      </div>
    </article>
  );
};

export default ProductCard;