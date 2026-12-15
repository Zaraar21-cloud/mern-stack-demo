// All products. Prices are in rupees. "mrp" is the price before the discount.
export const products = [
    { id: "sneakers", name: "Canvas Low-Top Sneakers", price: 2499, mrp: 3999, category: "wear", rating: 4.7, sizes: [6, 7, 8, 9, 10, 11], text: "Canvas and suede sneakers for everyday wear.", facts: ["Canvas and suede upper", "Rubber sole", "Fits true to size"] },
    { id: "watch", name: "Analogue Watch, Blue Strap", price: 3299, mrp: 4999, category: "wear", rating: 4.6, text: "A plain white dial on a blue leather strap.", facts: ["Steel case", "Leather strap", "Water resistant"] },
    { id: "headphones", name: "Wireless Over-Ear Headphones", price: 4999, mrp: 7999, category: "tech", rating: 4.8, text: "Soft pads, warm sound and a full day of battery.", facts: ["30 hour battery", "Folds flat", "Works wired or wireless"] },
    { id: "lamp", name: "Enamel Table Lamp", price: 1799, mrp: 2499, category: "home", rating: 4.9, text: "A dimmable lamp for your desk or bedside table.", facts: ["Enamelled steel", "Dimmable", "2 metre cord"] },
    { id: "kettle", name: "Enamel Kettle, 1.8 L", price: 1299, mrp: 1899, category: "home", rating: 4.5, text: "A whistling stovetop kettle with a wooden handle.", facts: ["1.8 litres", "Wooden handle", "Works on gas and induction"] },
    { id: "skates", name: "Leather Roller Skates", price: 3499, mrp: 4999, category: "wear", rating: 4.7, sizes: [5, 6, 7, 8, 9], text: "Classic four-wheel skates for outdoor use.", facts: ["Leather boot", "Soft outdoor wheels", "Red laces"] },
    { id: "backpack", name: "Roll-Top Backpack, 22 L", price: 2299, mrp: 3499, category: "wear", rating: 4.8, text: "A waxed canvas backpack that keeps the rain out.", facts: ["22 litres", "Waxed canvas", "Laptop sleeve"] },
    { id: "camera", name: "35mm Film Camera", price: 8999, mrp: 11999, category: "tech", rating: 4.6, text: "A compact film camera with a metal body.", facts: ["Uses 35mm film", "Metal body", "40mm lens"] },
    { id: "fan", name: "Metal Desk Fan", price: 1899, mrp: 2599, category: "home", rating: 4.4, text: "A small desk fan with three speeds.", facts: ["Three speeds", "Tilting head", "Metal blades"] },
    { id: "chair", name: "Birch Lounge Chair", price: 7499, mrp: 9999, category: "home", rating: 4.9, text: "A low chair in moulded birch with steel legs.", facts: ["Birch plywood", "Steel legs", "Arrives assembled"] },
    { id: "radio", name: "Portable FM Radio", price: 2799, mrp: 3999, category: "tech", rating: 4.5, text: "An FM radio that is also a Bluetooth speaker.", facts: ["FM and Bluetooth", "20 hour battery", "Leather handle"] },
    { id: "sunglasses", name: "Round Sunglasses, Blue", price: 1199, mrp: 1999, category: "wear", rating: 4.6, text: "Round sunglasses with a thick blue frame.", facts: ["Acetate frame", "UV400 lenses", "Case included"] }
];

// "pictures" are the products shown on the home page card
export const categories = [
    { id: "wear", name: "Fashion", pictures: ["sneakers", "watch", "backpack", "sunglasses"] },
    { id: "home", name: "Home", pictures: ["lamp", "kettle", "chair", "fan"] },
    { id: "tech", name: "Electronics", pictures: ["headphones", "camera", "radio"] }
];

// The products that come out of the box on the home page
export const heroProducts = ["headphones", "sneakers", "lamp", "camera", "kettle"];

// "days" is how long it takes to arrive
export const deliveryOptions = {
    standard: { name: "Standard delivery", days: 4, price: 79, icon: "truck" },
    fast: { name: "Next day delivery", days: 1, price: 149, icon: "fast" }
};

export const freeDeliveryFrom = 1999;

export const states = ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];

export function findProduct(id) {
    return products.find(product => product.id === id);
}
