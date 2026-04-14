const fs = require('fs');
const path = require('path');

const imgDir = path.join(__dirname, 'img');

// Define category mappings (how folder maps to our category name)
const categoryMappings = [
    { catName: 'Whey Protein', folder: 'whey' },
    { catName: 'Creatine', folder: 'creatine' },
    { catName: 'Mass Gainer', folder: 'mass gainer' },
    { catName: 'Pre-Workout', folder: 'pre' },
    { catName: 'BCAA', folder: 'bcca' },
    { catName: 'Equipment', folder: null } // Fallback for equipment
];

let productsContent = "// Global products database\nconst products = [];\n\n";

let idCounter = 1;
const brandPrefix = 'SMF Pro';

categoryMappings.forEach(mapping => {
    let images = [];

    if (mapping.folder) {
        try {
            const folderPath = path.join(imgDir, mapping.folder);
            const files = fs.readdirSync(folderPath);
            // filter for images
            images = files.filter(f => f.match(/\.(jpg|jpeg|png|webp|gif)$/i)).map(f => 'img/' + mapping.folder + '/' + f);
        } catch (e) {
            console.error('Error reading dir', mapping.folder);
        }
    }

    for (let i = 1; i <= 25; i++) {
        let price = (Math.random() * 50 + 20).toFixed(2);
        let rating = (Math.random() * 1.5 + 3.5).toFixed(1);

        // Decide image
        let imgUrl = '';
        if (images.length > 0) {
            // rotate through available images
            imgUrl = images[(i - 1) % images.length].replace(/\\/g, '/'); // ensure forward slashes
        } else {
            // Fallback placeholder
            imgUrl = 'https://placehold.co/400x400/111/4ade80?text=' + mapping.catName.replace(/ /g, '+') + '+' + i;
        }

        const prodObj = {
            id: idCounter,
            name: brandPrefix + ' ' + mapping.catName + ' Level ' + i,
            category: mapping.catName,
            price: parseFloat(price),
            rating: parseFloat(rating),
            reviews: Math.floor(Math.random() * 500) + 10,
            image: imgUrl,
            description: 'Experience the peak performance with the ' + brandPrefix + ' ' + mapping.catName + '. Carefully formulated to provide optimal results for your fitness journey. Our Amazon-grade standard ensures top-notch quality in every serving. Includes essential nutrients to keep you performing your best.',
            features: [
                "High Quality Ingredients",
                "Lab Tested for Purity",
                "Rapid Absorption",
                "Delicious Taste"
            ]
        };

        productsContent += 'products.push(' + JSON.stringify(prodObj, null, 4) + ');\n';
        idCounter++;
    }
});

productsContent += "\n";
productsContent += "// Utility function to get product by ID\n";
productsContent += "const getProductById = (id) => {\n";
productsContent += "    return products.find(p => p.id === parseInt(id));\n";
productsContent += "};\n\n";
productsContent += "// Utility function to get products by Category\n";
productsContent += "const getProductsByCategory = (cat) => {\n";
productsContent += "    return products.filter(p => p.category === cat);\n";
productsContent += "};\n";

fs.writeFileSync(path.join(__dirname, 'products.js'), productsContent);
console.log('Successfully rebuilt products.js with local images.');
