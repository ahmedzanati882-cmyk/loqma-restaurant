document.addEventListener("DOMContentLoaded", function () {
  window.LOQMA.navbar.init();
  window.LOQMA.menu.init();
  window.LOQMA.cart.init();
  window.LOQMA.galleryLightbox.init();
  window.LOQMA.animations.init();
  // إغلاق النوافذ المنبثقة بزر Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      window.LOQMA.cart.closeCart();
      window.LOQMA.galleryLightbox.closeLightbox();
      window.LOQMA.navbar.closeMobileMenu();
    }
  });
});