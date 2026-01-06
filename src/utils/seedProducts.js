// import { db } from '../lib/firebase';
// import { collection, addDoc, getDocs, writeBatch, doc } from 'firebase/firestore';

// // Import local images (Use the ones we just downloaded)
// import skincareImg from '../assets/images/skincare.png';
// import makeupImg from '../assets/images/makeup.png';
// import setImg from '../assets/images/set.png';
// import accessoryImg from '../assets/images/accessory.png';

// // Helper to assign images based on category
// const getImageForCategory = (category) => {
//     if (category === 'Skincare') return skincareImg;
//     if (category === 'Makeup') return makeupImg;
//     if (category === 'Sets') return setImg;
//     if (category === 'Accessories') return accessoryImg;
//     return skincareImg;
// };

// const products = [
//     // SKINCARE (10 items)
//     { name: "Luminous Silk Hydrating Cream", price: 48.00, category: "Skincare", isNew: true, desc: "Deeply hydrating cream that leaves skin silky smooth and radiant." },
//     { name: "Midnight Recovery Serum", price: 65.00, category: "Skincare", isNew: false, desc: "Repair and rejuvenate your skin overnight with this potent botanical serum." },
//     { name: "Rose Petal Toner", price: 32.00, category: "Skincare", isNew: false, desc: "Gentle balancing toner infused with real rose petals." },
//     { name: "Vitamin C Glow Drops", price: 55.00, category: "Skincare", isNew: true, desc: "Concentrated Vitamin C serum for instant brightness and long-term clarity." },
//     { name: "Purifying Clay Mask", price: 42.00, category: "Skincare", isNew: false, desc: "Detoxify pores without stripping moisture using rare earth clays." },
//     { name: "Hyaluronic Acid Booster", price: 88.00, category: "Skincare", isNew: true, desc: "Intense moisture boost for plumper, younger-looking skin." },
//     { name: "Gentle Foaming Cleanser", price: 28.00, category: "Skincare", isNew: false, desc: "Daily cleanser that removes impurities while maintaining skin barrier." },
//     { name: "Peptide Eye Cream", price: 52.00, category: "Skincare", isNew: false, desc: "Target fine lines and dark circles with advanced peptide technology." },
//     { name: "Exfoliating Enzyme Scrub", price: 38.00, category: "Skincare", isNew: false, desc: "Natural fruit enzymes gently dissolve dead skin cells." },
//     { name: "SPF 50 Invisible Shield", price: 45.00, category: "Skincare", isNew: true, desc: "Broad spectrum protection that feels like nothing on the skin." },

//     // MAKEUP (10 items)
//     { name: "Velvet Matte Lipstick - Rouge", price: 34.00, category: "Makeup", isNew: true, desc: "Long-wearing matte lipstick with a comfortable, non-drying finish." },
//     { name: "Sheer Glow Foundation", price: 58.00, category: "Makeup", isNew: false, desc: "Buildable coverage that mimics the natural look of skin." },
//     { name: "Volumizing Mascara", price: 26.00, category: "Makeup", isNew: false, desc: "Dramatic volume and length without clumping." },
//     { name: "Cream Blush Stick - Peony", price: 32.00, category: "Makeup", isNew: true, desc: "Multi-use cream colour for cheeks and lips." },
//     { name: "Liquid Eyeliner Precision", price: 24.00, category: "Makeup", isNew: false, desc: "Ultra-fine tip for creating the perfect wing every time." },
//     { name: "Highlighter Beam", price: 36.00, category: "Makeup", isNew: true, desc: "Liquid highlighter for a dewy, glass-skin effect." },
//     { name: "Eyeshadow Palette - Nudes", price: 68.00, category: "Makeup", isNew: true, desc: "12 essential neutral shades in matte and shimmer finishes." },
//     { name: "Brow Sculpting Gel", price: 22.00, category: "Makeup", isNew: false, desc: "Keep brows in place all day with this clear, flexible gel." },
//     { name: "Setting Powder Translucent", price: 40.00, category: "Makeup", isNew: false, desc: "Blur imperfections and lock makeup in place." },
//     { name: "Lip Gloss - Crystal", price: 20.00, category: "Makeup", isNew: false, desc: "High shine gloss without the stickiness." },

