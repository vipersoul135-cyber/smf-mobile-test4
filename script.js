// Shared Javascript for SMF Supplement Website - Floating & Full Animation Suite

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
        
        // Trigger Pop animation
        badge.classList.remove('pop');
        void badge.offsetWidth; // trigger reflow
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
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 153, 0, 0.5);
        box-shadow: 0 20px 40px rgba(0,0,0,0.7), 0 0 20px rgba(255, 153, 0, 0.3);
        border-radius: 16px;
        padding: 14px 20px;
        display: flex;
        align-items: center;
        gap: 15px;
        z-index: 3000;
        color: #fff;
        font-family: 'Inter', sans-serif;
        transform: translateY(40px) scale(0.9);
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        pointer-events: none;
    `;

    toast.innerHTML = `
        <div style="width: 44px; height: 44px; border-radius: 10px; background: rgba(255,153,0,0.15); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
            <img src="${img}" style="max-width: 32px; max-height: 32px; object-fit: contain;">
        </div>
        <div style="display: flex; flex-direction: column;">
            <span style="font-size: 11px; text-transform: uppercase; color: #ff9900; font-weight: 700; letter-spacing: 0.5px;">✓ Added to Cart</span>
            <span style="font-size: 14px; font-weight: 700; color: #fff; line-height: 1.2;">${name}</span>
            <span style="font-size: 12px; color: #a0aec0;">₹${price}</span>
        </div>
    `;

    document.body.appendChild(toast);

    // Slide up into view
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0) scale(1)';
    });

    // Auto dismiss after 2.5 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px) scale(0.95)';
        setTimeout(() => toast.remove(), 400);
    }, 2500);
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
        imgEl.style.transform = 'scale(0.9)';
        setTimeout(() => {
            imgEl.src = modalImages[currentImageIndex];
            imgEl.style.opacity = '1';
            imgEl.style.transform = 'scale(1)';
        }, 150);
    }
    if (counterEl) counterEl.innerText = `${currentImageIndex + 1} / ${modalImages.length}`;
}

function changeImage(dir) {
    currentImageIndex += dir;
    if (currentImageIndex < 0) currentImageIndex = modalImages.length - 1;
    if (currentImageIndex >= modalImages.length) currentImageIndex = 0;
    updateModalImage();
}

// --- CART PAGE LOGIC ---
function renderCartPage() {
    const container = document.getElementById('cartItemsList');
    const subtotalEl = document.getElementById('subtotal');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:60px 20px; background: rgba(22, 28, 38, 0.7); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; margin: 30px auto; max-width: 600px;">
                <div style="font-size: 50px; margin-bottom: 15px;">🛒</div>
                <h3 style="color: #fff; font-size: 22px; margin-bottom: 8px;">Your Shopping Cart is Empty</h3>
                <p style="color: #a0aec0; font-size: 14px; margin-bottom: 25px;">Explore our premium supplement catalog to gear up your training.</p>
                <a href="products.html" class="btn-primary" style="display: inline-block; padding: 12px 30px; font-size: 16px; margin-top: 0;">Explore Products</a>
            </div>
        `;
        if (subtotalEl) subtotalEl.innerText = '0';
        return;
    }

    let html = '';
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.qty;
        grandTotal += itemTotal;
        html += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="price">₹${item.price}</p>
                    <div class="qty-control">
                        <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                        <span style="font-weight:700; color:#fff; padding:0 8px;">${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                    </div>
                </div>
                <div style="text-align:right">
                    <p style="font-weight:bold; color: var(--primary); font-size: 20px;">₹${itemTotal}</p>
                    <button onclick="removeFromCart(${index})" style="background:rgba(255,0,0,0.1); border:1px solid rgba(255,0,0,0.3); color:#ff4d4d; border-radius:6px; padding:6px 12px; cursor:pointer; font-size:12px; margin-top:10px; transition: all 0.2s;">Remove</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
    if (subtotalEl) subtotalEl.innerText = grandTotal;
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
        msg += `${i + 1}. *${item.name}* (x${item.qty}) - ₹${item.price * item.qty}\n`;
        total += item.price * item.qty;
    });
    msg += `\n💰 *Grand Total: ₹${total}*\n\nPlease confirm availability & delivery details. Thank you!`;

    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function Products() {
    window.location.href = 'products.html';
}

// --- BACKGROUND CANVAS PARTICLES EFFECT ---
function initBackgroundParticles() {
    if (document.getElementById('bgCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'bgCanvas';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const numParticles = 40;
    const particles = [];

    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.5 + 0.5,
            speedY: Math.random() * 0.4 + 0.1,
            speedX: (Math.random() - 0.5) * 0.2,
            alpha: Math.random() * 0.6 + 0.2,
            color: Math.random() > 0.3 ? '#ff9900' : '#ffffff'
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.y -= p.speedY;
            p.x += p.speedX;

            if (p.y < 0) {
                p.y = height + 10;
                p.x = Math.random() * width;
            }
            if (p.x < 0 || p.x > width) {
                p.speedX *= -1;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// --- 3D CARD TILT LEVITATION EFFECT ---
function init3DTiltEffect() {
    const tiltElements = document.querySelectorAll('.product-card, .category-card, .stat-item, .logo');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (-y / rect.height) * 12;
            const rotateY = (x / rect.width) * 12;

            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.03)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
        });
    });
}

// --- SCROLL REVEAL OBSERVER ---
function initScrollReveal() {
    const cards = document.querySelectorAll('.product-card, .category-card, .stat-item, .contact-container, .content-container, .social-bottom');
    
    cards.forEach((card, idx) => {
        card.classList.add('reveal-up');
        card.style.transitionDelay = `${(idx % 4) * 0.08}s`;
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-in');
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    initBackgroundParticles();

    // View mode set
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

    // Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Init animations
    setTimeout(() => {
        init3DTiltEffect();
        initScrollReveal();
    }, 100);
});

// Close modal on outside click
window.onclick = function (event) {
    const modal = document.getElementById('productModal');
    if (event.target == modal) closeModal();
}