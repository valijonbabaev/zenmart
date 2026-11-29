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
    { id: "watch", brand: "Samsung", name: "Apple Watch SE GPS, 40 mm Space Grey Aluminum Case", image: "watch.png", category: "Wearables", price: 329, oldPrice: 399, rating: 4.8, reviews: 3014, description: "A bright, comfortable smartwatch for everyday fitness, messages and more." },
    { id: "macbook", brand: "Apple", name: "MacBook Pro 16-inch with Apple M1 Pro chip", image: "macbook_16.png", category: "Computers", price: 2399, oldPrice: 2599, rating: 4.9, reviews: 1288, description: "A powerful laptop with a vivid display, plenty of room for creative work and all-day performance." },
    { id: "headphones", brand: "Sony", name: "Sony wireless noise cancelling headphones", image: "sony_headphone.png", category: "Audio", price: 249, oldPrice: 299, rating: 4.7, reviews: 905, description: "Enjoy your favorite music with clear sound, comfortable ear cups and noise cancelling." },
    { id: "television", brand: "LG", name: "LG OLED 55-inch 4K UHD HDR Smart TV", image: "LG-OLED.png", category: "TV & Home Theater", price: 1399, oldPrice: 1699, rating: 4.8, reviews: 712, description: "Rich color and sharp 4K detail make movie nights feel closer to the action." },
    { id: "camera", brand: "Canon", name: "Canon EOS Rebel digital SLR camera kit", image: "canon_camera.png", category: "Cameras", price: 649, oldPrice: 749, rating: 4.6, reviews: 534, description: "A friendly camera kit for capturing travel, family moments and creative projects." },
    { id: "console", brand: "Sony", name: "PlayStation 5 digital game console", image: "sony_playstation.png", category: "Gaming", price: 499, oldPrice: 549, rating: 4.9, reviews: 2104, description: "Fast loading and immersive gameplay for your next favorite game." },
    { id: "vacuum", brand: "Dyson", name: "Dyson cordless vacuum cleaner", image: "dyson.png", category: "Home", price: 599, oldPrice: 699, rating: 4.5, reviews: 322, description: "A lightweight cordless clean-up helper for everyday messes around the home." },
        { id: "laptop", brand: "Acer", name: "Acer Aspire laptop, 15-inch Full HD display", image: "acer_laptop.png", category: "Computers", price: 799, oldPrice: 899, rating: 4.6, reviews: 413, description: "A dependable laptop for school, work and everyday browsing." },
    { id: "phone", brand: "Samsung", name: "Samsung Galaxy smartphone", image: "phone.png", category: "Phones", price: 699, oldPrice: 799, rating: 4.7, reviews: 684, description: "A versatile smartphone with a bright display and dependable all-day performance." },
    { id: "smart-home", brand: "iRobot", name: "iRobot Roomba robot vacuum", image: "iRobot.png", category: "Smart Home", price: 399, oldPrice: 499, rating: 4.6, reviews: 527, description: "A connected home helper that keeps everyday floors tidy with less effort." },
  ];

  const shopCategories = ["Computers", "Phones", "Audio", "TV & Home Theater", "Gaming", "Wearables", "Smart Home", "Home", "Cameras"];

  function matchingProducts() {
    const params = new URLSearchParams(location.search);
    const search = params.get("q")?.trim().toLowerCase() || "";
    const categories = (params.get("category") || "").split(",").filter(Boolean).map((name) => name.toLowerCase());
    return products.filter((product) =>
      (!search || `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(search)) &&
      (!categories.length || categories.includes(product.category.toLowerCase()))
    );
  }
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
    </div><div class="header-nav"><div class="shell nav-inner"><a class="browse-link" href="${paths.shop}"><img src="${assetRoot}images/icons/browse.svg" alt="">Browse categories</a><nav class="nav-links" aria-label="Main navigation"><a href="${paths.home}">Home</a><a href="${paths.shop}">Shop</a><a href="${paths.account}">Orders</a><a href="${paths.about}">About</a><a href="${paths.contact}">Contact</a></nav><nav class="deal-links" aria-label="Featured links"><a href="${paths.shop}">Deal of the day</a><a href="${paths.shop}">Hot deals</a><a href="${paths.shop}">Best sellers</a></nav></div></div></header>`;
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
    return `<article class="product-card ${compact ? "" : ""}"><a href="${paths.product}?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHTML(product.name)}"><div class="product-image"><img src="${assetRoot}images/products/${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"></div></a><div class="product-copy"><span class="product-brand">${escapeHTML(product.brand)}</span><a class="product-name" href="${paths.product}?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a><div class="rating" aria-label="Rated ${product.rating} out of 5">★★★★★ <small>${product.rating} · ${product.reviews.toLocaleString()} reviews</small></div><div class="price-row"><strong class="price">${money(product.price)}</strong><span class="old-price">${money(product.oldPrice)}</span></div><div class="product-actions"><button class="button button-yellow button-small" data-add="${product.id}">Add to cart</button><button class="icon-button" aria-label="${wished ? "Remove from" : "Add to"} wishlist" aria-pressed="${wished}" data-wish="${product.id}">♥</button></div></div></article>`;
  }

  function homeContent() {
    const categories = ["computer", "phone", "headphone", "tv", "game", "smart"];
    const names = ["Computers", "Phones", "Audio", "TV & Home Theater", "Gaming", "Smart Home"];
    return `<section class="hero"><div class="hero-main"><div class="hero-copy"><span class="eyebrow">Special offer</span><h1>Immersive entertainment</h1><p>Discover new favorites and save up to 25%.</p><a class="button button-yellow" href="${paths.shop}">Shop now</a></div><img class="hero-art" src="${assetRoot}images/icons/header_img.svg" alt=""></div><div class="hero-side"><article class="hero-promo"><div><p>Starting at $899</p><h2>Health and fitness</h2><a class="text-link" href="${paths.shop}">Shop now →</a></div><img src="${assetRoot}images/products/apple_watch.png" alt=""></article><article class="hero-promo"><div><p>Find your sound</p><h2>Headphones for every day</h2><a class="text-link" href="${paths.shop}">Shop now →</a></div><img src="${assetRoot}images/products/sony_headphone.png" alt=""></article></div></section>
      <div class="service-strip"><div class="service-item"><img src="${assetRoot}images/icons/track.svg" alt=""><div><strong>Free shipping</strong><span>On orders over $200</span></div></div><div class="service-item"><img src="${assetRoot}images/icons/money_guarantee.svg" alt=""><div><strong>Money guarantee</strong><span>30-day returns</span></div></div><div class="service-item"><img src="${assetRoot}images/icons/support.svg" alt=""><div><strong>Online support</strong><span>Here when you need us</span></div></div><div class="service-item"><img src="${assetRoot}images/icons/payment.svg" alt=""><div><strong>Secure checkout</strong><span>Demo payment flow</span></div></div></div>
      <section class="section-space"><div class="section-title-row"><h2>Shop by category</h2><a class="text-link" href="${paths.shop}">View all categories →</a></div><div class="category-grid">${categories.map((category, index) => `<a class="category-card" href="${paths.shop}?category=${encodeURIComponent(names[index])}"><img src="${assetRoot}images/category/${category}.png" alt=""><span>${names[index]}</span></a>`).join("")}</div>
      <div class="section-title-row"><h2>Popular right now</h2><a class="text-link" href="${paths.shop}">View all →</a></div><div class="product-grid">${products.slice(0, 4).map((product) => productCard(product)).join("")}</div></section>
      <section class="section-space"><div class="section-title-row"><div><span class="eyebrow">Just for you</span><h2>Best sellers</h2></div><a class="text-link" href="${paths.shop}">Shop all products →</a></div><div class="product-grid">${products.slice(4).map((product) => productCard(product)).join("")}</div></section>`;
  }

  function shopContent() {
    const filtered = matchingProducts();
    const params = new URLSearchParams(location.search);
    const selected = (params.get("category") || "").split(",").filter(Boolean);
    const search = params.get("q") || "";
    return `${breadcrumb("Shop")}<section class="section-space shop-page"><div class="shop-intro"><span class="eyebrow">Explore Zenmart</span><h1 class="page-heading">${search ? `Search results for “${escapeHTML(search)}”` : "Shop all products"}</h1><p class="page-subtitle">Find the right technology for work, entertainment and everyday life.</p></div><div class="listing-layout"><aside class="filter-panel"><div class="filter-heading"><h2>Categories</h2><a class="filter-reset" href="${paths.shop}">Clear</a></div><div class="filter-options">${shopCategories.map((name) => `<label><input type="checkbox" ${selected.includes(name) ? "checked" : ""} data-category="${escapeHTML(name)}"> <span>${name}</span></label>`).join("")}</div><hr><div class="filter-promo"><span class="eyebrow">Good to know</span><h3>Free shipping</h3><p>On demo orders over $200.</p></div></aside><div class="shop-results"><div class="listing-toolbar"><span class="product-count"><strong>${filtered.length}</strong> products</span><label for="sort-products">Sort by <select id="sort-products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><div class="product-grid" id="shop-grid">${filtered.map((product) => productCard(product)).join("") || `<div class="empty-state shop-empty"><h2>No products found</h2><p>Try a different search or category.</p><a class="button button-outline" href="${paths.shop}">Clear filters</a></div>`}</div></div></div></section>`;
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
    const orderCards = history.length ? history.map((order) => `<article class="order-card"><div class="order-card-head"><div><span class="order-label">Order</span><strong>${escapeHTML(order.number)}</strong></div><div><span class="order-label">Placed</span><strong>${escapeHTML(order.date)}</strong></div><div><span class="order-label">Total</span><strong>${money(order.total)}</strong></div><span class="order-status">Demo order</span></div><details class="order-details"><summary>View ${order.items?.length || 0} item${order.items?.length === 1 ? "" : "s"}</summary><div class="order-items">${(order.items || []).map((item) => { const product = findProduct(item.id); return `<div><span>${escapeHTML(product.name)} <small>× ${item.quantity}</small></span><strong>${money(product.price * item.quantity)}</strong></div>`; }).join("") || "<p>Item details are not available for this saved order.</p>"}</div></details></article>`).join("") : `<div class="empty-state order-empty"><h2>No orders yet</h2><p>Your demo purchases will show up here after checkout.</p><a class="button button-yellow" href="${paths.shop}">Start shopping</a></div>`;
    return `${breadcrumb("My orders")}<section class="section-space account-page"><span class="eyebrow">Your Zenmart account</span><h1 class="page-heading">My orders</h1><p class="page-subtitle">Review your demo purchases, account details and saved items.</p><div class="account-layout"><nav class="account-menu" aria-label="Account menu"><a href="#overview" aria-current="page">Overview</a><a href="#orders">My orders <span>${history.length}</span></a><a href="#wishlist">Wishlist <span>${wishes.length}</span></a><a href="${paths.login}">${account ? "Switch demo user" : "Sign in"}</a></nav><div class="account-content"><section class="account-panel" id="overview"><div class="account-welcome"><div><h2>${account ? `Welcome, ${escapeHTML(account.name)}` : "Welcome to your account"}</h2><p>${account ? escapeHTML(account.email) : "Sign in or create a demo account to personalize this page. Account details stay in this browser only."}</p></div>${account ? '<button class="button button-outline button-small" data-signout>Sign out</button>' : `<div class="account-actions"><a class="button button-yellow button-small" href="${paths.login}">Sign in</a><a class="button button-outline button-small" href="${paths.signup}">Create account</a></div>`}</div><div class="account-stats"><div><span>Orders</span><strong>${history.length}</strong></div><div><span>Saved items</span><strong>${wishes.length}</strong></div><div><span>Account</span><strong>${account ? "Active" : "Guest"}</strong></div></div></section><section class="orders-section" id="orders"><div class="section-title-row"><div><span class="eyebrow">Order history</span><h2>Recent orders</h2></div><a class="text-link" href="${paths.shop}">Continue shopping →</a></div>${orderCards}</section><section class="wishlist-section" id="wishlist"><div class="section-title-row"><div><span class="eyebrow">Your saved picks</span><h2>Wishlist</h2></div><a class="text-link" href="${paths.shop}">Discover more →</a></div>${wishes.length ? `<div class="product-grid product-grid-compact">${wishes.map((id) => productCard(findProduct(id), true)).join("")}</div>` : '<p class="empty-inline">Save a product with the heart button and it will appear here.</p>'}</section></div></div></section>`;
  }
  function aboutContent() {
    return `${breadcrumb("About Zenmart")}<section class="section-space about-page"><div class="about-hero"><div class="about-copy"><span class="eyebrow">About Zenmart</span><h1>Everyday technology, thoughtfully chosen.</h1><p>We bring useful electronics together in one easy place, so it feels simple to find what fits your home, your work and the way you spend your time.</p><div class="about-actions"><a class="button button-yellow" href="${paths.shop}">Explore the shop</a><a class="button button-outline" href="${paths.contact}">Talk to our team</a></div></div><div class="about-image"><img src="${assetRoot}images/icons/header_img.svg" alt="Electronics featured by Zenmart"></div></div><section class="about-mission"><div><span class="eyebrow">Our promise</span><h2>A better way to choose your next favorite.</h2></div><p>From discovery to delivery, Zenmart is designed to make shopping for technology feel clear and helpful. Browse at your own pace, compare everyday essentials and find support whenever you need it.</p></section><div class="value-grid"><article class="value-card"><img src="${assetRoot}images/icons/track.svg" alt=""><h2>Simple shopping</h2><p>Helpful categories and clear product details make it easier to find the right fit.</p></article><article class="value-card"><img src="${assetRoot}images/icons/money_guarantee.svg" alt=""><h2>Care after checkout</h2><p>Order information and support are easy to reach from every part of the store.</p></article><article class="value-card"><img src="${assetRoot}images/icons/support.svg" alt=""><h2>Here to help</h2><p>Our support team is ready to help with questions about your shopping experience.</p></article></div><div class="about-demo-note">This Zenmart site is a front-end demo inspired by the Pixso design. Sample account, cart and order details stay in this browser.</div></section>`;
  }
  function contactContent() {
    return `${breadcrumb("Contact us")}<section class="section-space contact-page"><div class="contact-heading"><span class="eyebrow">We’re here to help</span><h1 class="page-heading">How can we help?</h1><p class="page-subtitle">Questions about a product or your order? Send our team a note and we’ll point you in the right direction.</p></div><div class="contact-layout"><aside class="contact-card"><span class="eyebrow">Get in touch</span><h2>We’d love to hear from you.</h2><div class="contact-detail"><img src="${assetRoot}images/icons/email.svg" alt=""><div><strong>Email our team</strong><a href="mailto:support@zenmart.example">support@zenmart.example</a></div></div><div class="contact-detail"><img src="${assetRoot}images/icons/phone-call.svg" alt=""><div><strong>Call customer care</strong><a href="tel:+18005550199">+1 (800) 555-0199</a></div></div><div class="contact-detail"><img src="${assetRoot}images/icons/support.svg" alt=""><div><strong>Support hours</strong><span>Monday–Friday, 9:00 am–6:00 pm</span></div></div><div class="contact-order-help"><strong>Need help with an order?</strong><p>Find your recent demo purchases in your account.</p><a class="text-link" href="${paths.account}">View my orders →</a></div></aside><form class="form-card contact-form" data-form="contact"><span class="eyebrow">Send a message</span><h2>Tell us what you need.</h2><p class="form-intro">All fields marked with * are required.</p><div class="form-grid"><div class="field"><label for="contact-name">Your name *</label><input id="contact-name" name="name" required autocomplete="name" placeholder="Name"></div><div class="field"><label for="contact-email">Email address *</label><input id="contact-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></div><div class="field field-full"><label for="contact-subject">What can we help with? *</label><select id="contact-subject" name="subject" required><option value="">Choose a topic</option><option>Product question</option><option>Order support</option><option>Returns and exchanges</option><option>Something else</option></select></div><div class="field field-full"><label for="contact-message">Your message *</label><textarea id="contact-message" name="message" required maxlength="1000" placeholder="Share a few details so we can help."></textarea></div></div><button class="button button-yellow" type="submit">Send message</button><p class="contact-demo-note">Demo form: your message is not sent or stored.</p><p class="form-status" aria-live="polite"></p></form></div></section>`;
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
    });    const categoryRoutes = ["TV & Home Theater", "Computers", "Smart Home", "Audio", "Phones", "Gaming"];
    document.querySelectorAll(".category_box").forEach((box, index) => {
      const href = `${paths.shop}?category=${encodeURIComponent(categoryRoutes[index] || "")}`;
      box.setAttribute("role", "link");
      box.setAttribute("tabindex", "0");
      box.setAttribute("aria-label", `Shop ${categoryRoutes[index] || "all"}`);
      box.addEventListener("click", () => { location.href = href; });
      box.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); location.href = href; }
      });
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
      location.href = selected.length ? `${paths.shop}?category=${encodeURIComponent(selected.join(","))}` : paths.shop;
    }
    if (event.target.id === "sort-products") {
      const grid = document.getElementById("shop-grid");
      if (!grid) return;
      const mode = event.target.value;
      const matches = matchingProducts();
      const sorted = [...matches].sort((a, b) => mode === "price-low" ? a.price - b.price : mode === "price-high" ? b.price - a.price : products.indexOf(a) - products.indexOf(b));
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
