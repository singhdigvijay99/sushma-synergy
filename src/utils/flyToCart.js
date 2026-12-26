export const flyToCart = (imgElement) => {
  const cart = document.querySelector(".cart-icon");

  if (!imgElement || !cart) return;

  const imgRect = imgElement.getBoundingClientRect();
  const cartRect = cart.getBoundingClientRect();

  const clone = imgElement.cloneNode(true);

  clone.style.position = "fixed";
  clone.style.top = imgRect.top + "px";
  clone.style.left = imgRect.left + "px";
  clone.style.width = imgRect.width + "px";
  clone.style.height = imgRect.height + "px";
  clone.style.zIndex = "9999";
  clone.style.transition = "all 0.8s cubic-bezier(0.65, -0.2, 0.25, 1.2)";
  clone.style.pointerEvents = "none";

  document.body.appendChild(clone);

  // 🔥 MOVE TO CART
  setTimeout(() => {
    clone.style.top = cartRect.top + "px";
    clone.style.left = cartRect.left + "px";
    clone.style.width = "30px";
    clone.style.height = "30px";
    clone.style.opacity = "0.5";
  }, 50);

  // REMOVE AFTER ANIMATION
  setTimeout(() => {
    document.body.removeChild(clone);
  }, 900);
};