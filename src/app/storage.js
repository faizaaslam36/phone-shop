// localStorage se data parhna aur likhna.
// Page refresh par Redux ki state khatam ho jati hai, isliye hum cart/wishlist
// ko browser mein save karte hain aur app shuru hone par wapas load karte hain.

const STORAGE_KEY = "phoneShopState";

// App start par ek baar chalta hai: saved data wapas do (ya undefined)
export const loadState = () => {
  try {
    const savedText = localStorage.getItem(STORAGE_KEY);
    if (savedText === null) return undefined; // pehli dafa: kuch saved nahi
    return JSON.parse(savedText);
  } catch {
    // localStorage band ho ya data kharab ho, to app crash nahi hona chahiye
    return undefined;
  }
};

// Jab bhi store badle, ye chalta hai
export const saveState = (state) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // save na ho saka to koi baat nahi, app chalta rahe
  }
};