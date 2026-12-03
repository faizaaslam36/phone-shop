export const formatPrice = (amount) => {
  if (typeof amount !== "number") return "";

  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
};