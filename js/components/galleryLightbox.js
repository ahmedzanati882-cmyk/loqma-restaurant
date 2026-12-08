window.LOQMA = window.LOQMA || {};

window.LOQMA.galleryLightbox = (function () {
  let lightbox = null;
  let lightboxImg = null;
  let lightboxCaption = null;

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }function init() {
    lightbox = document.getElementById("lightbox");
    lightboxImg = document.getElementById("lightboxImg");
    lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    document.querySelectorAll(".gallery-item").forEach(function (item) {
      item.addEventListener("click", function () {
        const img = item.querySelector("img");
        if (!img) return;
        const caption = item.getAttribute("data-caption") || "";
        openLightbox(img.src, img.alt, caption);
      });
    });if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    if (lightbox) {
      lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
          closeLightbox();
        }
      });
    }
  }

  return {
    init: init,
    closeLightbox: closeLightbox
  };
})();