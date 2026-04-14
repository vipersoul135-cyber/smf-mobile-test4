// ========== CART STATE MANAGEMENT ========== //
let cart = JSON.parse(localStorage.getItem('smfgym_cart')) || [];

function saveCart() {
    localStorage.setItem('smfgym_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.innerText = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const existingId = cart.findIndex(item => item.id === productId);
    if (existingId >= 0) {
        cart[existingId].quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }
    
    saveCart();
    
    // Use Modern Toast Notification
    if (typeof showToast === 'function') {
        showToast(`🛒 ${quantity}x ${product.name} Added!`);
    } else {
        alert("Added to Cart!");
    }
}

// ========== GLOBAL UI SETUP ========== //
document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Initial Cart Badge Update
    updateCartBadge();
});

// ========== UTILITIES ========== //
function generateStars(rating) {
    let starsHtml = '';
    for(let i=1; i<=5; i++) {
        if (i <= Math.floor(rating)) starsHtml += '★';
        else starsHtml += '☆';
    }
    return starsHtml;
}

// ========== CATEGORY VIEW ENGINE ========== //
function initCategoryPage(categoryName) {
    let _isListView = false;
    
    window.toggleView = (viewMode) => {
        const grid = document.getElementById('main-product-grid');
        const btnGrid = document.getElementById('btn-grid');
        const btnList = document.getElementById('btn-list');
        
        if (viewMode === 'list') {
            _isListView = true;
            grid.classList.add('list-view');
            btnList.classList.add('active');
            btnGrid.classList.remove('active');
        } else {
            _isListView = false;
            grid.classList.remove('list-view');
            btnGrid.classList.add('active');
            btnList.classList.remove('active');
        }
    };

    const container = document.getElementById('main-product-grid');
    if (!container) return; // not on a category page
    
    const items = getProductsByCategory(categoryName);
    container.innerHTML = items.map(p => `
        <div class="product-card" onclick="window.location.href='product.html?id=${p.id}'">
            <img src="${p.image}" alt="${p.name}" class="product-card-img">
            <div class="product-card-body">
                <span class="product-category">${p.category}</span>
                <h3 class="product-title">${p.name}</h3>
                <div class="product-rating">
                    ${generateStars(p.rating)} <span>(${p.reviews})</span>
                </div>
                <div class="product-price-row">
                    <span class="product-price">$${p.price.toFixed(2)}</span>
                    <button class="btn btn-secondary" onclick="event.stopPropagation(); addToCart(${p.id})">Add</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ========== CUSTOMER REVIEWS LOGIC ========== //
function loadReviews(productId) {
    const reviews = JSON.parse(localStorage.getItem('smfgym_reviews_' + productId)) || [];
    return reviews;
}

function saveReview(productId, name, rating, text) {
    const reviews = loadReviews(productId);
    reviews.push({
        id: Date.now(),
        name,
        rating: parseInt(rating),
        text,
        date: new Date().toLocaleDateString()
    });
    localStorage.setItem('smfgym_reviews_' + productId, JSON.stringify(reviews));
}

// ========== TOAST ENGINE ========== //
function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    // Adding optional icon parsing if we want
    toast.innerText = message;
    
    container.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3000);
}
