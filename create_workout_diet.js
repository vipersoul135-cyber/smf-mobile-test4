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

const workoutContent = `
        <h1 class="section-title">Sample Workout Plan</h1>
        <div class="product-card" style="max-width: 800px; margin: 0 auto; padding: 3rem; cursor: default;">
            <h3 style="color: var(--accent-color); font-size: 2rem; margin-bottom: 2rem; text-transform: uppercase; text-align: center;">Full Body Power</h3>
            <ul style="color: var(--text-main); font-size: 1.2rem; line-height: 2.5; list-style-type: none; padding: 0;">
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>Squats:</strong> 4 sets x 8 reps <span style="float: right; color: var(--text-muted); font-size: 1rem;">Quadriceps, Glutes</span></li>
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>Deadlifts:</strong> 3 sets x 5 reps <span style="float: right; color: var(--text-muted); font-size: 1rem;">Lower Back, Hamstrings</span></li>
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>Bench Press:</strong> 4 sets x 8 reps <span style="float: right; color: var(--text-muted); font-size: 1rem;">Chest, Triceps</span></li>
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>Pull-ups:</strong> 3 sets to failure <span style="float: right; color: var(--text-muted); font-size: 1rem;">Back, Biceps</span></li>
                <li style="padding: 1rem 0;"><strong>Core Plank:</strong> 3 sets x 60 sec <span style="float: right; color: var(--text-muted); font-size: 1rem;">Core</span></li>
            </ul>
            <div style="text-align: center; margin-top: 3rem;">
                <a href="trainers.html" class="btn btn-secondary" style="font-size: 1.1rem; padding: 1rem 2rem;">Hire A Personal Trainer</a>
            </div>
        </div>
`;

const dietContent = `
        <h1 class="section-title">Sample Diet Chart</h1>
        <div class="product-card" style="max-width: 800px; margin: 0 auto; padding: 3rem; cursor: default;">
            <h3 style="color: var(--accent-color); font-size: 2rem; margin-bottom: 2rem; text-transform: uppercase; text-align: center;">Bulking Macros</h3>
            <ul style="color: var(--text-main); font-size: 1.2rem; line-height: 2.5; list-style-type: none; padding: 0;">
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>☀️ Breakfast:</strong> 4 Eggs, Oats, Banana <span style="float: right; color: var(--text-muted); font-size: 1rem;">550 kcal / 35g Protein</span></li>
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>⚡ Pre-Workout:</strong> Apple, Black Coffee <span style="float: right; color: var(--text-muted); font-size: 1rem;">100 kcal / 2g Protein</span></li>
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>💪 Post-Workout:</strong> 2 Scoops Whey, Rice <span style="float: right; color: var(--text-muted); font-size: 1rem;">400 kcal / 50g Protein</span></li>
                <li style="border-bottom: 1px solid var(--border-color); padding: 1rem 0;"><strong>🥗 Lunch:</strong> Chicken Breast, Broccoli <span style="float: right; color: var(--text-muted); font-size: 1rem;">450 kcal / 45g Protein</span></li>
                <li style="padding: 1rem 0;"><strong>🌙 Dinner:</strong> Grilled Fish, Asparagus <span style="float: right; color: var(--text-muted); font-size: 1rem;">380 kcal / 40g Protein</span></li>
            </ul>
            <div style="text-align: center; margin-top: 3rem;">
                <a href="store.html" class="btn" style="font-size: 1.1rem; padding: 1rem 2rem;">Shop Premium Supplements</a>
            </div>
        </div>
`;

fs.writeFileSync(path.join(__dirname, 'workout.html'), headerPart + workoutContent + footerPart);
fs.writeFileSync(path.join(__dirname, 'diet.html'), headerPart + dietContent + footerPart);

console.log("Workout and Diet pages generated.");
