window.LOQMA = window.LOQMA || {};

window.LOQMA.menu = (function () {
  let activeCategory = "الكل";
  let searchQuery = "";
  let popularGrid = null;
  let categoryTabs = null;
  let menuGrid = null;
  let menuSearch = null;

  function renderPopular() {
    if (!popularGrid) return;
    const popularItems = window.LOQMA.menuItems.filter(function (item) {
      return item.popular;
    });
    popularGrid.innerHTML = popularItems
      .map(window.LOQMA.components.createDishCard)
      .join("");
  }

  function renderCategoryTabs() {
    if (!categoryTabs) return;
    categoryTabs.innerHTML = window.LOQMA.categories
      .map(function (cat) {
        const isActive = cat === activeCategory;
        return `
          <button
            type="button"
            class="cat-tab ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive}"
            data-category="${cat}"
          >${cat}</button>
        `;
      })
      .join("");
  }function renderMenu() {
    if (!menuGrid) return;
    const q = searchQuery.trim().toLowerCase();
    const filtered = window.LOQMA.menuItems.filter(function (item) {
      const matchCat = activeCategory === "الكل" || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div class="empty-menu">
          <p style="font-size:1.08rem; font-weight:700; margin-bottom:8px;">لم نعثر على وجبات مطابقة لبحثك</p>
          <p style="font-size:0.9rem;">جرّب البحث بكلمة أخرى أو اختر «الكل» لاستعراض كافة الأطباق.</p>
        </div>
      `;
      return;
    }

    menuGrid.innerHTML = filtered
      .map(window.LOQMA.components.createDishCard)
      .join("");
  }

  function setCategory(cat) {
    activeCategory = cat;
    renderCategoryTabs();
    renderMenu();
  }

  function handleAddClick(e) {
    const addBtn = e.target.closest("[data-add-id]");
    if (!addBtn) return;
    const id = Number(addBtn.getAttribute("data-add-id"));
    window.LOQMA.cart.addToCart(id);
  }function init() {
    popularGrid = document.getElementById("popularGrid");
    categoryTabs = document.getElementById("categoryTabs");
    menuGrid = document.getElementById("menuGrid");
    menuSearch = document.getElementById("menuSearch");

    if (categoryTabs) {
      categoryTabs.addEventListener("click", function (e) {
        const tabBtn = e.target.closest("[data-category]");
        if (!tabBtn) return;
        setCategory(tabBtn.getAttribute("data-category"));
      });
    }

    if (menuSearch) {
      menuSearch.addEventListener("input", function (e) {
        searchQuery = e.target.value;
        renderMenu();
      });
    }

    if (popularGrid) {
      popularGrid.addEventListener("click", handleAddClick);
    }

    if (menuGrid) {
      menuGrid.addEventListener("click", handleAddClick);
    }

    document.querySelectorAll("[data-footer-category]").forEach(function (link) {
      link.addEventListener("click", function () {
        const cat = link.getAttribute("data-footer-category");
        if (cat) {
          setCategory(cat);
        }
      });
    });

    renderPopular();
    renderCategoryTabs();
    renderMenu();
  }

  return {
    init: init,
    setCategory: setCategory,
    renderPopular: renderPopular,
    renderMenu: renderMenu
  };
})();