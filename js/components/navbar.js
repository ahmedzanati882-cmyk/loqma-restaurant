window.LOQMA = window.LOQMA || {};

window.LOQMA.navbar = (function () {
  let mobileMenu = null;

  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add("open");
    mobileMenu.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function init() {
    const header = document.getElementById("header");
    mobileMenu = document.getElementById("mobileMenu");
    const mobileToggle = document.getElementById("mobileToggle");
    const mobileClose = document.getElementById("mobileClose");
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    if (mobileToggle) {
      mobileToggle.addEventListener("click", openMobileMenu);
    }

    if (mobileClose) {
      mobileClose.addEventListener("click", closeMobileMenu);
    }

    document.querySelectorAll(".mobile-link").forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });
    window.addEventListener("scroll", function () {
      if (header) {
        if (window.scrollY > 40) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      }

      let current = "home";
      sections.forEach(function (sec) {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          current = sec.getAttribute("id");
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
          link.classList.add("active");
        }
      });
    });
  }

  return {
    init: init,
    closeMobileMenu: closeMobileMenu
  };
})();