//     // SETS (10 items)
//     { name: "The Essentials Kit", price: 120.00, category: "Sets", isNew: true, desc: "Our best-selling cleanser, toner, and moisturizer in one set." },
//     { name: "Glow Getter Bundle", price: 145.00, category: "Sets", isNew: true, desc: "Everything you need for radiant skin, including Vitamin C serum." },
//     { name: "Nighttime Repair Collection", price: 180.00, category: "Sets", isNew: false, desc: "Luxury PM routine for deep restoration while you sleep." },
//     { name: "Travel Mini Set", price: 45.00, category: "Sets", isNew: false, desc: "Your favorite skincare basics in TSA-approved sizes." },
//     { name: "Spa Day at Home", price: 95.00, category: "Sets", isNew: false, desc: "Includes clay mask, facial oil, and headband." },
//     { name: "Lip Trio Set", price: 85.00, category: "Sets", isNew: true, desc: "Three full-sized lip products in coordinating shades." },
//     { name: "Eye Care Duo", price: 75.00, category: "Sets", isNew: false, desc: "Eye cream and cooling roller for bright, awake eyes." },
//     { name: "Makeup Starter Kit", price: 150.00, category: "Sets", isNew: false, desc: "Foundation, mascara, and blush for a complete look." },
//     { name: "Ultimate Hydration Box", price: 110.00, category: "Sets", isNew: true, desc: "Layering hydration products for dry, thirsty skin." },
//     { name: "Luxury Gifting Edition", price: 250.00, category: "Sets", isNew: true, desc: "Premium limited edition set with gold-infused products." },

//     // ACCESSORIES (10 items)
//     { name: "Rose Quartz Roller", price: 35.00, category: "Accessories", isNew: false, desc: "Facial massage tool to reduce puffiness and tension." },
//     { name: "Silk Sleep Mask", price: 45.00, category: "Accessories", isNew: true, desc: "Protect your eyes and skin while you sleep." },
//     { name: "Makeup Brush Set", price: 85.00, category: "Accessories", isNew: true, desc: "Professional grade synthetic brushes for flawless application." },
//     { name: "Konjac Sponge", price: 12.00, category: "Accessories", isNew: false, desc: "Gentle exfoliating sponge for daily cleansing." },
//     { name: "Cosmetic Bag - Leather", price: 65.00, category: "Accessories", isNew: true, desc: "Chic travel case for your beauty essentials." },
//     { name: "Hair Turban", price: 25.00, category: "Accessories", isNew: false, desc: "Microfiber towel to dry hair quickly without frizz." },
//     { name: "Facial Steamer", price: 120.00, category: "Accessories", isNew: false, desc: "Professional quality steamer for deep pore cleansing." },
//     { name: "Gua Sha Tool", price: 28.00, category: "Accessories", isNew: false, desc: "Sculpting tool for lifting and firming facial contours." },
//     { name: "Makeup Blender Sponge", price: 18.00, category: "Accessories", isNew: false, desc: "Perfectly blended foundation with this soft sponge." },
//     { name: "LED Mirror Compact", price: 55.00, category: "Accessories", isNew: true, desc: "Touch-up anywhere with perfect lighting." }
// ];

// export const seedProducts = async () => {
//     try {
//         if (!confirm("This will clear all existing products and add 40 sample items to Firestore. Continue?")) return;

//         // 1. Clear Collection
//         const querySnapshot = await getDocs(collection(db, "products"));
//         const batchSize = 500;
//         const deleteBatch = writeBatch(db);
//         querySnapshot.forEach((document) => {
//             deleteBatch.delete(doc(db, "products", document.id));
//         });
//         await deleteBatch.commit();

//         // 2. Add New Products
//         const addBatch = writeBatch(db);
//         products.forEach((p) => {
//             const docRef = doc(collection(db, "products"));
//             addBatch.set(docRef, {
//                 name: p.name,
//                 price: p.price,
//                 category: p.category,
//                 description: p.desc,
//                 isNew: p.isNew,
//                 createdAt: new Date(),
//                 image: getImageForCategory(p.category)
//             });
//         });
//         await addBatch.commit();

//         alert("Database seeded successfully with images!");
//         window.location.reload();
//     } catch (error) {
//         console.error("Error seeding:", error);
//         alert("Error seeding: " + error.message);
//     }
// };
