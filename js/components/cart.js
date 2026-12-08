window.LOQMA = window.LOQMA || {};

window.LOQMA.cart = (function () {
  let cart = [];
  let cartCountBadge = null;
  let cartBackdrop = null;
  let cartDrawer = null;
  let cartItemsContainer = null;
  let cartFooter = null;
  let summaryItemsCount = null;
  let summarySubtotal = null;
  let summaryTotal = null;
  let floatingCartBar = null;
  let floatCount = null;
  let floatTotal = null;

  function loadCart() {
    try {
      const raw = localStorage.getItem(window.LOQMA.config.storageKey);
      cart = raw ? JSON.parse(raw) : [];
    } catch (e) {
      cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(window.LOQMA.config.storageKey, JSON.stringify(cart));
    } catch (e) {
      // تجاهل أخطاء التخزين في حال كانت مساحة التخزين مقيدة
    }
  }

  function addToCart(itemId) {
    const item = window.LOQMA.menuItems.find(function (m) {
      return m.id === itemId;
    });
    if (!item) return;

    const existing = cart.find(function (c) {
      return c.id === itemId;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        img: item.img,
        qty: 1
      });
    }

    saveCart();
    renderCart();

    if (cartCountBadge) {
      cartCountBadge.classList.add("bump");
      setTimeout(function () {
        cartCountBadge.classList.remove("bump");
      }, 250);
    }

    window.LOQMA.utils.showToast('تمت إضافة "' + item.name + '" إلى السلة');
  }

  function updateQty(itemId, delta) {
    const idx = cart.findIndex(function (c) {
      return c.id === itemId;
    });
    if (idx === -1) return;

    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(itemId) {
    cart = cart.filter(function (c) {
      return c.id !== itemId;
    });
    saveCart();
    renderCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
    renderCart();
  }function renderCart() {
    const currency = window.LOQMA.config.currency;
    const totalQty = cart.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
    const totalPrice = cart.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);

    if (cartCountBadge) cartCountBadge.textContent = totalQty;
    if (floatCount) floatCount.textContent = totalQty;
    if (floatTotal) floatTotal.textContent = totalPrice + " " + currency;

    if (floatingCartBar) {
      if (totalQty > 0) {
        floatingCartBar.classList.add("visible");
      } else {
        floatingCartBar.classList.remove("visible");
      }
    }

    if (!cartItemsContainer || !cartFooter) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <h4 style="font-size:1.1rem; color:var(--text-primary); margin-bottom:6px;">سلة المشتريات فارغة</h4>
          <p style="font-size:0.9rem;">أضف وجباتك المفضلة من قائمة الطعام لتجهيز طلبك فورًا.</p>
        </div>
      `;
      cartFooter.style.display = "none";
      return;
    }

    cartFooter.style.display = "block";
    cartItemsContainer.innerHTML = cart
      .map(function (item) {
        return `
          <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" onerror="LOQMA.utils.handleImgError(this)" />
            <div class="cart-item-info">
              <h5>${item.name}</h5>
              <div class="cart-item-price">${item.price * item.qty} ${currency} <small style="color:var(--text-muted); font-weight:500;">(${item.price} للوحدة)</small></div>
            </div>
            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" class="qty-btn" data-qty-id="${item.id}" data-qty-delta="1" aria-label="زيادة الكمية">+</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-qty-id="${item.id}" data-qty-delta="-1" aria-label="تقليل الكمية">−</button>
              </div>
              <button type="button" class="remove-item-btn" data-remove-id="${item.id}">حذف</button>
            </div>
          </div>
        `;
      })
      .join("");

    if (summaryItemsCount) summaryItemsCount.textContent = totalQty + " وجبة";
    if (summarySubtotal) summarySubtotal.textContent = totalPrice + " " + currency;
    if (summaryTotal) summaryTotal.textContent = totalPrice + " " + currency;
  }

  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }function checkoutViaWhatsApp() {
    if (cart.length === 0) {
      window.LOQMA.utils.showToast("أضف وجبة واحدة على الأقل أولًا");
      return;
    }

    const nameEl = document.getElementById("customerName");
    const addressEl = document.getElementById("customerAddress");
    const notesEl = document.getElementById("customerNotes");

    const name = nameEl ? nameEl.value.trim() : "";
    const address = addressEl ? addressEl.value.trim() : "";
    const notes = notesEl ? notesEl.value.trim() : "";

    const cfg = window.LOQMA.config;
    let total = 0;
    const lines = [
      "مرحبًا مطعم *" + cfg.name + "*، أود إتمام الطلب التالي:",
      "-------------------------"
    ];

    cart.forEach(function (item, idx) {
      const lineTotal = item.price * item.qty;
      total += lineTotal;
      lines.push((idx + 1) + ". *" + item.name + "* × " + item.qty + " = " + lineTotal + " " + cfg.currency);
    });

    lines.push("-------------------------");
    lines.push("*الإجمالي المطلوب:* " + total + " " + cfg.currency);

    if (name) lines.push("*الاسم:* " + name);
    if (address) lines.push("*العنوان / الاستلام:* " + address);
    if (notes) lines.push("*ملاحظات:* " + notes);

    lines.push("\nشكرًا لكم!");

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const waUrl = "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodedMessage;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  function init() {
    cartCountBadge = document.getElementById("cartCountBadge");
    cartBackdrop = document.getElementById("cartBackdrop");
    cartDrawer = document.getElementById("cartDrawer");
    cartItemsContainer = document.getElementById("cartItemsContainer");
    cartFooter = document.getElementById("cartFooter");
    summaryItemsCount = document.getElementById("summaryItemsCount");
    summarySubtotal = document.getElementById("summarySubtotal");
    summaryTotal = document.getElementById("summaryTotal");
    floatingCartBar = document.getElementById("floatingCartBar");
    floatCount = document.getElementById("floatCount");
    floatTotal = document.getElementById("floatTotal");

    loadCart();
    renderCart();

    const openCartBtn = document.getElementById("openCartBtn");
    const cartCloseBtn = document.getElementById("cartCloseBtn");
    const clearCartBtn = document.getElementById("clearCartBtn");
    const whatsappCheckoutBtn = document.getElementById("whatsappCheckoutBtn");
    const heroOrderBtn = document.getElementById("heroOrderBtn");

    if (openCartBtn) openCartBtn.addEventListener("click", openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener("click", closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);
    if (clearCartBtn) clearCartBtn.addEventListener("click", clearCart);
    if (whatsappCheckoutBtn) whatsappCheckoutBtn.addEventListener("click", checkoutViaWhatsApp);

    if (floatingCartBar) {
      floatingCartBar.addEventListener("click", openCart);
      floatingCartBar.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openCart();
        }
      });
    }

    if (heroOrderBtn) {
      heroOrderBtn.addEventListener("click", function () {
        if (cart.length > 0) {
          openCart();
        } else {
          const menuSec = document.getElementById("menu");
          if (menuSec) menuSec.scrollIntoView({ behavior: "smooth" });
        }
      });
    }

    if (cartItemsContainer) {
      cartItemsContainer.addEventListener("click", function (e) {
        const qtyBtn = e.target.closest("[data-qty-id]");
        if (qtyBtn) {
          const id = Number(qtyBtn.getAttribute("data-qty-id"));
          const delta = Number(qtyBtn.getAttribute("data-qty-delta"));
          updateQty(id, delta);
          return;
        }

        const removeBtn = e.target.closest("[data-remove-id]");
        if (removeBtn) {
          const id = Number(removeBtn.getAttribute("data-remove-id"));
          removeFromCart(id);
        }
      });
    }
  }

  return {
    init: init,
    addToCart: addToCart,
    updateQty: updateQty,
    removeFromCart: removeFromCart,
    clearCart: clearCart,
    openCart: openCart,
    closeCart: closeCart
  };
})();