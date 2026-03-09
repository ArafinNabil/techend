// ========== PRODUCT DATA FILE ==========
// This file contains all product data that can be reused across pages

const productData = [
    // iPhone Products
    {
        id: 1,
        name: "iPhone 16 Pro",
        price: 999,
        category: "iphone",
        image: "📱",
        description: "Latest flagship with advanced camera and powerful performance",
        shortDesc: "Latest flagship with advanced camera",
        specs: ["6.3 inch", "A18 Pro", "48MP"],
        rating: 4.8,
        reviews: 234,
        details: {
            displaySize: "6.3-inch Super Retina XDR display",
            processor: "Apple A18 Pro chip",
            camera: "48MP main + 12MP ultra-wide + 12MP telephoto",
            battery: "Up to 29 hours battery life",
            storage: ["256GB", "512GB", "1TB"],
            colors: ["Space Black", "Silver", "Gold", "Rose Gold"],
            features: ["Action Button", "Advanced Camera Controls", "ProRAW", "ProRes Video"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [999, 1099, 1199]
        }
    },
    {
        id: 2,
        name: "iPhone 15",
        price: 799,
        category: "iphone",
        image: "📱",
        description: "Powerful performance and stunning design at great value",
        shortDesc: "Powerful performance at great value",
        specs: ["6.1 inch", "A17 Pro", "48MP"],
        rating: 4.7,
        reviews: 189,
        details: {
            displaySize: "6.1-inch Liquid Retina display",
            processor: "Apple A17 Pro chip",
            camera: "48MP main + 12MP ultra-wide",
            battery: "Up to 20 hours battery life",
            storage: ["128GB", "256GB", "512GB"],
            colors: ["Black", "White", "Blue", "Pink", "Yellow"],
            features: ["Dynamic Island", "USB-C", "Ceramic Shield", "Fast Charging"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [799, 899, 999]
        }
    },
    {
        id: 3,
        name: "iPhone 15 Plus",
        price: 899,
        category: "iphone",
        image: "📱",
        description: "Larger screen with all the same great features as iPhone 15",
        shortDesc: "Larger screen, same great features",
        specs: ["6.7 inch", "A17 Pro", "48MP"],
        rating: 4.6,
        reviews: 156,
        details: {
            displaySize: "6.7-inch Liquid Retina display",
            processor: "Apple A17 Pro chip",
            camera: "48MP main + 12MP ultra-wide",
            battery: "Up to 26 hours battery life",
            storage: ["128GB", "256GB", "512GB"],
            colors: ["Black", "White", "Blue", "Pink", "Yellow"],
            features: ["Dynamic Island", "USB-C", "Ceramic Shield", "Fast Charging"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [899, 999, 1099]
        }
    },

    // iPad Products
    {
        id: 4,
        name: "iPad Pro 12.9",
        price: 1099,
        category: "ipad",
        image: "📲",
        description: "Premium tablet for professionals with exceptional processing power",
        shortDesc: "Premium tablet for professionals",
        specs: ["12.9 inch", "M2", "Apple Pencil"],
        rating: 4.9,
        reviews: 312,
        details: {
            displaySize: "12.9-inch Liquid Retina XDR display",
            processor: "Apple M2 chip",
            camera: "12MP Wide + 10MP Ultra Wide",
            battery: "Up to 10 hours battery life",
            storage: ["128GB", "256GB", "512GB", "1TB", "2TB"],
            colors: ["Space Gray", "Silver"],
            features: ["ProMotion 120Hz", "Apple Pencil Support", "Magic Keyboard Compatible", "Thunderbolt"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [1099, 1199, 1299, 1399, 1499]
        }
    },
    {
        id: 5,
        name: "iPad Air",
        price: 599,
        category: "ipad",
        image: "📲",
        description: "Versatile and powerful tablet for creative professionals and everyday users",
        shortDesc: "Versatile and powerful",
        specs: ["10.9 inch", "M1", "Touch ID"],
        rating: 4.7,
        reviews: 267,
        details: {
            displaySize: "10.9-inch Liquid Retina display",
            processor: "Apple M1 chip",
            camera: "12MP Wide + 12MP Ultra Wide",
            battery: "Up to 10 hours battery life",
            storage: ["64GB", "256GB"],
            colors: ["Space Gray", "Silver", "Pink", "Blue", "Purple"],
            features: ["ProMotion 60Hz", "Touch ID", "Apple Pencil Support", "USB-C"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [599, 749]
        }
    },
    {
        id: 6,
        name: "iPad Mini",
        price: 499,
        category: "ipad",
        image: "📲",
        description: "Compact and powerful tablet perfect for portability and performance",
        shortDesc: "Compact powerhouse",
        specs: ["8.3 inch", "A17 Pro", "Portable"],
        rating: 4.8,
        reviews: 198,
        details: {
            displaySize: "8.3-inch Liquid Retina display",
            processor: "Apple A17 Pro chip",
            camera: "12MP Wide + 12MP Ultra Wide",
            battery: "Up to 10 hours battery life",
            storage: ["128GB", "256GB", "512GB"],
            colors: ["Space Gray", "Pink", "Purple", "Starlight"],
            features: ["Touch ID", "Apple Pencil Support", "USB-C", "Lightweight"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [499, 649, 799]
        }
    },

    // AirPods Products
    {
        id: 7,
        name: "AirPods Pro",
        price: 249,
        category: "airpods",
        image: "🎧",
        description: "Premium wireless earbuds with active noise cancellation",
        shortDesc: "Active noise cancellation",
        specs: ["ANC", "Spatial Audio", "6h Battery"],
        rating: 4.7,
        reviews: 445,
        details: {
            type: "True Wireless Earbuds",
            processor: "H2 chip",
            audioFeatures: "Adaptive Audio, Conversation Awareness, Personalized Volume",
            battery: "6 hours listening time (ANC on), 30 hours with case",
            charging: "Lightning Case with MagSafe",
            colors: ["White"],
            features: ["Active Noise Cancellation", "Spatial Audio", "Transparency Mode", "Adaptive Audio", "Touch Control"],
            warranty: "2 Year Limited Warranty",
            inStock: true,
            price_variants: [249]
        }
    },
    {
        id: 8,
        name: "AirPods Max",
        price: 549,
        category: "airpods",
        image: "🎧",
        description: "Premium over-ear headphones with exceptional sound quality and design",
        shortDesc: "Premium over-ear audio",
        specs: ["40h Battery", "Spatial Audio", "Premium Design"],
        rating: 4.9,
        reviews: 523,
        details: {
            type: "Over-Ear Headphones",
            processor: "H2 chip",
            audioFeatures: "Spatial Audio with Dynamic Head Tracking, Adaptive Audio",
            battery: "20 hours listening time, 40 hours standby",
            charging: "USB-C Lightning connector",
            colors: ["Space Gray", "Silver", "Midnight", "Blue", "Orange", "Green"],
            features: ["Active Noise Cancellation", "Spatial Audio", "Transparency Mode", "Digital Crown", "Premium Build"],
            warranty: "1 Year Limited Warranty",
            inStock: true,
            price_variants: [549]
        }
    },
    {
        id: 9,
        name: "AirPods (3rd Gen)",
        price: 169,
        category: "airpods",
        image: "🎧",
        description: "Immersive audio experience with up to 6 hours of battery life",
        shortDesc: "Immersive audio experience",
        specs: ["6h Battery", "Adaptive Audio", "Lightweight"],
        rating: 4.6,
        reviews: 378,
        details: {
            type: "True Wireless Earbuds",
            processor: "H1 chip",
            audioFeatures: "Adaptive Audio, Automatic Switching",
            battery: "6 hours listening time, 30 hours with case",
            charging: "Lightning Case with MagSafe",
            colors: ["White"],
            features: ["Adaptive Audio", "Automatic Switching", "Spatial Audio (compatible)", "Touch Control", "Comfortable Fit"],
            warranty: "2 Year Limited Warranty",
            inStock: true,
            price_variants: [169]
        }
    }
];

// Helper function to get product by ID
function getProductById(id) {
    return productData.find(p => p.id === parseInt(id));
}

// Backwards-compatible global reference for older scripts
if (typeof window !== 'undefined' && typeof window.products === 'undefined') {
    window.productData = productData;
}

console.log('✓ Product data loaded - ' + productData.length + ' products available');