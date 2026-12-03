// Product ke colors ko ek saaf list mein badalta hai:
// [{ hex: "#c5b39c", name: "Beige", image: "/iphone-pro.png" }, ...]
//
// Products.js mein ye OPTIONAL fields daal sakte hain (colors ki tarteeb ke mutabiq):
//   colors:      ["#c5b39c", "#3b3b3d"],
//   colorNames:  ["Desert Titanium", "Black Titanium"],   // nahi diya to hex se andaza lagaya jata hai
//   colorImages: ["/iphone-desert.png", "/iphone-black.png"], // nahi di to product ki main image
const BASIC_COLORS = [
  ["Black", "#1c1c1e"],
  ["Grey", "#6e6e73"],
  ["Silver", "#c8c9cc"],
  ["White", "#f5f5f7"],
  ["Beige", "#d8cdb9"],
  ["Gold", "#d4b483"],
  ["Blue", "#4a6fa5"],
  ["Light Blue", "#a9c4e0"],
  ["Navy", "#1f2a44"],
  ["Green", "#4f7a5c"],
  ["Light Green", "#b5d6c6"],
  ["Teal", "#2f5d62"],
  ["Pink", "#e8b4d0"],
  ["Red", "#c0392b"],
  ["Purple", "#7e57a8"],
  ["Yellow", "#f1e3a8"],
  ["Orange", "#e08a3c"],
  ["Brown", "#8a6a4a"],
];

const hexToRgb = (hex) => {
  const clean = hex.replace("#", "");
  return [0, 2, 4].map((start) => parseInt(clean.slice(start, start + 2), 16));
};

// Hex ke sab se qareeb wale basic color ka naam (sirf andaza)
export const getColorName = (hex) => {
  const [r, g, b] = hexToRgb(hex);
  let bestName = "Colour";
  let bestDistance = Infinity;

  BASIC_COLORS.forEach(([name, basicHex]) => {
    const [br, bg, bb] = hexToRgb(basicHex);
    const distance = (r - br) ** 2 + (g - bg) ** 2 + (b - bb) ** 2;
    if (distance < bestDistance) {
      bestDistance = distance;
      bestName = name;
    }
  });

  return bestName;
};

export const getColorOptions = (product) => {
  const hexList = product.colors ?? [];

  // Product mein koi color nahi => ek khali option (image wahi)
  if (hexList.length === 0) {
    return [{ hex: "", name: "", image: product.image }];
  }

  return hexList.map((hex, index) => ({
    hex,
    name: product.colorNames?.[index] ?? getColorName(hex),
    image: product.colorImages?.[index] ?? product.image,
  }));
};