const fs = require('fs');
const path = require('path');

const baseContent = fs.readFileSync(path.join(__dirname, 'contact.html'), 'utf-8');

const regexNavFooter = /([\s\S]*?<main>)[\s\S]*?(<\/main>[\s\S]*)/;
const match = baseContent.match(regexNavFooter);

if (!match) {
    console.error("Failed to parse base template");
    process.exit(1);
}

const headerPart = match[1];
const footerPart = match[2];

const aboutContent = `
        <h1 class="section-title">Our Legacy</h1>
        <div style="max-width: 800px; margin: 0 auto; text-align: center;">
            <p style="font-size: 1.2rem; margin-bottom: 2rem;">Welcome to the Sri Babu Power Lifting Academy. Here at SMF Gym, we believe that true strength is forged in the fires of discipline and dedication. Founded on the principles of hardcore powerlifting, we've evolved into a premier fitness sanctuary without losing our gritty, iron-pumping roots.</p>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; margin-top: 3rem;">
                <div class="product-card" style="padding: 2rem; cursor: default;">
                    <h3 style="color: var(--accent-color); font-size: 2rem; margin-bottom: 1rem;">10+</h3>
                    <p>Years of Legacy</p>
                </div>
                <div class="product-card" style="padding: 2rem; cursor: default;">
                    <h3 style="color: var(--accent-color); font-size: 2rem; margin-bottom: 1rem;">500+</h3>
                    <p>Active Members</p>
                </div>
                <div class="product-card" style="padding: 2rem; cursor: default;">
                    <h3 style="color: var(--accent-color); font-size: 2rem; margin-bottom: 1rem;">150+</h3>
                    <p>Premium Supplements</p>
                </div>
            </div>
        </div>
`;

const trainersContent = `
        <h1 class="section-title">Meet The Elite</h1>
        <p style="text-align:center; color:var(--text-muted); max-width:600px; margin:0 auto 3rem;">Our trainers are IFBB Pro certified and specialized in various disciplines to push you past your limits.</p>
        <div class="product-grid">
            <div class="product-card" style="cursor: default;">
                <img src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Trainer" class="product-card-img" style="height:350px; object-position: top;">
                <div class="product-card-body" style="text-align: center;">
                    <h3 class="product-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">Marcus "The Mountain"</h3>
                    <span class="product-category" style="color: var(--accent-color); margin-bottom: 1rem;">Head Powerlifting Coach</span>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Specializes in pure raw strength, 1RM breaking, and strongman mechanics.</p>
                </div>
            </div>
            <div class="product-card" style="cursor: default;">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Trainer" class="product-card-img" style="height:350px; object-position: top;">
                <div class="product-card-body" style="text-align: center;">
                    <h3 class="product-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">Sarah Jenkins</h3>
                    <span class="product-category" style="color: var(--accent-color); margin-bottom: 1rem;">Elite HIIT Specialist</span>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Expert in explosive agility, cardio conditioning, and lean muscle building.</p>
                </div>
            </div>
            <div class="product-card" style="cursor: default;">
                <img src="https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Trainer" class="product-card-img" style="height:350px; object-position: top;">
                <div class="product-card-body" style="text-align: center;">
                    <h3 class="product-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">David Chen</h3>
                    <span class="product-category" style="color: var(--accent-color); margin-bottom: 1rem;">IFBB Pro Bodybuilder</span>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Master of hypertrophy, advanced macro dieting, and stage preparation.</p>
                </div>
            </div>
        </div>
`;

const galleryContent = `
        <h1 class="section-title">The Facility</h1>
        <p style="text-align:center; color:var(--text-muted); max-width:600px; margin:0 auto 3rem;">Take a look inside the Sri Babu Power Lifting Academy.</p>
        <div style="column-count: 2; column-gap: 1.5rem;">
            <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" style="width: 100%; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);" alt="Gym">
            <img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" style="width: 100%; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);" alt="Gym">
            <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" style="width: 100%; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);" alt="Gym">
            <img src="https://images.unsplash.com/photo-1536556482683-1191c94ea264?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" style="width: 100%; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid var(--border-color);" alt="Gym">
        </div>
`;

fs.writeFileSync(path.join(__dirname, 'about.html'), headerPart + aboutContent + footerPart);
fs.writeFileSync(path.join(__dirname, 'trainers.html'), headerPart + trainersContent + footerPart);
fs.writeFileSync(path.join(__dirname, 'gallery.html'), headerPart + galleryContent + footerPart);

console.log("Pages generated successfully.");
