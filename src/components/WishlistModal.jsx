import { Heart, ShoppingBag } from "lucide-react";
import Modal from "./Modal";
import EmptyState from "./EmptyState";
import PRODUCTS from "../data/Products";
import { formatPrice } from "../utils/formatPrice";
import { useAppSelector } from "../app/hooks";
import { selectWishlistIds } from "../features/wishlist/wishlistSlice";
import useShopActions from "../app/useShopActions";

const WishlistModal = ({ isOpen, onClose }) => {
  const wishlistIds = useAppSelector(selectWishlistIds);
  const { addProductToCart, toggleProductWishlist } = useShopActions();

  // ids ko products mein badlo (jo product data mein na mile usay chhor do)
  const savedProducts = wishlistIds
    .map((id) => PRODUCTS.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Your wishlist">
      {savedProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Keep your favorites close."
          text="Tap the heart on any product to save it here."
        />
      ) : (
        <ul className="divide-y divide-[#ece8f2]">
          {savedProducts.map((product) => (
            <li key={product.id} className="flex items-center gap-4 py-4">
              <img
                src={product.image}
                alt={product.title}
                className="h-16 w-16 rounded-lg bg-[#f5f5f7] object-contain p-1"
              />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-[#25252c]">
                  {product.title}
                </p>
                <p className="text-xs text-[#77717e]">
                  {formatPrice(product.price)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => addProductToCart(product)}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#7349b5] px-3 py-2 text-xs font-semibold text-white hover:bg-[#5f3a98]"
              >
                <ShoppingBag size={14} />
                Add to bag
              </button>

              <button
                type="button"
                aria-label={`Remove ${product.title} from wishlist`}
                onClick={() => toggleProductWishlist(product, true)}
                className="cursor-pointer text-[#7349b5]"
              >
                <Heart size={18} fill="currentColor" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
};

export default WishlistModal;