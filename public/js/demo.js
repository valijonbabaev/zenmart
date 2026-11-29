(() => {
  "use strict";

  const basePath = location.pathname === "/zenmart" || location.pathname.startsWith("/zenmart/") ? "/zenmart" : "";
  const root = `${basePath}/`;
  const assetRoot = `${basePath}/public/`;
  const paths = {
    home: `${root}index.html`,
    shop: `${root}product/all.html`,
    product: `${root}product/choosenproduct.html`,
    cart: `${root}order/cart.html`,
    checkout: `${root}order/checkout.html`,
    received: `${root}order/received.html`,
    account: `${root}mypage/account.html`,
    login: `${root}other/login.html`,
    signup: `${root}other/signup.html`,
    about: `${root}other/about.html`,
    contact: `${root}other/contact.html`,
  };

  const products = [
    { id: "watch", brand: "Apple", name: "Apple Watch SE GPS, 40 mm Space Grey Aluminum Case", image: "watch.png", category: "Wearables", price: 329, oldPrice: 399, rating: 4.8, reviews: 3014, description: "A bright, comfortable smartwatch for everyday fitness, messages and more." },
    { id: "macbook", brand: "Apple", name: "MacBook Pro 16-inch with Apple M1 Pro chip", image: "macbook_16.png", category: "Computers", price: 2399, oldPrice: 2599, rating: 4.9, reviews: 1288, description: "A powerful laptop with a vivid display, plenty of room for creative work and all-day performance." },
    { id: "headphones", brand: "Beats", name: "Beats Studio Buds wireless earbuds", image: "headphone_big.png", category: "Audio", price: 149, oldPrice: 179, rating: 4.7, reviews: 905, description: "Enjoy your favorite music with clear, comfortable sound wherever you go." },
    { id: "sony-headphones", brand: "Sony", name: "Sony wireless over-ear headphones", image: "sony_headphone.png", category: "Audio", price: 249, oldPrice: 299, rating: 4.7, reviews: 905, description: "Comfortable Sony wireless headphones for focused listening." },
    { id: "television", brand: "LG", name: "LG OLED 55-inch 4K UHD HDR Smart TV", image: "LG-OLED.png", category: "TV & Home Theater", price: 1399, oldPrice: 1699, rating: 4.8, reviews: 712, description: "Rich color and sharp 4K detail make movie nights feel closer to the action." },
    { id: "camera", brand: "Canon", name: "Canon EOS Rebel digital SLR camera kit", image: "canon_camera.png", category: "Cameras", price: 649, oldPrice: 749, rating: 4.6, reviews: 534, description: "A friendly camera kit for capturing travel, family moments and creative projects." },
    { id: "console", brand: "Sony", name: "PlayStation 5 digital game console", image: "sony_playstation.png", category: "Gaming", price: 499, oldPrice: 549, rating: 4.9, reviews: 2104, description: "Fast loading and immersive gameplay for your next favorite game." },
    { id: "vacuum", brand: "Dyson", name: "Dyson cordless vacuum cleaner", image: "dyson.png", category: "Home", price: 599, oldPrice: 699, rating: 4.5, reviews: 322, description: "A lightweight cordless clean-up helper for everyday messes around the home." },
    { id: "laptop", brand: "Acer", name: "Acer Aspire laptop, 15-inch Full HD display", image: "acer_laptop.png", category: "Computers", price: 799, oldPrice: 899, rating: 4.6, reviews: 413, description: "A dependable laptop for school, work and everyday browsing." },
    { id: "macbook-air", brand: "Apple", name: "Apple MacBook Air 13.3-inch with Touch ID", image: "sony_notebook.png", category: "Computers", price: 999, oldPrice: 1199, rating: 4.8, reviews: 3014, description: "A lightweight laptop for everyday work and entertainment." },
    { id: "hp-laptop", brand: "HP", name: "HP 14-inch laptop with Intel Core processor", image: "rolex_laptop.png", category: "Computers", price: 749, oldPrice: 849, rating: 4.7, reviews: 864, description: "A versatile laptop with a bright display and responsive performance." },
    { id: "acer-silver", brand: "Acer", name: "Acer Swift silver notebook", image: "acer_silver.png", category: "Computers", price: 829, oldPrice: 949, rating: 4.6, reviews: 546, description: "A slim silver laptop for focused work wherever you go." },
    { id: "asus-laptop", brand: "ASUS", name: "ASUS notebook for work and play", image: "asus_laptop.png", category: "Computers", price: 899, oldPrice: 999, rating: 4.7, reviews: 732, description: "A capable laptop with a vivid screen and plenty of everyday speed." },
    { id: "nitro-laptop", brand: "Acer", name: "Acer Nitro gaming laptop", image: "nitro_laptop.png", category: "Computers", price: 1199, oldPrice: 1399, rating: 4.8, reviews: 1280, description: "A performance laptop built for games and demanding creative tasks." },
    { id: "sony-notebook", brand: "Sony", name: "Sony notebook with vivid display", image: "sony_laptop.png", category: "Computers", price: 1099, oldPrice: 1249, rating: 4.7, reviews: 628, description: "A portable notebook with a crisp display for work and media." },
    { id: "sony-tv", brand: "Sony", name: "Sony 4K Smart television", image: "SONY-TV.png", category: "TV & Home Theater", price: 1299, oldPrice: 1499, rating: 4.8, reviews: 902, description: "Bring vivid 4K entertainment to your living room." },
    { id: "samsung-tv", brand: "Samsung", name: "Samsung Crystal UHD television", image: "samsung_tv.png", category: "TV & Home Theater", price: 899, oldPrice: 1099, rating: 4.7, reviews: 1102, description: "Enjoy detailed picture quality and easy access to streaming." },
    { id: "tcl-tv", brand: "TCL", name: "TCL 4K home theatre television", image: "tcl.png", category: "TV & Home Theater", price: 599, oldPrice: 749, rating: 4.6, reviews: 682, description: "A large-screen 4K television for shows, films and games." },
    { id: "lg-uhd", brand: "LG", name: 'LG 65-inch 4K UHD HDR LED webOS Smart TV', image: "LG-UHD.png", category: "TV & Home Theater", price: 999, oldPrice: 1199, rating: 4.7, reviews: 812, description: "A bright 65-inch television for films, sports and streaming." },
    { id: "lg-oled", brand: "LG", name: 'LG 55-inch 4K UHD HDR OLED webOS Smart TV', image: "LG-OLED.png", category: "TV & Home Theater", price: 1399, oldPrice: 1699, rating: 4.8, reviews: 918, description: "OLED color and deep contrast bring favorite shows to life." },
    { id: "earphones", brand: "Beats", name: "Beats Studio Buds", image: "headphone_big.png", category: "Audio", price: 179, oldPrice: 229, rating: 4.6, reviews: 804, description: "Comfortable wireless earbuds for focused listening on the go." },
    { id: "on-ear", brand: "JBL", name: "Lightweight on-ear headphones", image: "on-ear.png", category: "Audio", price: 89, oldPrice: 119, rating: 4.5, reviews: 425, description: "Lightweight everyday audio with a comfortable fit." },
    { id: "bluetooth", brand: "JBL", name: "Bluetooth portable speaker", image: "bluetooth_headphones.png", category: "Audio", price: 129, oldPrice: 159, rating: 4.6, reviews: 390, description: "Portable sound for home, travel and outdoor listening." },
    { id: "phone", brand: "Apple", name: "Apple iPhone 11 64GB Smartphone - Black", image: "phone.png", category: "Phones", price: 499, oldPrice: 599, rating: 4.7, reviews: 3014, description: "A reliable iPhone with a bright display and room for your everyday apps." },
    { id: "fitness-headphones", brand: "Beats", name: "Sport wireless headphones", image: "fitness_headphone.png", category: "Audio", price: 149, oldPrice: 179, rating: 4.5, reviews: 362, description: "Wireless headphones made for active days." },
    { id: "smart-home", brand: "iRobot", name: "iRobot Roomba robot vacuum", image: "iRobot.png", category: "Smart Home", price: 399, oldPrice: 499, rating: 4.6, reviews: 527, description: "A smart helper for everyday floor cleaning." },
  ];

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const money = (value) => `$${Number(value || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const cart = () => read("zenmartCart", []);
  const orders = () => read("zenmartOrders", []);
  const user = () => read("zenmartDemoUser", null);
  const findProduct = (id) => products.find((product) => product.id === id) || products[0];
  const itemCount = () => cart().reduce((total, item) => total + item.quantity, 0);
  const subtotal = () => cart().reduce((total, item) => total + findProduct(item.id).price * item.quantity, 0);
  const shipping = () => subtotal() === 0 || subtotal() >= 200 ? 0 : 12.95;
  const currentProduct = () => findProduct(new URLSearchParams(location.search).get("id") || "macbook");

  function header() {
    return `<header class="site-header"><div class="shell header-main">
      <a class="brand" href="${paths.home}" aria-label="Zenmart home"><img src="${assetRoot}images/icons/logo.png" alt="Zenmart"></a>
      <form class="search-form" data-form="search" role="search"><label class="sr-only" for="site-search">Search products</label><select aria-label="Product category"><option>All categories</option><option>Computers</option><option>Audio</option><option>Wearables</option></select><input id="site-search" name="q" placeholder="Search products..." value="${escapeHTML(new URLSearchParams(location.search).get("q") || "")}"><button aria-label="Search"><img src="${assetRoot}images/icons/search.svg" alt=""></button></form>
      <div class="header-actions"><a class="header-action" href="${paths.account}"><img src="${assetRoot}images/icons/heart.svg" alt=""><div><span>Wishlist</span><strong>My items</strong></div></a><a class="header-action" href="${user() ? paths.account : paths.login}"><img src="${assetRoot}images/icons/profile.svg" alt=""><div><span>${user() ? `Hello, ${escapeHTML(user().name.split(" ")[0])}` : "Sign in"}</span><strong>Account</strong></div></a><a class="header-action" href="${paths.cart}"><span class="header-cart-icon"><img src="${assetRoot}images/icons/shopping-cart.svg" alt=""><b class="cart-count">${itemCount()}</b></span><div><span class="header-total">${money(subtotal())}</span><strong>Cart</strong></div></a></div>
      </div><div class="header-nav"><div class="shell nav-inner"><a class="browse-link" href="${paths.shop}"><img src="${assetRoot}images/icons/browse.svg" alt="">Browse categories</a><nav class="nav-links" aria-label="Main navigation"><a href="${paths.home}">Home</a><a href="${paths.shop}">Shop</a><a href="${paths.account}">Orders</a><a href="${paths.about}">About</a><a href="${paths.contact}">Contact</a></nav><nav class="deal-links" aria-label="Featured links"><a href="${paths.home}#deals">Deal of the day</a><a href="${paths.home}#deals">Hot deals</a><a href="${paths.home}#top-selling">Best sellers</a></nav></div></div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="shell"><div class="footer-grid">
      <div class="footer-col"><a href="${paths.home}"><img class="footer-logo" src="${assetRoot}images/icons/logo.png" alt="Zenmart"></a><p>Everyday technology, thoughtfully chosen.</p><p>Monday–Friday, 9:00 am–6:00 pm</p><p>support@zenmart.example</p></div>
      <div class="footer-col"><h2>Customer support</h2><a href="${paths.contact}">Contact us</a><a href="${paths.account}">My orders</a><a href="${paths.contact}">Returns & exchanges</a></div>
      <div class="footer-col"><h2>Services</h2><a href="${paths.shop}">Shop all</a><a href="${paths.about}">About Zenmart</a><a href="${paths.contact}">Help centre</a></div>
      <div class="footer-col"><h2>My account</h2><a href="${paths.login}">Sign in</a><a href="${paths.signup}">Create account</a><a href="${paths.account}">Order history</a></div>
      <div class="footer-col"><h2>Demo store</h2><p>Sample products and checkout for preview only. No payment is collected.</p></div>
    </div><div class="footer-bottom"><span>© 2026 Zenmart. Demo storefront.</span><span>Privacy · Terms · USD</span></div></div></footer>`;
  }

  function shell(page, content) {
    const app = document.getElementById("zenmart-app");
    app.dataset.page = page;
    app.innerHTML = `<div class="site-wrap">${header()}<main id="main-content"><div class="shell">${content}</div></main>${footer()}<div class="toast" role="status" aria-live="polite"></div></div>`;
  }

  function breadcrumb(label) {
    return `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="${paths.home}">Home</a> / <span>${escapeHTML(label)}</span></nav>`;
  }

  function productCard(product, compact = false) {
    const wished = read("zenmartWishlist", []).includes(product.id);
    return `<article class="product-card ${compact ? "product-card-compact" : ""}"><a href="${paths.product}?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHTML(product.name)}"><div class="product-image"><img src="${assetRoot}images/products/${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"></div></a><div class="product-copy"><span class="product-brand">${escapeHTML(product.brand)}</span><a class="product-name" href="${paths.product}?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a><div class="rating" aria-label="Rated ${product.rating} out of 5">★★★★★ <small>${product.rating} · ${product.reviews.toLocaleString()} reviews</small></div><div class="price-row"><strong class="price">${money(product.price)}</strong><span class="old-price">${money(product.oldPrice)}</span></div><div class="product-actions"><button class="button button-yellow button-small" data-add="${product.id}">Add to cart</button><button class="icon-button" aria-label="${wished ? "Remove from" : "Add to"} wishlist" aria-pressed="${wished}" data-wish="${product.id}">♥</button></div></div></article>`;
  }

  function homeProductSection(title, id, items, category, filterCategory = category) {
    const shopLink = filterCategory ? `${paths.shop}?category=${encodeURIComponent(filterCategory)}` : paths.shop;
    const linkLabel = category ? `Shop ${category.toLowerCase()} →` : "View All →";
    return `<section id="${id}" class="home-product-section"><div class="section-title-row"><div>${category ? `<span class="eyebrow">${category}</span>` : ""}<h2>${title}</h2></div><a class="text-link" href="${shopLink}">${linkLabel}</a></div><div class="product-grid">${items.map((product) => productCard(product)).join("")}</div></section>`;
  }

  function homeContent() {
    const categories = [
      ["tv", "TVs, Home Theatre, and Accessories", "TV & Home Theater"],
      ["computer", "Computers, Tablets, and Accessories", "Computers"],
      ["smart", "Smart Home", "Smart Home"],
      ["headphone", "Headphones and Portable Speakers", "Audio"],
      ["phone", "Cell Phones and Accessories", "Phones"],
      ["game", "Video Games, Consoles, and Accessories", "Gaming"],
    ];
    const topSellers = ["watch", "phone", "smart-home", "vacuum"].map(findProduct);
    const televisions = ["samsung-tv", "tcl-tv", "lg-uhd", "lg-oled", "sony-tv"].map(findProduct);
    const dealProducts = ["macbook", "earphones", "smart-home", "camera"].map(findProduct);
    const audioTiles = [
      ["Over-Ear", "sony-headphones", "sony_headphone.png"],
      ["On-Ear", "on-ear", "on-ear.png"],
      ["Sports & Fitness", "fitness-headphones", "fitness_headphone.png"],
      ["Bluetooth Headphones", "bluetooth", "bluetooth_headphones.png"],
    ];
    const productImage = (file, alt, cls = "") => `<img class="${cls}" src="${assetRoot}images/products/${file}" alt="${escapeHTML(alt)}">`;
    return `<section class="hero"><div class="hero-main"><div class="hero-copy"><span class="eyebrow">Special Offer</span><h1>Immersive Entertainment</h1><p>Discover our new items. Up to 25% Off!</p><a class="button button-yellow" href="${paths.shop}">Shop Now</a></div><img class="hero-art" src="${assetRoot}images/icons/header_img.svg" alt=""></div><div class="hero-side"><article class="hero-promo"><div><p>Starting from $899</p><h2>Health Care Monitor</h2><a class="text-link" href="${paths.shop}?category=Wearables">Shop Now →</a></div><img src="${assetRoot}images/icons/smart_watch.svg" alt=""></article><article class="hero-promo"><div><p>Starting from $899</p><h2>Handpicked Headphones</h2><a class="text-link" href="${paths.shop}?category=Audio">Shop Now →</a></div><img src="${assetRoot}images/products/headphone_big.png" alt="Beats Studio Buds"></article></div></section>
      <div class="service-strip" aria-label="Zenmart shopping benefits"><div class="service-item"><img src="${assetRoot}images/icons/track.svg" alt=""><div><strong>Free Shipping</strong><span>Free shipping for orders over $200</span></div></div><div class="service-item"><img src="${assetRoot}images/icons/money_guarantee.svg" alt=""><div><strong>Money Guarantee</strong><span>Within 30 days for an exchange</span></div></div><div class="service-item"><img src="${assetRoot}images/icons/support.svg" alt=""><div><strong>Online Support</strong><span>24 hours a day, 7 days a week</span></div></div><div class="service-item"><img src="${assetRoot}images/icons/payment.svg" alt=""><div><strong>Flexible Payment</strong><span>Pay with multiple credit cards</span></div></div></div>
      <section class="home-category-section"><div class="section-title-row"><h2>Shop Category</h2><a class="text-link" href="${paths.shop}">View All Categories →</a></div><div class="category-grid">${categories.map(([image, name, category]) => `<a class="category-card" href="${paths.shop}?category=${encodeURIComponent(category)}"><img src="${assetRoot}images/category/${image}.png" alt=""><span>${name}</span></a>`).join("")}</div></section>
      ${homeProductSection("Top selling Products", "top-selling", topSellers, "", "")}
      <div class="home-shipping-note">Members get free shipping* with no order minimum! <a href="${paths.about}">Restrictions apply. Try a free 30-day trial.</a></div>
      <section class="home-headphones" id="headphones"><div class="section-title-row"><h2>Headphones</h2><a class="text-link" href="${paths.shop}?category=Audio">View All →</a></div><div class="headphone-showcase"><a class="headphone-feature" href="${paths.product}?id=headphones"><div><span>Now in moon gray</span><strong>Beats Studio Buds</strong><b>Shop Now →</b></div>${productImage("headphone_big.png", "Beats Studio Buds")}</a><div class="headphone-types">${audioTiles.map(([label, id, image]) => `<a class="headphone-type" href="${paths.product}?id=${id}"><span><strong>${label}</strong><small>Explore audio</small></span>${productImage(image, label)}</a>`).join("")}</div></div></section>
      ${homeProductSection("TV & Home Theatre", "tv-home-theater", televisions, "", "TV & Home Theater")}
      <section class="home-deals" id="deals"><div class="home-deal-copy"><h2>Top Deals of the day</h2><div class="deal-countdown" aria-label="Daily deals"><span><b>02</b>Days</span><span><b>18</b>Hours</span><span><b>34</b>Minutes</span><span><b>12</b>Seconds</span></div><a href="${paths.shop}" class="button button-outline">Show More</a></div><div class="home-deal-products">${dealProducts.map((product) => productCard(product, true)).join("")}</div></section>`;
  }

  function shopContent() {
    const search = new URLSearchParams(location.search).get("q")?.trim().toLowerCase() || "";
    const category = new URLSearchParams(location.search).get("category") || "";
    const filtered = products.filter((product) => (!search || `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(search)) && (!category || product.category.toLowerCase().includes(category.toLowerCase())));
    const categories = ["TV & Home Theater", "Computers", "Smart Home", "Audio", "Phones", "Gaming"];
    const icons = ["tv.png", "computer.png", "smart.png", "headphone.png", "phone.png", "game.png"];
    const brands = [...new Set(products.map((product) => product.brand))].slice(0, 8);
    return `${breadcrumb("Shop")}<section class="shop-page"><div class="shop-hero"><div class="shop-hero-copy"><span class="eyebrow">${search ? "Search Zenmart" : "Featured Offer"}</span><h1>${search ? `Search results for “${escapeHTML(search)}”` : "Save up to $130 on select laptops."}</h1><p>${search ? "Browse matching products from the Zenmart collection." : "All kinds of products in one place. Get cashbacks and offers."}</p><a class="button button-yellow" href="${search ? "#shop-products" : `${paths.shop}?category=Computers`}">${search ? "View results" : "Shop Deals"}</a></div><img src="${assetRoot}images/icons/shop_header_bg.png" alt="Shop Zenmart deals"></div>${!search && !category ? `<section class="shop-categories"><div class="section-title-row"><div><span class="eyebrow">Browse the store</span><h2>Shop by category</h2></div><a class="text-link" href="#shop-products">View all →</a></div><div class="category-grid">${categories.map((name, index) => `<a class="category-card" href="${paths.shop}?category=${encodeURIComponent(name)}"><img src="${assetRoot}images/category/${icons[index]}" alt=""><span>${name}</span></a>`).join("")}</div><div class="shop-brands"><span class="eyebrow">Popular brands</span><div>${brands.map((brand) => `<a href="${paths.shop}?q=${encodeURIComponent(brand)}">${escapeHTML(brand)}</a>`).join("")}</div></div></section>` : ""}<section id="shop-products" class="section-space shop-products"><div class="section-title-row"><div><span class="eyebrow">Explore Zenmart</span><h2>${category ? escapeHTML(category) : "Top selling products"}</h2><p class="page-subtitle">Find the right technology for work, entertainment and everyday life.</p></div><label>Sort by <select id="sort-products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><div class="shop-category-tabs">${["All products", "Computers", "Phones", "Audio", "TV & Home Theater", "Gaming"].map((name) => `<a class="${(category === name || (!category && name === "All products")) ? "is-active" : ""}" href="${name === "All products" ? paths.shop : `${paths.shop}?category=${encodeURIComponent(name)}`}">${name}</a>`).join("")}</div><div class="listing-toolbar"><span>${filtered.length} products</span><span>Free shipping on orders over $200</span></div><div class="product-grid shop-product-grid" id="shop-grid">${filtered.map((product) => productCard(product)).join("") || `<div class="empty-state"><h2>No products found</h2><p>Try a different search or category.</p><a class="button button-outline" href="${paths.shop}">Clear filters</a></div>`}</div></section></section>`;
  }

  function detailContent() {
    const product = currentProduct();
    return `${breadcrumb("Product details")}<section class="section-space"><div class="detail-layout"><div class="detail-image"><img src="${assetRoot}images/products/${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"></div><div class="detail-copy"><span class="eyebrow">${escapeHTML(product.brand)} · ${escapeHTML(product.category)}</span><h1>${escapeHTML(product.name)}</h1><div class="rating">★★★★★ <small>${product.rating} · ${product.reviews.toLocaleString()} reviews</small></div><div class="detail-price"><strong class="price">${money(product.price)}</strong><span class="old-price">${money(product.oldPrice)}</span></div><p class="detail-description">${escapeHTML(product.description)}</p><ul class="detail-features"><li>Free shipping on orders over $200</li><li>30-day demo return policy</li><li>Sample product for presentation purposes</li></ul><label for="detail-quantity">Quantity</label><br><input class="detail-quantity" id="detail-quantity" type="number" min="1" max="10" value="1"><button class="button button-yellow" data-add="${product.id}" data-quantity-input="#detail-quantity">Add to cart</button> <button class="button button-outline" data-wish="${product.id}">♡ Save item</button><div class="detail-benefits"><div><strong>Fast delivery</strong><span>Free over $200</span></div><div><strong>Easy returns</strong><span>Within 30 days</span></div><div><strong>Help is here</strong><span>Contact our team</span></div></div></div></div><div class="section-title-row"><h2>You may also like</h2><a class="text-link" href="${paths.shop}">View all</a></div><div class="product-grid product-grid-compact">${products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => productCard(item)).join("")}</div></section>`;
  }

  function totalsCard(showButton = true) {
    const discount = read("zenmartCoupon", "") === "ZEN10" ? subtotal() * .1 : 0;
    const total = subtotal() + shipping() - discount;
    return `<aside class="summary-card"><h2>Cart total</h2><div class="summary-line"><span>Product subtotal</span><span>${money(subtotal())}</span></div><div class="summary-line"><span>Order discount</span><span>−${money(discount)}</span></div><div class="summary-line"><span>Shipping</span><span>${shipping() ? money(shipping()) : "Free"}</span></div><div class="summary-line"><span>Estimated taxes</span><span>${money(total * .08)}</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(total * 1.08)}</span></div>${showButton ? `<a class="button button-yellow" href="${paths.checkout}" ${itemCount() ? "" : "aria-disabled=\"true\""}>Proceed to checkout</a>` : ""}<p class="summary-note">Taxes are estimates for this demo. No payment will be collected.</p></aside>`;
  }

  function cartContent() {
    const items = cart();
    if (!items.length) return `${breadcrumb("Shopping cart")}<section class="section-space"><div class="empty-state"><h1>Your cart is waiting</h1><p>Browse the demo products and add something you like.</p><a class="button button-yellow" href="${paths.shop}">Continue shopping</a></div></section>`;
    const fill = Math.min(100, subtotal() / 200 * 100);
    return `${breadcrumb("Shopping cart")}<section class="section-space"><h1 class="page-heading">Shopping cart</h1><div class="cart-progress"><span>${subtotal() >= 200 ? "You’ve unlocked free shipping!" : `You’re ${money(200 - subtotal())} away from free shipping`}</span><div class="progress-track"><div class="progress-fill" style="width:${fill}%"></div></div></div><div class="cart-layout"><div><div class="cart-table"><div class="cart-head"><span>Product</span><span>Price</span><span>Quantity</span><span>Total</span><span>Remove</span></div>${items.map((item) => { const product = findProduct(item.id); return `<div class="cart-row"><a class="cart-product" href="${paths.product}?id=${product.id}"><img src="${assetRoot}images/products/${escapeHTML(product.image)}" alt=""><div><strong>${escapeHTML(product.name)}</strong><span>${escapeHTML(product.brand)} · Demo item</span></div></a><strong class="cart-price">${money(product.price)}</strong><div class="quantity-control"><button aria-label="Decrease quantity" data-qty="${product.id}" data-delta="-1">−</button><span>${item.quantity}</span><button aria-label="Increase quantity" data-qty="${product.id}" data-delta="1">+</button></div><strong class="cart-total">${money(product.price * item.quantity)}</strong><button class="remove-button" aria-label="Remove ${escapeHTML(product.name)}" data-remove="${product.id}">×</button></div>`; }).join("")}</div><div class="coupon-row"><input id="coupon-code" placeholder="Coupon code (try ZEN10)" aria-label="Coupon code"><button class="button button-outline button-small" data-coupon>Apply coupon</button><a class="button button-outline button-small" href="${paths.shop}">Continue shopping</a></div><p class="form-status" id="coupon-status"></p></div>${totalsCard()}</div></section>`;
  }

  function checkoutContent() {
    const items = cart();
    if (!items.length) return `${breadcrumb("Checkout")}<section class="section-space"><div class="empty-state"><h1>Your cart is empty</h1><p>Add a demo product before checking out.</p><a class="button button-yellow" href="${paths.shop}">Browse products</a></div></section>`;
    return `${breadcrumb("Checkout")}<section class="section-space"><h1 class="page-heading">Checkout</h1><div class="checkout-layout"><form class="form-card" data-form="checkout"><p class="demo-notice"><strong>Demo checkout:</strong> this form is simulated. Do not enter real payment details; no payment is collected.</p><h2>Billing details</h2><div class="form-grid"><div class="field"><label for="first-name">First name *</label><input id="first-name" name="firstName" required autocomplete="given-name"></div><div class="field"><label for="last-name">Last name *</label><input id="last-name" name="lastName" required autocomplete="family-name"></div><div class="field field-full"><label for="company">Company name</label><input id="company" name="company" autocomplete="organization"></div><div class="field"><label for="country">Country / Region *</label><select id="country" name="country" required><option value="">Select country</option><option>United States</option><option>South Korea</option><option>Canada</option><option>United Kingdom</option></select></div><div class="field"><label for="state">State / Province *</label><input id="state" name="state" required autocomplete="address-level1"></div><div class="field field-full"><label for="address">Street address *</label><input id="address" name="address" required autocomplete="street-address" placeholder="House number and street name"></div><div class="field"><label for="city">Town / City *</label><input id="city" name="city" required autocomplete="address-level2"></div><div class="field"><label for="zip">ZIP / Postal code *</label><input id="zip" name="zip" required autocomplete="postal-code"></div><div class="field"><label for="phone">Phone *</label><input id="phone" name="phone" type="tel" required autocomplete="tel"></div><div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" required autocomplete="email"></div><div class="field field-full"><label for="order-notes">Order notes (optional)</label><textarea id="order-notes" name="notes" placeholder="Notes about your demo order"></textarea></div></div><h2 style="margin-top:28px">Payment</h2><label class="payment-option"><input type="radio" name="payment" value="demo" checked><span><strong>Demo payment</strong>No card details, charges or payment processing.</span></label><button class="button button-yellow" type="submit">Place demo order</button><p class="form-status" aria-live="polite"></p></form><div>${totalsCard(false)}<div class="summary-card" style="margin-top:16px"><h2>Your order</h2>${items.map((item) => `<div class="summary-line"><span>${escapeHTML(findProduct(item.id).name)} × ${item.quantity}</span><span>${money(findProduct(item.id).price * item.quantity)}</span></div>`).join("")}<p class="summary-note">By continuing, you’re placing a sample order for the project demo.</p></div></div></div></section>`;
  }

  function receivedContent() {
    const order = orders()[0];
    if (!order) return `${breadcrumb("Order received")}<section class="section-space"><div class="empty-state"><h1>No demo order yet</h1><p>Complete the sample checkout to see this page.</p><a class="button button-yellow" href="${paths.shop}">Start shopping</a></div></section>`;
    return `${breadcrumb("Order received")}<section class="section-space"><div class="success-panel"><div class="success-mark" aria-hidden="true">✓</div><h1>Your order is complete!</h1><p>Thanks, ${escapeHTML(order.name)}. Your sample order has been recorded in this browser.</p><div class="order-meta"><div><span>Order number</span><strong>${escapeHTML(order.number)}</strong></div><div><span>Date</span><strong>${escapeHTML(order.date)}</strong></div><div><span>Total</span><strong>${money(order.total)}</strong></div></div><div class="summary-card" style="text-align:left"><h2>Order details</h2>${order.items.map((item) => `<div class="summary-line"><span>${escapeHTML(findProduct(item.id).name)} × ${item.quantity}</span><span>${money(findProduct(item.id).price * item.quantity)}</span></div>`).join("")}<div class="summary-line summary-total"><span>Demo payment</span><span>Not charged</span></div></div><p><a class="button button-yellow" href="${paths.shop}">Continue shopping</a></p></div></section>`;
  }

  function accountContent() {
    const account = user();
    const history = orders();
    const wishes = read("zenmartWishlist", []);
    return `${breadcrumb("My account")}<section class="section-space account-page"><span class="eyebrow">Your Zenmart account</span><h1 class="page-heading">Account details</h1><div class="account-layout"><nav class="account-menu" aria-label="Account menu"><a href="#overview" aria-current="page">Account details</a><a href="#orders">My orders <span>${history.length}</span></a><a href="#wishlist">Wishlist <span>${wishes.length}</span></a><a href="${paths.login}">${account ? "Switch account" : "Sign in / register"}</a></nav><div class="account-content"><section id="overview" class="account-panel"><div class="account-panel-heading"><div><span class="eyebrow">Personal information</span><h2>Account details</h2></div>${account ? `<button class="button button-outline button-small" data-signout>Sign out</button>` : `<a class="text-link" href="${paths.login}">Sign in to your account →</a>`}</div><form class="account-details-form" data-form="account"><div class="form-grid"><div class="field"><label for="account-name">First name</label><input id="account-name" name="name" autocomplete="given-name" value="${escapeHTML(account?.name || "")}" placeholder="Your name"></div><div class="field"><label for="account-email">Email address</label><input id="account-email" name="email" type="email" autocomplete="email" value="${escapeHTML(account?.email || "")}" placeholder="you@example.com"></div><div class="field"><label for="account-phone">Phone number</label><input id="account-phone" name="phone" autocomplete="tel" placeholder="Add a phone number"></div><div class="field"><label for="account-country">Country / region</label><select id="account-country" name="country"><option>Choose a country</option><option>United States</option><option>South Korea</option><option>United Kingdom</option></select></div></div><button class="button button-yellow" type="submit">Save changes</button><p class="form-status" aria-live="polite"></p></form><div class="account-stats"><div><span>Orders</span><strong>${history.length}</strong></div><div><span>Wishlist items</span><strong>${wishes.length}</strong></div><div><span>Account</span><strong>${account ? "Member" : "Guest"}</strong></div></div></section><section id="orders" class="account-panel order-history-panel"><div class="section-title-row"><div><span class="eyebrow">Order history</span><h2>Recent orders</h2></div><a class="text-link" href="${paths.shop}">Continue shopping →</a></div>${history.length ? `<table class="order-history"><thead><tr><th>Order</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>${history.map((order) => `<tr><td>${escapeHTML(order.number)}</td><td>${escapeHTML(order.date)}</td><td>${money(order.total)}</td><td><span class="order-status">Demo order</span></td></tr>`).join("")}</tbody></table>` : `<div class="empty-state"><h2>No orders yet</h2><p>Your demo purchases will appear here after checkout.</p><a class="button button-yellow" href="${paths.shop}">Start shopping</a></div>`}</section><section id="wishlist" class="account-panel"><div class="section-title-row"><div><span class="eyebrow">Your saved picks</span><h2>Wishlist</h2></div><a class="text-link" href="${paths.shop}">Discover more →</a></div>${wishes.length ? `<div class="product-grid product-grid-compact">${wishes.map((id) => productCard(findProduct(id), true)).join("")}</div>` : `<p class="page-subtitle">Save a product with the heart button and it will appear here.</p>`}</section></div></div></section>`;
  }

  function aboutContent() {
    const storyImages = ["header1.png", "header2.png", "header3.png", "header4.png", "header5.png", "header6.png"];
    const leaders = [{ name: "Avery Holt", role: "Founder & CEO", image: "header3.png" }, { name: "Tracy Wu", role: "Product director", image: "header2.png" }, { name: "Evan Fox", role: "Technology lead", image: "header5.png" }, { name: "Jon Carter", role: "Customer experience", image: "header4.png" }];
    return `${breadcrumb("About Zenmart")}<section class="section-space about-page"><div class="about-mosaic" aria-label="Zenmart technology and customers">${storyImages.map((image, index) => `<img class="mosaic-${index + 1}" src="${assetRoot}images/other/${image}" alt="${index === 0 ? "Customer enjoying technology" : "Zenmart customer and technology"}">`).join("")}</div><div class="about-story"><span class="eyebrow">About our store</span><h1>Technology that brings people together.</h1><p>At Zenmart, we believe the right technology can make everyday life a little easier, more connected and more enjoyable. We bring together products for home, work and play, with clear guidance to help you choose what fits.</p><p>Our store is built around a simple idea: finding useful technology should feel straightforward. From thoughtful product selections to helpful support, we want every step to feel welcoming.</p><div class="about-values"><article><h2>Our mission</h2><p>Make trusted technology easier to discover, compare and enjoy.</p></article><article><h2>Our vision</h2><p>Build a more connected future with helpful products and human support.</p></article></div></div><div class="about-stats"><div><strong>120+</strong><span>Technology brands</span></div><div><strong>15M</strong><span>Happy customers</span></div><div><strong>200K</strong><span>Products delivered</span></div><div><strong>300+</strong><span>Team members</span></div></div><section class="about-team"><div class="section-title-row"><div><span class="eyebrow">The people behind Zenmart</span><h2>Meet our leaders</h2></div></div><div class="leader-grid">${leaders.map((person) => `<article class="leader-card"><img src="${assetRoot}images/other/${person.image}" alt="${person.name}"><h3>${person.name}</h3><p>${person.role}</p></article>`).join("")}</div></section><section class="why-zenmart"><div class="section-title-row"><div><span class="eyebrow">Why you should choose us</span><h2>A better way to shop for technology</h2></div></div><div class="value-grid"><article class="value-card"><img src="${assetRoot}images/icons/truck.svg" alt=""><h2>Free delivery</h2><p>Enjoy free shipping on qualifying orders.</p></article><article class="value-card"><img src="${assetRoot}images/icons/return-box.svg" alt=""><h2>Easy returns</h2><p>Shop with confidence and simple returns.</p></article><article class="value-card"><img src="${assetRoot}images/icons/support.svg" alt=""><h2>Helpful support</h2><p>Our team is here when you need us.</p></article></div></section></section>`;
  }

  function contactContent() {
    const faqs = [["Where is my order?", "Sign in to your demo account to review recent order details."], ["Can I return an item?", "Contact our support team and we’ll help with your return question."], ["How can I reach customer care?", "Send the form or use the email and phone details above."], ["When is support available?", "Our customer care team is available Monday through Friday."]];
    return `${breadcrumb("Contact us")}<section class="section-space contact-page"><div class="contact-map" role="img" aria-label="Map showing Zenmart store locations"><div class="map-water"></div><div class="map-roads"></div><span class="map-pin pin-one">●</span><span class="map-pin pin-two">●</span><span class="map-pin pin-three">●</span><span class="map-label">ZENMART · CUSTOMER CARE</span></div><div class="contact-layout"><div class="contact-details"><span class="eyebrow">Get in touch</span><h1>Get in touch with us today.</h1><p>Questions about a product, delivery or your order? Our team is ready to help.</p><div class="contact-detail"><img src="${assetRoot}images/icons/location_icon.svg" alt=""><div><strong>Visit our office</strong><span>Market Street, San Francisco, CA</span></div></div><div class="contact-detail"><img src="${assetRoot}images/icons/email.svg" alt=""><div><strong>Email us</strong><a href="mailto:support@zenmart.example">support@zenmart.example</a></div></div><div class="contact-detail"><img src="${assetRoot}images/icons/phone-call.svg" alt=""><div><strong>Call customer care</strong><a href="tel:+18005550199">+1 (800) 555-0199</a></div></div><div class="contact-detail"><img src="${assetRoot}images/icons/support.svg" alt=""><div><strong>Support hours</strong><span>Monday–Friday, 9:00 am–6:00 pm</span></div></div></div><form class="form-card contact-form" data-form="contact"><span class="eyebrow">Send a message</span><h2>We’d love to hear from you.</h2><p>Share a few details and we’ll point you in the right direction.</p><div class="form-grid"><div class="field"><label for="contact-name">Your name *</label><input id="contact-name" name="name" required autocomplete="name" placeholder="Name"></div><div class="field"><label for="contact-email">Email address *</label><input id="contact-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></div><div class="field field-full"><label for="contact-subject">What can we help with? *</label><select id="contact-subject" name="subject" required><option value="">Choose a topic</option><option>Product question</option><option>Order support</option><option>Returns and exchanges</option><option>Something else</option></select></div><div class="field field-full"><label for="contact-message">Your message *</label><textarea id="contact-message" name="message" required placeholder="How can we help?"></textarea></div></div><button class="button button-yellow" type="submit">Send message</button><p class="form-status" aria-live="polite"></p><p class="form-note">Demo form: your message is not sent or stored.</p></form></div><section class="office-section"><div><span class="eyebrow">Find us around the world</span><h2>Care and visit one of our offices.</h2><p>Our team is ready to make every Zenmart experience feel easy.</p></div><div class="office-cards"><article><h3>San Francisco</h3><p>Market Street<br>Monday–Friday · 9:00 am–6:00 pm</p></article><article><h3>New York</h3><p>Broadway Avenue<br>Monday–Friday · 9:00 am–6:00 pm</p></article><article><h3>Seoul</h3><p>Gangnam-daero<br>Monday–Friday · 9:00 am–6:00 pm</p></article></div></section><section class="faq-section"><div class="section-title-row"><div><span class="eyebrow">Need a quick answer?</span><h2>Frequently asked questions</h2></div></div><div class="faq-list">${faqs.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join("")}</div></section></section>`;
  }

  function authContent(kind) {
    const signUp = kind === "signup";
    return `${breadcrumb(signUp ? "Create account" : "Sign in")}<section class="section-space"><div class="auth-wrap"><form class="auth-card" data-form="${signUp ? "signup" : "login"}"><span class="eyebrow">Zenmart account</span><h1>${signUp ? "Create your account" : "Welcome back"}</h1><p>${signUp ? "Set up a sample account for this browser." : "Sign in to continue your demo shopping."}</p>${signUp ? `<div class="field"><label for="auth-name">Full name *</label><input id="auth-name" name="name" required autocomplete="name"></div>` : ""}<div class="field"><label for="auth-email">Email address *</label><input id="auth-email" name="email" type="email" required autocomplete="email"></div><div class="field"><label for="auth-password">Password *</label><input id="auth-password" name="password" type="password" required minlength="4" autocomplete="${signUp ? "new-password" : "current-password"}"></div><p class="demo-notice">Demo only: sign-in is simulated. Your password is not saved or sent.</p><button class="button button-yellow" type="submit">${signUp ? "Create demo account" : "Sign in"}</button><p class="form-status" aria-live="polite"></p><p class="auth-switch">${signUp ? `Already registered? <a class="text-link" href="${paths.login}">Sign in</a>` : `New to Zenmart? <a class="text-link" href="${paths.signup}">Create an account</a>`}</p></form></div></section>`;
  }

  function render() {
    const app = document.getElementById("zenmart-app");
    if (!app) return;
    const page = app.dataset.page;
    const views = {
      home: homeContent,
      shop: shopContent,
      product: detailContent,
      cart: cartContent,
      checkout: checkoutContent,
      received: receivedContent,
      account: accountContent,
      about: aboutContent,
      contact: contactContent,
      login: () => authContent("login"),
      signup: () => authContent("signup"),
    };
    shell(page, (views[page] || homeContent)());
  }

  function setToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.append(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(setToast.timer);
    setToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  function addToCart(id, quantity = 1) {
    const items = cart();
    const existing = items.find((item) => item.id === id);
    if (existing) existing.quantity = Math.min(10, existing.quantity + quantity);
    else items.push({ id, quantity: Math.min(10, quantity) });
    write("zenmartCart", items);
    refreshCurrentPage();
    setToast(`${findProduct(id).name} added to your cart`);
  }

  function refreshCurrentPage() {
    const app = document.getElementById("zenmart-app");
    if (app) render();
    else updateLegacyHeader();
  }

  function updateLegacyHeader() {
    const count = document.querySelector(".basket_count");
    if (count) count.textContent = itemCount();
    const cartMenu = document.querySelectorAll(".nav_top_menu .top_menu_box")[2];
    const amount = cartMenu?.querySelector(".box_info_box span");
    if (amount) amount.textContent = money(subtotal());
  }

  function enableLegacyHome() {
    const nav = [...document.querySelectorAll(".navbar_route_menu a")];
    [paths.home, paths.shop, paths.account, paths.about, paths.contact].forEach((href, index) => { if (nav[index]) nav[index].href = href; });
    const known = { home: paths.home, shop: paths.shop, orders: paths.account, about: paths.about, contact: paths.contact, "contact us": paths.contact, "view all": paths.shop, "view all categories": paths.shop, "show more": paths.shop, "shop now": paths.shop };
    document.querySelectorAll('a[href=""]').forEach((link) => {
      const productCardEl = link.closest(".product_box");
      const text = link.textContent.trim().toLowerCase();
      link.href = productCardEl ? `${paths.product}?id=watch` : (known[text] || paths.shop);
    });
    document.querySelectorAll(".product_box").forEach((card) => {
      const title = card.querySelector(".product_desc")?.textContent.toLowerCase() || "";
      const id = title.includes("headphone") ? "headphones" : title.includes("laptop") ? "macbook" : title.includes("tv") ? "television" : "watch";
      card.querySelectorAll("a").forEach((link) => { link.href = `${paths.product}?id=${id}`; });
      const button = card.querySelector("button");
      if (button) { button.type = "button"; button.dataset.add = id; button.textContent = "Add to cart"; }
    });
    const searchInput = document.querySelector(".navbar_frame .search_box input");
    const searchButton = document.querySelector(".navbar_frame .search_icon_box");
    const submitSearch = () => {
      const query = searchInput?.value.trim() || "";
      location.href = query ? `${paths.shop}?q=${encodeURIComponent(query)}` : paths.shop;
    };
    if (searchInput) searchInput.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); submitSearch(); } });
    if (searchButton) {
      searchButton.setAttribute("role", "button");
      searchButton.setAttribute("tabindex", "0");
      searchButton.setAttribute("aria-label", "Search products");
      searchButton.addEventListener("click", submitSearch);
      searchButton.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); submitSearch(); } });
    }
    const menus = document.querySelectorAll(".nav_top_menu .top_menu_box");
    [paths.account, paths.login, paths.cart].forEach((href, index) => {
      const item = menus[index];
      if (!item || item.tagName === "A") return;
      const link = document.createElement("a");
      link.className = item.className;
      link.href = href;
      link.setAttribute("aria-label", ["Wishlist", "Sign in or account", "Shopping cart"][index]);
      while (item.firstChild) link.append(item.firstChild);
      item.replaceWith(link);
    });
    updateLegacyHeader();
  }

  function updateCartItem(id, delta) {
    const items = cart();
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    item.quantity = Math.max(0, Math.min(10, item.quantity + delta));
    write("zenmartCart", items.filter((entry) => entry.quantity > 0));
    refreshCurrentPage();
  }

  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) {
      event.preventDefault();
      const selector = add.dataset.quantityInput;
      const quantity = selector ? Math.max(1, Math.min(10, Number(document.querySelector(selector)?.value) || 1)) : 1;
      addToCart(add.dataset.add, quantity);
      return;
    }
    const quantity = event.target.closest("[data-qty]");
    if (quantity) { updateCartItem(quantity.dataset.qty, Number(quantity.dataset.delta)); return; }
    const remove = event.target.closest("[data-remove]");
    if (remove) { write("zenmartCart", cart().filter((item) => item.id !== remove.dataset.remove)); refreshCurrentPage(); return; }
    const wish = event.target.closest("[data-wish]");
    if (wish) {
      const list = read("zenmartWishlist", []);
      const id = wish.dataset.wish;
      write("zenmartWishlist", list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
      refreshCurrentPage();
      setToast(list.includes(id) ? "Removed from your wishlist" : "Saved to your wishlist");
      return;
    }
    if (event.target.closest("[data-coupon]")) {
      const input = document.getElementById("coupon-code");
      const status = document.getElementById("coupon-status");
      if (input?.value.trim().toUpperCase() === "ZEN10") { write("zenmartCoupon", "ZEN10"); refreshCurrentPage(); setToast("ZEN10 applied: 10% off your demo order"); }
      else if (status) status.textContent = "Try the demo code ZEN10.";
      return;
    }
    if (event.target.closest("[data-signout]")) { localStorage.removeItem("zenmartDemoUser"); refreshCurrentPage(); setToast("You’ve signed out of the demo account"); }
  });

  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-category]")) {
      const selected = [...document.querySelectorAll("[data-category]:checked")].map((input) => input.dataset.category);
      location.href = selected.length ? `${paths.shop}?category=${encodeURIComponent(selected[0])}` : paths.shop;
    }
    if (event.target.id === "sort-products") {
      const grid = document.getElementById("shop-grid");
      if (!grid) return;
      const mode = event.target.value;
      const params = new URLSearchParams(location.search);
      const search = (params.get("q") || "").trim().toLowerCase();
      const category = (params.get("category") || "").toLowerCase();
      const visible = products.filter((product) => (!search || `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(search)) && (!category || product.category.toLowerCase().includes(category)));
      const sorted = [...visible].sort((a, b) => mode === "price-low" ? a.price - b.price : mode === "price-high" ? b.price - a.price : products.indexOf(a) - products.indexOf(b));
      grid.innerHTML = sorted.map((product) => productCard(product)).join("");
    }
  });

  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!form.matches("[data-form]")) return;
    event.preventDefault();
    const kind = form.dataset.form;
    const data = new FormData(form);
    if (kind === "search") {
      const query = String(data.get("q") || "").trim();
      location.href = query ? `${paths.shop}?q=${encodeURIComponent(query)}` : paths.shop;
      return;
    }
    if (kind === "contact") { form.querySelector(".form-status").textContent = "Thanks! Your sample message is ready. Nothing was sent."; form.reset(); return; }
    if (kind === "account") {
      const saved = user() || {};
      const name = String(data.get("name") || saved.name || "").trim();
      const email = String(data.get("email") || saved.email || "").trim();
      write("zenmartDemoUser", { ...saved, name, email, phone: String(data.get("phone") || ""), country: String(data.get("country") || "") });
      form.querySelector(".form-status").textContent = "Your demo account details were saved in this browser.";
      return;
    }
    if (kind === "login" || kind === "signup") {
      const email = String(data.get("email") || "");
      const name = kind === "signup" ? String(data.get("name") || "Demo shopper") : (user()?.name || email.split("@")[0] || "Demo shopper");
      write("zenmartDemoUser", { name, email });
      location.href = paths.account;
      return;
    }
    if (kind === "checkout") {
      const currentItems = cart();
      if (!currentItems.length) { location.href = paths.cart; return; }
      const order = { number: `ZM-${Math.floor(100000 + Math.random() * 900000)}`, date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }), name: `${data.get("firstName")} ${data.get("lastName")}`.trim(), email: String(data.get("email") || ""), total: (subtotal() + shipping() - (read("zenmartCoupon", "") === "ZEN10" ? subtotal() * .1 : 0)) * 1.08, items: currentItems };
      write("zenmartOrders", [order, ...orders()]);
      write("zenmartCart", []);
      localStorage.removeItem("zenmartCoupon");
      location.href = paths.received;
    }
  });

  function start() {
    const app = document.getElementById("zenmart-app");
    if (app) { render(); return; }
    if (location.pathname === "/" || location.pathname.endsWith("/index.html")) enableLegacyHome();
  }

  start();
})();
