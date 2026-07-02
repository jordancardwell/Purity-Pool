import { ProductCard } from "./components/ProductCard.js";
import { ProductFilter, categories } from "./components/ProductFilter.js";

const main = document.querySelector("#main");
const shell = document.querySelector("#site-shell");
const footer = document.querySelector("#site-footer");
const structuredData = document.querySelector("#structured-data");
const products = await fetch("data/products.json").then(response => response.json());

const categoryContent = {
  "Scoops & Rakes": ["Scoops & Rakes", "Professional frames. Purpose-built bags. No economy line.", "From the compact Spa Scoop to the 24-inch Gator, each frame is shaped for clean handling, low drag and long service life."],
  "Pull Rakes": ["Pull Rakes", "Cover serious water with fewer passes.", "Wide, easy-pulling tools for seasonal cleanups, ponds, fountains and commercial pools."],
  "Replacement Parts": ["Replacement Parts", "Rebuild the tool. Keep the good frame working.", "FENIX, Phantom and Catch-22 parts make worn edges, bags and handles simple to replace."],
  "Stain Removers": ["Stain Removers", "Put acid on the stain—not through the whole pool.", "Professional systems for isolated spots, large stains and full underwater acid washing."],
  "Tile Scrubbers": ["Tile Scrubbers", "Reach the line, the corners and under the deck.", "Replaceable, soap-dispensing pads in multiple grades make detail work faster."],
  "Skimmer Accessories": ["Skimmer Accessories", "Small inventions that make skimming work better.", "Simple, durable upgrades for debris control and effective surface action at low suction."]
};

function Header() {
  return `
    <div class="utility-bar">
      <div class="container utility-bar__inner">
        <span>American made since 1961</span>
        <div><a href="tel:18002571961">800-257-1961</a><a href="mailto:info@puritypool.com">info@puritypool.com</a></div>
      </div>
    </div>
    <header class="site-header">
      <div class="container site-header__inner">
        <a href="./" class="brand route-link" aria-label="Purity Pool home"><img src="assets/logo-catalog.png" alt="Purity Pool" /></a>
        <button class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span><span class="sr-only">Menu</span></button>
        <nav id="main-nav" class="main-nav" aria-label="Main navigation">
          <a class="route-link" href="./">Home</a>
          <a class="route-link" href="?page=about">Our Story</a>
          <a class="route-link" href="?page=catalog">Catalog</a>
          <a class="route-link" href="?page=categories">Categories</a>
          <a class="route-link" href="?category=Replacement%20Parts">Replacement Parts</a>
          <a class="route-link nav-contact" href="?page=contact">Contact</a>
        </nav>
      </div>
    </header>`;
}

function Footer() {
  return `
    <section class="contact-band">
      <div class="container contact-band__inner">
        <div><span class="eyebrow">Talk with the people who make the tools</span><h2>Need help finding a product or part?</h2></div>
        <div class="contact-band__actions"><a class="button button--light" href="tel:18002571961">Call 800-257-1961</a><a class="button button--outline-light" href="mailto:info@puritypool.com">Email our team</a></div>
      </div>
    </section>
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__brand"><img src="assets/logo-catalog.png" alt="Purity Pool" /><p>Professional-quality pool tools designed and manufactured by a family business in Northern California.</p></div>
        <div><h3>Explore</h3><a class="route-link" href="?page=catalog">Digital Catalog</a><a class="route-link" href="?page=categories">Product Categories</a><a class="route-link" href="?page=about">Company History</a></div>
        <div><h3>Contact</h3><a href="tel:18002571961">800-257-1961</a><a href="mailto:info@puritypool.com">info@puritypool.com</a><span>Mon–Fri · 9–5 Pacific</span></div>
      </div>
      <div class="container footer__bottom"><span>© ${new Date().getFullYear()} Purity Pool, Inc.</span><span>Often imitated but never equaled.</span></div>
    </footer>`;
}

