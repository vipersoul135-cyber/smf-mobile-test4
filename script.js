// Shared Javascript for SMF Supplement Website - Ultra Performance & Smooth Animations

// --- CART LOGIC (localStorage) ---
let cart = JSON.parse(localStorage.getItem('smf_cart')) || [];

function addToCart(name, price, img) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, img, qty: 1 });
    }
    saveCart();
    updateCartBadge();
    showFloatingToast(name, price, img);
}

function saveCart() {
    localStorage.setItem('smf_cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    badges.forEach(badge => {
        badge.innerText = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
        
        badge.classList.remove('pop');
        void badge.offsetWidth;
        badge.classList.add('pop');
    });
}

// --- FLOATING TOAST NOTIFICATION ---
function showFloatingToast(name, price, img) {
    const existingToast = document.querySelector('.smf-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'smf-toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        background: rgba(18, 24, 34, 0.95);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 153, 0, 0.5);
        box-shadow: 0 15px 30px rgba(0,0,0,0.6);
        border-radius: 14px;
        padding: 12px 18px;
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 3000;
        color: #fff;
        font-family: 'Inter', sans-serif;
        transform: translateY(30px) scale(0.95);
        opacity: 0;
        will-change: transform, opacity;
        transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        pointer-events: none;
    `;

    toast.innerHTML = `
        <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(255,153,0,0.15); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <img src="${img}" style="max-width: 28px; max-height: 28px; object-fit: contain;">
        </div>
        <div style="display: flex; flex-direction: column;">
            <span style="font-size: 11px; text-transform: uppercase; color: #ff9900; font-weight: 700; letter-spacing: 0.5px;">✓ Added to Cart</span>
            <span style="font-size: 13px; font-weight: 700; color: #fff; line-height: 1.2;">${name}</span>
            <span style="font-size: 12px; color: #a0aec0;">₹${price}</span>
        </div>
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0) scale(1)';
    });

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(15px) scale(0.95)';
        setTimeout(() => toast.remove(), 300);
    }, 2200);
}

// --- VIEW TOGGLE ---
function setView(mode) {
    const container = document.querySelector('.products-container');
    const toggleBtn = document.getElementById('viewToggle');

    if (!container) return;

    if (mode === 'grid') {
        container.classList.remove('list-view');
        container.classList.add('grid-view');
        if (toggleBtn) toggleBtn.innerHTML = '🔲 Grid View';
    } else {
        container.classList.remove('grid-view');
        container.classList.add('list-view');
        if (toggleBtn) toggleBtn.innerHTML = '📋 List View';
    }
    localStorage.setItem('smf_view_mode', mode);
}

function toggleView() {
    const currentMode = localStorage.getItem('smf_view_mode') || 'grid';
    const newMode = currentMode === 'grid' ? 'list' : 'grid';
    setView(newMode);
}

// --- MODAL & SLIDER LOGIC ---
let modalImages = [];
let currentImageIndex = 0;
let currentProduct = {};

