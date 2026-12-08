window.LOQMA = window.LOQMA || {};

window.LOQMA.animations = (function () {
  function init() {
    const revealEls = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
      return;
    }const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  return {
    init: init
  };
})();