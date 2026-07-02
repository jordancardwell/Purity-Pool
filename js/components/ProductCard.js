export function ProductCard(product) {
  const codes = product.options.map(option => option.code).slice(0, 3);
  const extra = product.options.length - codes.length;

  return `
    <article class="product-card" data-category="${product.category}">
      <a class="product-card__media route-link" href="?product=${product.slug}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name} pool tool" loading="lazy" />
        <span class="product-card__category">${product.category}</span>
      </a>
      <div class="product-card__body">
        <div>
          <h3><a class="route-link" href="?product=${product.slug}">${product.name}</a></h3>
          <p>${product.tagline}</p>
        </div>
        ${product.frame ? `<p class="product-card__frame">${product.frame}</p>` : ""}
        <div class="code-list" aria-label="Order codes">
          ${codes.map(code => `<span>${code}</span>`).join("")}
          ${extra > 0 ? `<span>+${extra} more</span>` : ""}
        </div>
        <a class="text-link route-link" href="?product=${product.slug}">View product <span aria-hidden="true">→</span></a>
      </div>
    </article>`;
}
