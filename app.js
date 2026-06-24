// ===== DỮ LIỆU SẢN PHẨM =====
const products = [
  { id:1, name:"iPhone 16 Pro Max 256GB", price:29990000, oldPrice:34990000, img:"https://placehold.co/300x240/0056b3/ffffff?text=iPhone+16+Pro", cat:"dienthoai", rating:4.9, reviews:1240, badge:"Hot", isNew:false },
  { id:2, name:"Samsung Galaxy S25 Ultra 512GB", price:28500000, oldPrice:33000000, img:"https://placehold.co/300x240/1abc9c/ffffff?text=Galaxy+S25+Ultra", cat:"dienthoai", rating:4.8, reviews:876, badge:"Sale", isNew:false },
  { id:3, name:"MacBook Air M4 16GB/256GB", price:24990000, oldPrice:27990000, img:"https://placehold.co/300x240/6f42c1/ffffff?text=MacBook+Air+M4", cat:"laptop", rating:4.9, reviews:543, badge:"Mới", isNew:true },
  { id:4, name:"iPad Pro M4 11 inch 256GB", price:22990000, oldPrice:25990000, img:"https://placehold.co/300x240/e67e22/ffffff?text=iPad+Pro+M4", cat:"tablet", rating:4.8, reviews:321, badge:"Hot", isNew:false },
  { id:5, name:"Sony WH-1000XM5 Chống ồn", price:7490000, oldPrice:9490000, img:"https://placehold.co/300x240/c0392b/ffffff?text=Sony+WH1000XM5", cat:"tai-nghe", rating:4.7, reviews:2100, badge:"Sale", isNew:false },
  { id:6, name:"Dell XPS 15 Core Ultra 9", price:38990000, oldPrice:43000000, img:"https://placehold.co/300x240/2c3e50/ffffff?text=Dell+XPS+15", cat:"laptop", rating:4.8, reviews:234, badge:"", isNew:true },
  { id:7, name:"Xiaomi 15 Pro 512GB", price:17990000, oldPrice:20990000, img:"https://placehold.co/300x240/e74c3c/ffffff?text=Xiaomi+15+Pro", cat:"dienthoai", rating:4.6, reviews:456, badge:"Sale", isNew:false },
  { id:8, name:"Apple Watch Series 10", price:12990000, oldPrice:14990000, img:"https://placehold.co/300x240/16a085/ffffff?text=Apple+Watch+S10", cat:"smartwatch", rating:4.9, reviews:789, badge:"Mới", isNew:true },
  { id:9, name:"Asus ROG Zephyrus G16", price:44990000, oldPrice:49990000, img:"https://placehold.co/300x240/8e44ad/ffffff?text=ROG+Zephyrus+G16", cat:"laptop", rating:4.8, reviews:312, badge:"Hot", isNew:false },
  { id:10, name:"Samsung Galaxy Tab S10+", price:19990000, oldPrice:22990000, img:"https://placehold.co/300x240/2980b9/ffffff?text=Galaxy+Tab+S10+", cat:"tablet", rating:4.7, reviews:198, badge:"", isNew:true },
  { id:11, name:"OPPO Find X8 Pro 512GB", price:21990000, oldPrice:24990000, img:"https://placehold.co/300x240/27ae60/ffffff?text=OPPO+Find+X8+Pro", cat:"dienthoai", rating:4.6, reviews:345, badge:"Mới", isNew:true },
  { id:12, name:"Sony Alpha A6700 Body", price:32990000, oldPrice:37990000, img:"https://placehold.co/300x240/d35400/ffffff?text=Sony+A6700", cat:"may-anh", rating:4.9, reviews:127, badge:"Sale", isNew:false },
];

const flashSaleProducts = [products[0], products[4], products[6], products[7], products[1]];
const newArrivalProducts = [products[2], products[7], products[10], products[9], products[11]];

// ===== CART =====
let cart = JSON.parse(localStorage.getItem('bigstore_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('bigstore_wishlist') || '[]');

function saveCart() { localStorage.setItem('bigstore_cart', JSON.stringify(cart)); }
function saveWishlist() { localStorage.setItem('bigstore_wishlist', JSON.stringify(wishlist)); }

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`Đã thêm "${product.name.substring(0,30)}..." vào giỏ hàng!`);
  openCart();
}

function addToWishlist(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  if (!wishlist.find(i => i.id === productId)) {
    wishlist.push(product);
    saveWishlist();
    showToast(`Đã thêm vào danh sách yêu thích!`);
  } else {
    showToast(`Sản phẩm đã có trong danh sách yêu thích!`);
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { saveCart(); updateCartUI(); renderCartItems(); }
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = totalItems;
  document.getElementById('wishlistCount').textContent = wishlist.length;
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const el = document.getElementById('cartTotal');
  if (el) el.textContent = formatPrice(total);
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><i class="fa fa-shopping-cart"></i><p>Giỏ hàng trống</p></div>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" />
      <div class="cart-item-info">
        <h5>${item.name.substring(0,35)}...</h5>
        <div class="price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fa fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
}

// ===== FORMAT =====
function formatPrice(n) {
  return n.toLocaleString('vi-VN') + 'đ';
}

function discount(p, op) {
  return Math.round((1 - p / op) * 100) + '%';
}

function stars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '<i class="fas fa-star"></i>';
  if (half) s += '<i class="fas fa-star-half-alt"></i>';
  return s;
}

