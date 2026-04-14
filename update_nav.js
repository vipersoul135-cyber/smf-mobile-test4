const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const newNav = `    <nav class="navbar">
        <div class="nav-links" id="nav-links">
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="gym.html">Memberships</a>
            <a href="store.html">Supplements</a>
            <a href="trainers.html">Trainers</a>
            <a href="gallery.html">Gallery</a>
            <a href="contact.html">Contact Us</a>
        </div>

        <a href="index.html" class="nav-brand" style="text-align: center; line-height: 1.2;">
            <div style="font-size: 1.5rem;">SMF GYM & SUPPLEMENTS</div>
            <div style="font-size: 0.8rem; color: var(--accent-color); font-weight: 500; letter-spacing: 1px;">SRI BABU POWER LIFTING ACADEMY</div>
        </a>

        <div class="nav-icons" style="min-width: 80px; justify-content: flex-end;">
            <a href="cart.html" class="cart-icon-wrapper" title="Cart">
                🛒
                <span class="cart-count" id="cart-badge">0</span>
            </a>
            <div class="hamburger" id="hamburger">☰</div>
        </div>
    </nav>`;

files.forEach(file => {
    let content = fs.readFileSync(path.join(dir, file), 'utf-8');
    
    // Regex to match the existing navbar
    const navRegex = /<nav class="navbar">[\s\S]*?<\/nav>/;
    
    if (navRegex.test(content)) {
        content = content.replace(navRegex, newNav);
        fs.writeFileSync(path.join(dir, file), content);
        console.log('Updated nav in', file);
    }
});