function Home() {
  const featured = products.filter(product => product.featured).slice(0, 6);
  return `
    <section class="hero">
      <div class="hero__water" aria-hidden="true"></div>
      <div class="container hero__grid">
        <div class="hero__copy">
          <span class="eyebrow eyebrow--gold">Family owned · Northern California</span>
          <h1>Durability<br /><em>by Design.</em></h1>
          <p>Professional-quality pool tools, made in America by a family business that has never stopped improving the work.</p>
          <div class="button-row"><a class="button route-link" href="?page=catalog">Browse the Catalog</a><a class="button button--outline route-link" href="?page=categories">View Categories</a></div>
          <a class="hero__contact route-link" href="?page=contact">Contact Purity Pool <span>→</span></a>
        </div>
        <div class="hero__visual">
          <div class="hero__stamp"><strong>1961</strong><span>Made in America</span></div>
          <img class="hero__product" src="assets/images/red-baron.webp" alt="Red Baron professional pool rake" />
          <div class="hero__caption"><span>Flagship tool</span><strong>Red Baron</strong><small>20-inch professional frame</small></div>
        </div>
      </div>
    </section>

    <section class="trust-strip" aria-label="Company values">
      <div class="container trust-strip__grid">
        <div><strong>63+ years</strong><span>Family owned</span></div>
        <div><strong>Northern California</strong><span>American manufactured</span></div>
        <div><strong>No economy line</strong><span>Professional quality</span></div>
        <div><strong>Rebuildable</strong><span>Parts for a longer life</span></div>
      </div>
    </section>

    <section class="section heritage-intro">
      <div class="container split-heading">
        <div><span class="eyebrow">A working legacy</span><h2>Built by pool people,<br />for pool people.</h2></div>
        <div><p class="lead">In 1951, Dick Gross began cleaning an all-tile pool in Santa Monica. Ten years later, he founded Purity Pool Service—and started making the tools he wished existed.</p><a class="text-link route-link" href="?page=about">Read the family story <span>→</span></a></div>
      </div>
    </section>

    <section class="section section--mist">
      <div class="container section-heading"><div><span class="eyebrow">From the catalog</span><h2>Tools with a job to do.</h2></div><a class="text-link route-link" href="?page=catalog">See all ${products.length} product families <span>→</span></a></div>
      <div class="container product-grid">${featured.map(ProductCard).join("")}</div>
    </section>

    <section class="section category-feature">
      <div class="container">
        <div class="section-heading"><div><span class="eyebrow">Find your tool</span><h2>Shop by product family.</h2></div></div>
        <div class="family-grid">
          ${categories.slice(1).map((category, index) => {
            const count = products.filter(product => product.category === category).length;
            return `<a class="family-card route-link family-card--${index + 1}" href="?category=${encodeURIComponent(category)}"><span>0${index + 1}</span><div><h3>${category}</h3><p>${count} product ${count === 1 ? "family" : "families"}</p></div><b aria-hidden="true">↗</b></a>`;
          }).join("")}
        </div>
      </div>
    </section>

    <section class="section quote-section">
      <div class="container quote-section__inner"><span class="quote-mark">“</span><blockquote>Often imitated<br />but never equaled.</blockquote><div><strong>Made in America since 1961</strong><p>Thoughtful materials. Repairable systems. Tools designed to earn their place on the truck.</p></div></div>
    </section>`;
}