// ===== RENDER PRODUCT CARD =====
function renderCard(product) {
  const disc = product.oldPrice ? ` <span class="price-discount">-${discount(product.price, product.oldPrice)}</span>` : '';
  const badgeClass = product.badge === 'Mới' ? 'badge-new' : product.badge === 'Hot' ? 'badge-hot' : '';
  const badgeHtml = product.badge ? `<span class="badge-label ${badgeClass}">${product.badge}</span>` : '';
  return `
    <div class="product-card" data-cat="${product.cat}">
      ${badgeHtml}
      <div class="product-img">
        <a href="product.html?id=${product.id}">
          <img src="${product.img}" alt="${product.name}" loading="lazy" />
        </a>
        <div class="product-actions">
          <button onclick="addToCart(${product.id})"><i class="fa fa-cart-plus"></i> Thêm vào giỏ</button>
          <button onclick="addToWishlist(${product.id})" title="Yêu thích"><i class="fa fa-heart"></i></button>
        </div>
      </div>
      <div class="product-info">
        <h4><a href="product.html?id=${product.id}">${product.name}</a></h4>
        <div class="product-rating">
          <span class="stars">${stars(product.rating)}</span>
          <span class="rating-count">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="price-new">${formatPrice(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          ${disc}
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER SECTIONS =====
function renderFlashSale() {
  const container = document.getElementById('flashSaleProducts');
  if (container) container.innerHTML = flashSaleProducts.map(renderCard).join('');
}

function renderFeatured(filter) {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  const list = filter === 'all' ? products : products.filter(p => p.cat === filter);
  container.innerHTML = list.slice(0, 10).map(renderCard).join('');
}

function renderNewArrivals() {
  const container = document.getElementById('newArrivals');
  if (container) container.innerHTML = newArrivalProducts.map(renderCard).join('');
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFeatured(cat);
}

// ===== SLIDER =====
let currentSlide = 0;
const slideEls = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('dots');

function initSlider() {
  if (!slideEls.length) return;
  dotsContainer.innerHTML = Array.from(slideEls).map((_, i) =>
    `<div class="dot ${i===0?'active':''}" onclick="goToSlide(${i})"></div>`
  ).join('');
  setInterval(() => changeSlide(1), 4500);
}

function changeSlide(dir) {
  slideEls[currentSlide].classList.remove('active');
  document.querySelectorAll('.dot')[currentSlide]?.classList.remove('active');
  currentSlide = (currentSlide + dir + slideEls.length) % slideEls.length;
  slideEls[currentSlide].classList.add('active');
  document.querySelectorAll('.dot')[currentSlide]?.classList.add('active');
}

function goToSlide(idx) {
  slideEls[currentSlide].classList.remove('active');
  document.querySelectorAll('.dot')[currentSlide]?.classList.remove('active');
  currentSlide = idx;
  slideEls[currentSlide].classList.add('active');
  document.querySelectorAll('.dot')[currentSlide]?.classList.add('active');
}

// ===== COUNTDOWN =====
function startCountdown() {
  const target = new Date();
  target.setHours(20, 0, 0, 0);
  if (target < new Date()) target.setDate(target.getDate() + 1);

  function update() {
    const now = new Date();
    const diff = Math.max(0, target - now);
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const fmt = n => String(n).padStart(2, '0');
    const hEl = document.getElementById('hours');
    const mEl = document.getElementById('minutes');
    const sEl = document.getElementById('seconds');
    if (hEl) hEl.textContent = fmt(h);
    if (mEl) mEl.textContent = fmt(m);
    if (sEl) sEl.textContent = fmt(s);
  }
  update();
  setInterval(update, 1000);
}

// ===== SEARCH =====
function searchProducts() {
  const q = document.getElementById('searchInput')?.value?.trim();
  if (q) window.location.href = `search.html?q=${encodeURIComponent(q)}`;
}

document.getElementById('searchInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') searchProducts();
});

// ===== CATEGORY MENU =====
function toggleCatMenu() {
  document.getElementById('catDropdown')?.classList.toggle('open');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.category-menu')) {
    document.getElementById('catDropdown')?.classList.remove('open');
  }
});

// ===== BACK TO TOP =====
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('show', window.scrollY > 400);
});
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== NEWSLETTER =====
function subscribeNewsletter(e) {
  e.preventDefault();
  showToast('Đăng ký thành công! Mã giảm giá đã được gửi vào email.');
  e.target.reset();
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  startCountdown();
  renderFlashSale();
  renderFeatured('all');
  renderNewArrivals();
  updateCartUI();
});
