export function clearCartMirror() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem("althea_cart");
    localStorage.removeItem("cart");
  } catch {
    /* quota / navigation privée */
  }
}