function About() {
  return `
    ${PageHero("Our Story", "One service professional’s search for a better tool became a family manufacturing legacy.", "Since 1961")}
    <section class="section story-section">
      <div class="container story-grid">
        <figure class="heritage-photo"><img src="assets/images/cover-heritage.webp" alt="Dick Gross acid-washing a swimming pool circa 1970" /><figcaption>Dick Gross acid-washing a pool, circa 1970.</figcaption></figure>
        <div class="story-copy"><span class="eyebrow">Where it began</span><h2>The work came first.</h2><p class="lead">In 1951, Dick Gross was hired to clean an all-tile pool at the Kabat Kaiser Institute in Santa Monica, California. It launched a life in the pool industry.</p><p>He founded Purity Pool Service in 1961. Unsatisfied with the products available, Dick invented new tools that saved time and lasted longer—practical ideas shaped by the work itself.</p><p>By the mid-1980s, the company had dropped “Service” from its name and focused fully on making durable, efficient tools for the professional pool trade.</p></div>
      </div>
    </section>
    <section class="section section--navy family-story">
      <div class="container family-story__grid"><div class="family-story__intro"><span class="eyebrow eyebrow--gold">A true family business</span><h2>Still designing.<br />Still improving.</h2><figure class="family-photo"><img src="assets/images/purity-pool-team.webp" alt="Purity Pool family team: Kate Hughes, Rich Gross, Julie and founder Dick Gross" /><figcaption>The Purity Pool family team</figcaption></figure></div><div><p>Purity Pool is led by Dick’s son Rich Gross, President and General Manager; daughter Kate Hughes, Operations Manager; and wife Julie, Business Manager.</p><p>Dick remains passionately involved in product development—still testing, adjusting and asking how a tool can work better.</p><div class="names"><span><b>Rich Gross</b>President & General Manager</span><span><b>Kate Hughes</b>Operations Manager</span><span><b>Julie</b>Business Manager</span><span><b>Dick Gross</b>Founder & Product Development</span></div></div></div>
    </section>
    <section class="section timeline-section"><div class="container"><span class="eyebrow">Built over generations</span><div class="timeline"><div><b>1951</b><p>Dick Gross begins his career in the pool industry.</p></div><div><b>1961</b><p>Purity Pool Service is founded.</p></div><div><b>1971</b><p>The first turned-edge pool net becomes the Ultra-Lite lineage.</p></div><div><b>Mid-1980s</b><p>Purity Pool shifts completely to manufacturing professional tools.</p></div><div><b>Today</b><p>The family manufactures in Northern California.</p></div></div></div></section>`;
}

function Catalog() {
  return `
    ${PageHero("Digital Catalog", "Search by product, application, bag material or the order code already on your list.", `${products.length} product families`)}
    <section class="section catalog-section"><div class="container">${ProductFilter()}<div class="results-bar"><p id="result-count">Showing all products</p><span>Catalog specifications · 2023 edition</span></div><div id="catalog-grid" class="product-grid product-grid--catalog">${products.map(ProductCard).join("")}</div><div id="empty-state" class="empty-state" hidden><h2>No products found.</h2><p>Try a broader category or check the order code.</p></div></div></section>`;
}

function Categories() {
  return `
    ${PageHero("Product Categories", "From everyday route work to big commercial cleanups, start with the job in front of you.", "Purpose-built tools")}
    <section class="section category-list"><div class="container">
      ${categories.slice(1).map((category, index) => {
        const matches = products.filter(product => product.category === category);
        const image = matches[0]?.image;
        return `<a class="category-row route-link" href="?category=${encodeURIComponent(category)}"><span class="category-row__number">0${index + 1}</span><div class="category-row__image"><img src="${image}" alt="" loading="lazy" /></div><div><h2>${category}</h2><p>${categoryContent[category][2]}</p><small>${matches.length} product ${matches.length === 1 ? "family" : "families"}</small></div><b aria-hidden="true">→</b></a>`;
      }).join("")}
    </div></section>`;
}

function CategoryPage(category) {
  const content = categoryContent[category] || [category, "Professional pool tools.", "Browse the Purity Pool catalog."];
  const matches = products.filter(product => product.category === category);
  return `
    ${PageHero(content[0], content[1], `${matches.length} product ${matches.length === 1 ? "family" : "families"}`)}
    <section class="section"><div class="container"><div class="category-lead"><p class="lead">${content[2]}</p><a class="text-link route-link" href="?page=catalog">Search the full catalog <span>→</span></a></div><div class="product-grid">${matches.map(ProductCard).join("")}</div></div></section>`;
}