function openProductModal(name, images, price, desc) {
    currentProduct = { name, price, images };
    modalImages = Array.isArray(images) ? images : [images];
    currentImageIndex = 0;

    const modalName = document.getElementById('modalName');
    const modalPrice = document.getElementById('modalPrice');
    const modalDesc = document.getElementById('modalDesc');

    if (modalName) modalName.innerText = name;
    if (modalPrice) modalPrice.innerText = '₹' + price;
    if (modalDesc) modalDesc.innerText = desc;

    updateModalImage();

    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function updateModalImage() {
    const imgEl = document.getElementById('modalImg');
    const counterEl = document.getElementById('imageCounter');
    if (imgEl) {
        imgEl.style.opacity = '0';
        imgEl.style.transform = 'scale(0.95)';
        setTimeout(() => {
            imgEl.src = modalImages[currentImageIndex];
            imgEl.style.opacity = '1';
            imgEl.style.transform = 'scale(1)';
        }, 100);
    }
    if (counterEl) counterEl.innerText = `${currentImageIndex + 1} / ${modalImages.length}`;
}

function changeImage(dir) {
    currentImageIndex += dir;
    if (currentImageIndex < 0) currentImageIndex = modalImages.length - 1;
    if (currentImageIndex >= modalImages.length) currentImageIndex = 0;
    updateModalImage();
}

// --- CART / ORDER PAGE RENDERER (ULTRA STABLE & RESPONSIVE) ---
function renderCartPage() {
    const container = document.getElementById('cartItemsList');
    const subtotalEl = document.getElementById('subtotal');
    const grandTotalEl = document.getElementById('grandTotal');
    const cartFooter = document.querySelector('.cart-footer');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-card">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your Shopping Cart is Empty</h3>
                <p>Explore our premium supplement catalog to gear up your training.</p>
                <a href="products.html" class="btn-primary" style="display: inline-block; padding: 14px 32px; font-size: 16px; margin-top: 15px;">Explore Products</a>
            </div>
        `;
        if (subtotalEl) subtotalEl.innerText = '0';
        if (grandTotalEl) grandTotalEl.innerText = '0';
        if (cartFooter) cartFooter.style.display = 'none';
        return;
    }

    if (cartFooter) cartFooter.style.display = 'block';

    let html = '';
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        grandTotal += itemTotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-media">
                    <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-unit-price">₹${item.price.toLocaleString('en-IN')} / unit</p>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="updateQty(${index}, -1)" aria-label="Decrease quantity">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${index}, 1)" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div class="cart-item-actions">
                    <p class="cart-item-total">₹${itemTotal.toLocaleString('en-IN')}</p>
                    <button class="btn-remove-item" onclick="removeFromCart(${index})">
                        ✕ Remove
                    </button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    const formattedTotal = grandTotal.toLocaleString('en-IN');
    if (subtotalEl) subtotalEl.innerText = formattedTotal;
    if (grandTotalEl) grandTotalEl.innerText = formattedTotal;

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

function updateQty(index, change) {
    cart[index].qty += change;
    if (cart[index].qty < 1) cart[index].qty = 1;
    saveCart();
    renderCartPage();
    updateCartBadge();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCartPage();
    updateCartBadge();
}

function checkoutWhatsApp() {
    const whatsappNumber = "917339563621";
    if (cart.length === 0) { alert("Your cart is currently empty!"); return; }

    let msg = "🔥 *SMF GYM & SUPPLEMENTS ORDER* 🔥\n\n";
    let total = 0;
    cart.forEach((item, i) => {
        const itemTotal = item.price * item.qty;
        msg += `${i + 1}. *${item.name}* (x${item.qty}) - ₹${itemTotal.toLocaleString('en-IN')}\n`;
        total += itemTotal;
    });
    msg += `\n💰 *Grand Total: ₹${total.toLocaleString('en-IN')}*\n\nPlease confirm product availability & dispatch details. Thank you!`;

    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function Products() {
    window.location.href = 'products.html';
}

// --- OPTIMIZED 60-120FPS BACKGROUND CANVAS PARTICLES ---
function initBackgroundParticles() {
    if (document.getElementById('bgCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'bgCanvas';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d', { alpha: true });
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }, 150);
    }, { passive: true });

    const numParticles = 25;
    const particles = [];

    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 1,
            speedY: Math.random() * 0.35 + 0.1,
            speedX: (Math.random() - 0.5) * 0.15,
            alpha: Math.random() * 0.5 + 0.2,
            color: Math.random() > 0.35 ? 'rgba(255, 153, 0,' : 'rgba(255, 255, 255,'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < numParticles; i++) {
            const p = particles[i];
            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.y < -10) {
                p.y = height + 10;
                p.x = Math.random() * width;
            }
            if (p.x < 0 || p.x > width) {
                p.speedX *= -1;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.alpha + ')';
            ctx.fill();
        }

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

// --- OPTIMIZED 3D CARD TILT LEVITATION EFFECT ---
function init3DTiltEffect() {
    const tiltElements = document.querySelectorAll('.product-card, .category-card, .stat-item, .logo');

    tiltElements.forEach(el => {
        let ticking = false;

        el.addEventListener('mousemove', e => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    const rotateX = (-y / rect.height) * 10;
                    const rotateY = (x / rect.width) * 10;

                    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px) scale(1.02)`;
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        el.addEventListener('mouseleave', () => {
            requestAnimationFrame(() => {
                el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
            });
        }, { passive: true });
    });
}

// --- LIGHTWEIGHT SCROLL REVEAL OBSERVER ---
function initScrollReveal() {
    const cards = document.querySelectorAll('.product-card, .category-card, .stat-item, .contact-container, .content-container');
    
    cards.forEach((card, idx) => {
        card.classList.add('reveal-up');
        card.style.transitionDelay = `${(idx % 4) * 0.05}s`;
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initBackgroundParticles();

    const storedView = localStorage.getItem('smf_view_mode');
    if (storedView) {
        setView(storedView);
    } else {
        if (window.innerWidth <= 768) {
            setView('list');
        } else {
            setView('grid');
        }
    }

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    requestAnimationFrame(() => {
        init3DTiltEffect();
        initScrollReveal();
    });
});

// Close modal on outside click
window.onclick = function (event) {
    const modal = document.getElementById('productModal');
    if (event.target == modal) closeModal();
}