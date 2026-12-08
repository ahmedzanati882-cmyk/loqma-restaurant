window.LOQMA = window.LOQMA || {};

window.LOQMA.utils = (function () {
  let toastTimer = null;

  function handleImgError(img) {
    if (!img) return;
    img.onerror = null;
    img.src = window.LOQMA.config.fallbackImage;
  }function showToast(msg) {
    const toastEl = document.getElementById("toast");
    const toastMessageEl = document.getElementById("toastMessage");
    if (!toastEl || !toastMessageEl) return;

    toastMessageEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2400);
  }return {
    handleImgError: handleImgError,
    showToast: showToast
  };
})();