function ProductDetail(product) {
  const related = products.filter(item => item.category === product.category && item.slug !== product.slug).slice(0, 3);
  return `
    <nav class="breadcrumbs container" aria-label="Breadcrumb"><a class="route-link" href="./">Home</a><span>/</span><a class="route-link" href="?category=${encodeURIComponent(product.category)}">${product.category}</a><span>/</span><span>${product.name}</span></nav>
    <article class="product-detail">
      <section class="container product-detail__hero">
        <div class="product-detail__image"><span>${product.category}</span><img src="${product.image}" alt="${product.name} pool tool" /></div>
        <div class="product-detail__copy"><span class="eyebrow">Purity Pool original</span><h1>${product.name}</h1><p class="product-detail__tagline">${product.tagline}</p><p>${product.description}</p>${product.frame ? `<div class="spec-callout"><span>Frame / size</span><strong>${product.frame}</strong></div>` : ""}<div class="app-tags">${product.applications.map(value => `<span>${value}</span>`).join("")}</div><div class="button-row"><a class="button route-link" href="?page=contact&subject=${encodeURIComponent(product.name)}">Ask about this product</a><a class="button button--outline-dark" href="tel:18002571961">800-257-1961</a></div></div>
      </section>
      <section class="section section--mist"><div class="container options-layout"><div><span class="eyebrow">Available configurations</span><h2>Choose the bag<br />for the work.</h2><p>Order codes identify the exact frame-and-bag configuration. Use them when requesting availability from Purity Pool or a dealer.</p>${product.replacementNote ? `<div class="renew-note"><strong>Replacement / ReNew note</strong><p>${product.replacementNote}</p></div>` : ""}</div><div class="options-table" role="table" aria-label="${product.name} configurations"><div class="options-table__head" role="row"><span>Bag / item</span><span>Depth / detail</span><span>Order code</span></div>${product.options.map(option => `<div class="options-table__row" role="row"><strong>${option.bag}</strong><span>${option.depth}</span><code>${option.code}</code></div>`).join("")}</div></div></section>
      ${related.length ? `<section class="section"><div class="container section-heading"><div><span class="eyebrow">Keep exploring</span><h2>Related tools.</h2></div></div><div class="container product-grid">${related.map(ProductCard).join("")}</div></section>` : ""}
    </article>`;
}

function Contact() {
  const params = new URLSearchParams(location.search);
  const subject = params.get("subject");
  return `
    ${PageHero("Contact Purity Pool", "Questions about a tool, order code or replacement part? You’ll reach the family and team who make them.", "We know our tools")}
    <section class="section"><div class="container contact-grid">
      <div class="contact-details"><span class="eyebrow">Northern California</span><h2>Let’s find the right tool.</h2><p>Purity Pool does not offer online checkout yet. Contact the team for product guidance, availability and dealer information.</p><a href="tel:18002571961"><span>Call toll-free</span><strong>800-257-1961</strong></a><a href="mailto:info@puritypool.com"><span>Email</span><strong>info@puritypool.com</strong></a><div class="hours"><b>Office hours</b><span>Monday–Friday, 9–5 Pacific</span></div></div>
      <form class="inquiry-card" action="mailto:info@puritypool.com" method="post" enctype="text/plain"><h2>Product inquiry</h2><p>Your email app will open with these details ready to send.</p><label>Name<input name="name" autocomplete="name" required /></label><label>Email<input type="email" name="email" autocomplete="email" required /></label><label>Product or order code<input name="product" value="${subject || ""}" placeholder="Example: Red Baron / RBTD" /></label><label>How can we help?<textarea name="message" rows="5" required></textarea></label><button class="button" type="submit">Email Purity Pool</button></form>
    </div></section>`;
}

function PageHero(title, copy, eyebrow) {
  return `<section class="page-hero"><div class="page-hero__rings" aria-hidden="true"></div><div class="container"><span class="eyebrow eyebrow--gold">${eyebrow}</span><h1>${title}</h1><p>${copy}</p></div></section>`;
}

