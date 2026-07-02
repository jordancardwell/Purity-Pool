export const categories = [
  "All Products",
  "Scoops & Rakes",
  "Pull Rakes",
  "Replacement Parts",
  "Stain Removers",
  "Tile Scrubbers",
  "Skimmer Accessories"
];

export const bagTypes = ["All Bag Types", "Standard", "Tuff Duty", "Rag Bag", "Silt", "Leaf Chaser", "Skimmer"];
export const applications = ["All Uses", "Professional", "Residential", "Commercial"];

export function ProductFilter() {
  return `
    <form class="catalog-tools" id="catalog-tools" role="search" aria-label="Filter products">
      <div class="search-field">
        <label for="product-search">Search products or order codes</label>
        <span aria-hidden="true">⌕</span>
        <input id="product-search" type="search" placeholder="Try Red Baron or RBTD" autocomplete="off" />
      </div>
      <div class="filter-row">
        <label>Category
          <select id="category-filter">
            ${categories.map(value => `<option value="${value}">${value}</option>`).join("")}
          </select>
        </label>
        <label>Bag type
          <select id="bag-filter">
            ${bagTypes.map(value => `<option value="${value}">${value}</option>`).join("")}
          </select>
        </label>
        <label>Best for
          <select id="use-filter">
            ${applications.map(value => `<option value="${value}">${value}</option>`).join("")}
          </select>
        </label>
        <button type="reset" class="button button--quiet">Clear filters</button>
      </div>
    </form>`;
}
