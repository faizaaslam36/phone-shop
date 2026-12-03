import { useAppDispatch } from "./hooks";
import { addToCart } from "../features/cart/cartSlice";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";
import { showToast } from "../features/toast/toastSlice";
import { getColorOptions } from "../utils/colors";

// Custom hook: "cart mein daalo" aur "wishlist toggle karo" ka kaam ek hi jagah.
// ProductCard, ProductDetails aur WishlistModal teeno yahi use karte hain,
// is liye code teen jagah copy nahi karna parta.
const useShopActions = () => {
  const dispatch = useAppDispatch();

  // colorHex = jo color customer ne chuna (nahi diya to pehla color)
  const addProductToCart = (product, colorHex = "") => {
    const options = getColorOptions(product);
    const option = options.find((o) => o.hex === colorHex) ?? options[0];
    const label = option.name ? `${product.title} (${option.name})` : product.title;

    dispatch(addToCart({ id: product.id, color: option.hex }));
    dispatch(showToast(`${label} added to your bag`));
  };

  // isSaved = ye product pehle se wishlist mein hai ya nahi
  const toggleProductWishlist = (product, isSaved) => {
    dispatch(toggleWishlist(product.id));
    dispatch(
      showToast(
        isSaved
          ? `${product.title} removed from your wishlist`
          : `${product.title} saved to your wishlist`,
      ),
    );

  };

  return { addProductToCart, toggleProductWishlist };
};

export default useShopActions;