function setupCatalogFilters() {
  const form = document.querySelector("#catalog-tools");
  if (!form) return;
  const search = form.querySelector("#product-search");
  const category = form.querySelector("#category-filter");
  const bag = form.querySelector("#bag-filter");
  const use = form.querySelector("#use-filter");
  const grid = document.querySelector("#catalog-grid");
  const count = document.querySelector("#result-count");
  const empty = document.querySelector("#empty-state");

  const update = () => {
    const query = search.value.trim().toLowerCase();
    const filtered = products.filter(product => {
      const haystack = [product.name, product.category, product.description, ...product.options.flatMap(option => [option.bag, option.code])].join(" ").toLowerCase();
      return (!query || haystack.includes(query)) &&
        (category.value === "All Products" || product.category === category.value) &&
        (bag.value === "All Bag Types" || product.options.some(option => option.bag === bag.value)) &&
        (use.value === "All Uses" || product.applications.includes(use.value));
    });
    grid.innerHTML = filtered.map(ProductCard).join("");
    count.textContent = `${filtered.length} product ${filtered.length === 1 ? "family" : "families"}`;
    empty.hidden = filtered.length !== 0;
    bindRouteLinks();
  };

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("reset", () => requestAnimationFrame(update));
}

function bindRouteLinks() {
  document.querySelectorAll("a.route-link").forEach(link => {
    if (link.dataset.bound) return;
    link.dataset.bound = "true";
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      history.pushState({}, "", link.getAttribute("href"));
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function setMetadata(title, description, product) {
  document.title = `${title} | Purity Pool`;
  document.querySelector('meta[name="description"]').content = description;
  const base = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Purity Pool, Inc.",
    "url": "https://www.puritypool.com",
    "foundingDate": "1961",
    "telephone": "+1-800-257-1961",
    "email": "info@puritypool.com",
    "description": "Family-owned American manufacturer of professional-quality pool tools."
  };
  structuredData.textContent = JSON.stringify(product ? [base, {"@context":"https://schema.org","@type":"Product","name":product.name,"description":product.description,"image":product.image,"brand":{"@type":"Brand","name":"Purity Pool"},"sku":product.options[0]?.code}] : base);
}

function render() {
  const params = new URLSearchParams(location.search);
  const page = params.get("page");
  const category = params.get("category");
  const slug = params.get("product");
  const product = products.find(item => item.slug === slug);
  shell.innerHTML = Header();
  footer.innerHTML = Footer();

  if (product) {
    main.innerHTML = ProductDetail(product);
    setMetadata(product.name, product.description, product);
  } else if (category) {
    main.innerHTML = CategoryPage(category);
    setMetadata(category, categoryContent[category]?.[2] || "Browse Purity Pool products.");
  } else if (page === "about") {
    main.innerHTML = About();
    setMetadata("Our Story", "The family history of Purity Pool, an American pool-tool manufacturer founded by Dick Gross in 1961.");
  } else if (page === "catalog") {
    main.innerHTML = Catalog();
    setMetadata("Digital Catalog", "Search professional pool tools, replacement parts and order codes from Purity Pool.");
  } else if (page === "categories") {
    main.innerHTML = Categories();
    setMetadata("Product Categories", "Browse Purity Pool scoops, rakes, replacement parts, stain removers and skimmer tools.");
  } else if (page === "contact") {
    main.innerHTML = Contact();
    setMetadata("Contact", "Contact Purity Pool for product help, order-code questions and dealer information.");
  } else {
    main.innerHTML = Home();
    setMetadata("Durability by Design", "Professional-quality American-made pool tools from a family manufacturer founded in 1961.");
  }

  setupCatalogFilters();
  bindRouteLinks();
  const menu = document.querySelector("#menu-toggle");
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    document.querySelector("#main-nav").classList.toggle("is-open", !open);
  });
}

window.addEventListener("popstate", render);
render();
