window.LOQMA = window.LOQMA || {};
window.LOQMA.components = window.LOQMA.components || {};

window.LOQMA.components.createDishCard = function (item) {
  const currency = window.LOQMA.config.currency;
  return `
    <article class="dish-card">
      <div class="dish-img-wrap">
        <img
          src="${item.img}"
          alt="${item.name}"
          loading="lazy"
          onerror="LOQMA.utils.handleImgError(this)"
        />
        <span class="dish-tag">${item.tag || item.category}</span>
      </div>
      <div class="dish-body">
        <h3 class="dish-title">${item.name}</h3>
        <p class="dish-desc">${item.desc}</p>
        <div class="dish-footer">
          <div class="dish-price">${item.price} <small>${currency}</small></div>
          <button type="button" class="btn-add-cart" data-add-id="${item.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            أضف إلى السلة
          </button>
        </div>
      </div>
    </article>
  `;
};