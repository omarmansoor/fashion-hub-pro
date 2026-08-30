export type Product = {
  name: string;
  price: string;
  image: string;
  category:
    | "Fashion"
    | "Mens"
    | "Electronics"
    | "Accessories"
    | "Mobile Covers"
    | "Samsung Covers"
    | "Smart Watch"
    | "Power Bank"
    | "Undergarments";
  sizes?: string[];
  // Label shown above the variant picker in the product modal — defaults to
  // "Size" when omitted (used for clothing). Set this for non-clothing
  // variants, e.g. "Wattage", "Cable Type", "Model".
  optionLabel?: string;
  description: string;
};

export const products: Product[] = [
  {
    name: "Premium Ladies Dress",
    price: "Rs. 4,999",
    category: "Fashion",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Elegant flowing dress made from soft, breathable fabric — perfect for formal occasions and everyday elegance.",
    image:
      "https://images.unsplash.com/photo-1667665970124-2273c6ef3489?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Ladies Embroidered Kurti",
    price: "Rs. 3,499",
    category: "Fashion",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Hand-embroidered kurti with intricate detailing, made from premium fabric for a graceful, traditional look.",
    image:
      "https://images.unsplash.com/photo-1552109870-dfa8590de1fb?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Men's Fashion Shirt",
    price: "Rs. 2,999",
    category: "Mens",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Slim-fit cotton shirt with a modern cut, ideal for office wear or casual outings.",
    image:
      "https://images.unsplash.com/photo-1622780432053-767528938f34?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Men's Casual Kurta",
    price: "Rs. 2,499",
    category: "Mens",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "Comfortable everyday kurta made from breathable cotton, perfect for casual and semi-formal wear.",
    image:
      "https://images.unsplash.com/photo-1770359993283-a2c2f386584e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Buds Pro 4",
    price: "Rs. 2,799",
    category: "Electronics",
    description:
      "True wireless earbuds with 3-voice changer, touch volume control and a compact charging case.",
    image: "/products/buds-pro-4.jpg",
  },
  {
    name: "Buds 3 Pro",
    price: "Rs. 2,499",
    category: "Electronics",
    description:
      "ANC/ENC wireless earbuds with deep noise reduction and touch control for calls and music.",
    image: "/products/buds-3-pro.jpg",
  },
  {
    name: "Buds 5 Pro",
    price: "Rs. 2,999",
    category: "Electronics",
    description:
      "Latest-generation ANC/ENC wireless earbuds with double dark noise reduction and touch control.",
    image: "/products/buds-5-pro.jpg",
  },
  {
    name: "LITO Bluetooth Neckband",
    price: "Rs. 1,599",
    category: "Electronics",
    description:
      "Super bass Bluetooth 5.3 neckband with HD mic, passive noise-cancelling and TF card support.",
    image: "/products/lito-neckband.jpg",
  },
  {
    name: "Pro 2 Wireless Earbuds — Black Titanium",
    price: "Rs. 3,499",
    category: "Electronics",
    description:
      "Full-option wireless earbuds with a magnetic charging case, adaptive sound and a titanium-finish black case.",
    image: "/products/pro2-earbuds-black.jpg",
  },
  {
    name: "Pro 2 Wireless Earbuds — White Titanium",
    price: "Rs. 3,499",
    category: "Electronics",
    description:
      "Full-option wireless earbuds with a magnetic charging case, adaptive sound and a titanium-finish white case.",
    image: "/products/pro2-earbuds-white.jpg",
  },
  {
    name: "Pro 2 Wireless Earbuds",
    price: "Rs. 1,999",
    category: "Electronics",
    optionLabel: "Brand",
    sizes: [
      "Beats", "Haino Teko", "Mibro", "Joyroom", "Baseus",
      "Lenovo", "Bose", "Monster", "Sony",
    ],
    description:
      "Pro 2 style wireless earbuds, available in your choice of brand finish.",
    image: "/products/pro2-multibrand.jpg",
  },
  {
    name: "2-in-1 EarPods (USB-C / Lightning)",
    price: "Rs. 599",
    category: "Accessories",
    sizes: ["USB-C", "Lightning"],
    optionLabel: "Connector",
    description:
      "Wired EarPods with in-line mic and volume control, compatible with iPhone 14 to 17 Pro Max.",
    image: "/products/earpods-2in1.jpg",
  },
  {
    name: "EarPods — Lightning Connector",
    price: "Rs. 499",
    category: "Accessories",
    description:
      "Classic wired EarPods with Lightning connector and built-in remote/mic.",
    image: "/products/earpods-lightning.jpg",
  },
  {
    name: "Live Broadcast Ring Light Kit",
    price: "Rs. 2,299",
    category: "Electronics",
    description:
      "Multi-position fill light with tripod and phone bracket — ideal for live streaming and content creation.",
    image: "/products/ring-light-kit.jpg",
  },
  {
    name: "Mazoom 20W PD Charger + Cable",
    price: "Rs. 1,199",
    category: "Accessories",
    description:
      "20W PD + QC3.0 fast charger with a USB to Type-C cable included.",
    image: "/products/charger-20w-mazoom.jpg",
  },
  {
    name: "Mazoom 18W Charger + Cable",
    price: "Rs. 799",
    category: "Accessories",
    description:
      "18W USB-A fast charger with a USB to Type-C cable included.",
    image: "/products/charger-18w-mazoom.jpg",
  },
  {
    name: "45W PD Adapter (USB-C)",
    price: "Rs. 1,499",
    category: "Accessories",
    description:
      "45W USB-C PD wall adapter with super fast charging for phones and tablets.",
    image: "/products/charger-45w-pd.jpg",
  },
  {
    name: "OnePlus 65W Warp Charger",
    price: "Rs. 2,499",
    category: "Accessories",
    description:
      "65W Warp Charge power adaptor with USB-C output for fast charging compatible devices.",
    image: "/products/charger-oneplus-65w.jpg",
  },
  {
    name: "Samsung 45W PD Adapter + Cable",
    price: "Rs. 1,799",
    category: "Accessories",
    sizes: ["White", "Black"],
    optionLabel: "Colour",
    description:
      "45W USB-C to USB-C PD adapter with cable included, for fast charging Samsung and other USB-C devices.",
    image: "/products/charger-samsung-45w.jpg",
  },
  {
    name: "iPhone 17 Pro Max Charging Cable",
    price: "Rs. 899",
    category: "Accessories",
    description:
      "60W USB-C fast charge cable (1m), compatible with iPhone 17 Pro Max and other USB-C iPhones.",
    image: "/products/cable-iphone-17-promax.jpg",
  },
  {
    name: "Bolt Fast Charger Ultra",
    price: "Rs. 899",
    category: "Accessories",
    description:
      "Dual USB port fast charger (2.1A output) with intelligent protection and charging cable included.",
    image: "/products/bolt-charger-ultra.jpg",
  },
  {
    name: "Pixel 30W USB-C Charger",
    price: "Rs. 1,999",
    category: "Accessories",
    description:
      "Official-style 30W USB-C fast charger for Google Pixel and other USB-C PD devices.",
    image: "/products/pixel-charger-30w.jpg",
  },
  {
    name: "Pixel 30W USB-C to USB-C Cable",
    price: "Rs. 699",
    category: "Accessories",
    description:
      "30W USB-C to USB-C charge cable for Google Pixel and other USB-C devices.",
    image: "/products/pixel-cable-30w.jpg",
  },
  {
    name: "Romoss Power Bank 20800mAh",
    price: "Rs. 3,999",
    category: "Power Bank",
    description:
      "22.5W fast-charging power bank with 20800mAh capacity — enough for multiple full phone charges.",
    image: "/products/romoss-powerbank.jpg",
  },
  {
    name: "Bluetooth Headphones — Tune 510",
    price: "Rs. 1,799",
    category: "Electronics",
    description:
      "Over-ear Bluetooth headphones with pure bass sound, TF card and AUX support.",
    image: "/products/headphones-tune510.jpg",
  },
  {
    name: "K12 Karaoke Speaker with Mic",
    price: "Rs. 2,299",
    category: "Electronics",
    sizes: ["Single Mic", "Dual Mic"],
    optionLabel: "Version",
    description:
      "Bluetooth 5.3 karaoke speaker with RGB LED lights, TF card, AUX and USB — sold with matching wireless mic(s).",
    image: "/products/k12-karaoke-speaker.jpg",
  },
  {
    name: "16-inch LCD Writing Tablet",
    price: "Rs. 1,299",
    category: "Electronics",
    sizes: ["12 Inch", "16 Inch"],
    optionLabel: "Size",
    description:
      "Paper-free LCD writing tablet for kids and quick notes — environment-friendly, no paper or chalk needed.",
    image: "/products/writing-tablet.jpg",
  },
  {
    name: "Mini Handheld Fan",
    price: "Rs. 599",
    category: "Accessories",
    sizes: ["Classic Handheld", "With Mobile Holder Stand"],
    optionLabel: "Style",
    description:
      "Rechargeable mini handheld fan with multiple speed settings — some styles include a fold-out mobile phone stand.",
    image: "/products/mini-handheld-fan.jpg",
  },
  {
    name: "Bladeless Neck Fan",
    price: "Rs. 1,699",
    category: "Accessories",
    description:
      "Rechargeable bladeless neck fan with LED display and long battery endurance.",
    image: "/products/neck-fan.jpg",
  },
  {
    name: "iPhone Camera Lens Protector Ring",
    price: "Rs. 599",
    category: "Accessories",
    sizes: ["Titanium", "Blue", "Orange"],
    optionLabel: "Colour",
    description:
      "AR+AF coated camera lens protector ring for iPhone 17 Pro / 17 Pro Max with 95%+ transparency.",
    image: "/products/lens-protector-ring.jpg",
  },
  {
    name: "MagSafe Leather Wallet",
    price: "Rs. 1,499",
    category: "Accessories",
    sizes: ["White", "Grey", "Black", "Brown", "Navy", "Orange"],
    optionLabel: "Colour",
    description:
      "Smart Grip leather card wallet with strong MagSafe attachment for iPhone.",
    image: "/products/magsafe-wallet.jpg",
  },
  {
    name: "iPad Protective Case",
    price: "Rs. 2,499",
    category: "Mobile Covers",
    sizes: ["Green", "Sage", "Pink", "Grey Blue", "Charcoal"],
    optionLabel: "Colour",
    description:
      "Professional protective shell case for iPad with multi-angle stand and Apple Pencil holder.",
    image: "/products/ipad-case.jpg",
  },
  {
    name: "A58 Plus Smart Watch Jewelry Set",
    price: "Rs. 4,999",
    category: "Smart Watch",
    sizes: ["Black", "Pink", "Gold"],
    optionLabel: "Colour",
    description:
      "10-in-1 smart watch gift set: A58 Plus smart watch with an extra silicone strap, plus a matching quartz watch, necklace, ring, earrings and bracelet.",
    image: "/products/watch-a58-plus-set.jpg",
  },
  {
    name: "i20 Ultra 3 Max Smart Watch + Earbuds Combo",
    price: "Rs. 3,799",
    category: "Smart Watch",
    description:
      "10-in-1 smart watch set with a large 2.3-inch infinite display, wireless earbuds, and 7 interchangeable straps.",
    image: "/products/watch-i20-ultra3-combo.jpg",
  },
  {
    name: "Bluetooth Headphones — Model 2961",
    price: "Rs. 1,899",
    category: "Electronics",
    sizes: ["Black", "Blue", "Beige", "Pink", "Mint", "Purple"],
    optionLabel: "Colour",
    description:
      "Wireless Bluetooth headphones with powerful bass, SD card and AUX support, in six colours.",
    image: "/products/headphones-2961.jpg",
  },
  {
    name: "FreeHorse Power Bank 30000mAh",
    price: "Rs. 4,299",
    category: "Power Bank",
    sizes: ["White", "Black"],
    optionLabel: "Colour",
    description:
      "PD 22.5W fast-charging power bank with 4 built-in cables, 30000mAh capacity and an intelligent digital display.",
    image: "/products/powerbank-freehorse-30000.jpg",
  },
  {
    name: "Embroidered Horse iPhone Case",
    price: "Rs. 999",
    category: "Mobile Covers",
    sizes: ["Grey", "Brown", "Light Grey", "Black"],
    optionLabel: "Colour",
    description:
      "Textured iPhone case with an embroidered horse design, soft-touch finish and raised camera edges.",
    image: "/products/case-polo-embroidered.jpg",
  },
  {
    name: "Glitter iPhone Case",
    price: "Rs. 1,199",
    category: "Mobile Covers",
    sizes: [
      "Orange", "Brown", "Rose Gold", "Navy", "Midnight Blue",
      "Dark Brown", "Lilac", "Silver", "Blue", "White",
    ],
    optionLabel: "Colour",
    description:
      "Sparkling glitter-finish iPhone case with reinforced camera bumper, available in ten colours.",
    image: "/products/case-glitter-swarovski.jpg",
  },
  {
    name: "Alloy Foldable Phone Stand",
    price: "Rs. 599",
    category: "Accessories",
    description:
      "Universal foldable desktop phone stand with an adjustable alloy arm — stable and easy to carry.",
    image: "/products/phone-stand-alloy.jpg",
  },
  {
    name: "Kids Handle Tablet Case",
    price: "Rs. 1,599",
    category: "Mobile Covers",
    sizes: ["Pink", "Red", "Black", "Blue", "Purple"],
    optionLabel: "Colour",
    description:
      "Shockproof foam tablet case with built-in carry handle and kickstand, fits iPad Pro 11 / Air 4 / Air 5 / 10.9.",
    image: "/products/tablet-case-kids-handle.jpg",
  },
  {
    name: "3-in-1 LED Ring Light 36cm",
    price: "Rs. 3,299",
    category: "Electronics",
    description:
      "Large 36cm ring light with tripod and 3 phone holders — 360° adjustable with 3 lighting modes for live streaming.",
    image: "/products/ring-light-36cm-triple.jpg",
  },
  {
    name: "USB-C to Lightning Cable",
    price: "Rs. 799",
    category: "Accessories",
    description:
      "1m USB-C to Lightning charge cable for iPhone, compatible with PD fast chargers.",
    image: "/products/cable-usbc-lightning.jpg",
  },
  {
    name: "Bolt Car Charger 15W",
    price: "Rs. 799",
    category: "Accessories",
    description:
      "Dual USB car charger (15W, Model B-305) with a Micro USB cable included — fast and safe charging on the go.",
    image: "/products/bolt-car-charger.jpg",
  },
  {
    name: "Bolt Fast Charger Ultra 3.1A",
    price: "Rs. 999",
    category: "Accessories",
    description:
      "Dual USB wall charger (3.1A, Model B-310) with over-charge and short-circuit protection.",
    image: "/products/bolt-charger-yellow-b310.jpg",
  },
  {
    name: "Leather Wallet",
    price: "Rs. 1,499",
    category: "Accessories",
    description:
      "Genuine leather wallet with multiple card slots and a slim, durable build.",
    image:
      "https://images.unsplash.com/photo-1579014134953-1580d7f123f3?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "iPhone Lightning Data Cable",
    price: "Rs. 799",
    category: "Accessories",
    sizes: ["1m", "2m"],
    optionLabel: "Length",
    description:
      "MFi-style Lightning to USB cable for iPhone charging and fast data transfer.",
    image:
      "https://images.unsplash.com/photo-1587037542794-6ca5f4772330?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Type-C Data Cable",
    price: "Rs. 599",
    category: "Accessories",
    sizes: ["1m", "2m"],
    optionLabel: "Length",
    description:
      "USB Type-C data cable for Android phones — fast charging and reliable data sync.",
    image:
      "https://images.unsplash.com/photo-1492107376256-4026437926cd?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "iPhone Original Charger",
    price: "Rs. 4,499",
    category: "Accessories",
    sizes: ["20W", "30W"],
    optionLabel: "Wattage",
    description:
      "Genuine Apple power adapter for fast, safe charging of iPhone and other Apple devices.",
    image:
      "https://images.unsplash.com/photo-1564517945244-d371c925640b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "iPhone Mobile Cover",
    price: "Rs. 1,499",
    category: "Mobile Covers",
    optionLabel: "Model",
    sizes: [
      "iPhone 11", "iPhone 11 Pro", "iPhone 11 Pro Max",
      "iPhone 12", "iPhone 12 Mini", "iPhone 12 Pro", "iPhone 12 Pro Max",
      "iPhone 13", "iPhone 13 Mini", "iPhone 13 Pro", "iPhone 13 Pro Max",
      "iPhone 14", "iPhone 14 Plus", "iPhone 14 Pro", "iPhone 14 Pro Max",
      "iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max",
      "iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max",
      "iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max",
    ],
    description:
      "Shockproof silicone case with a precise fit and raised edges for screen and camera protection.",
    image: "/products/cover-iphone-generic.jpg",
  },
  {
    name: "Samsung Mobile Cover",
    price: "Rs. 1,399",
    category: "Samsung Covers",
    optionLabel: "Model",
    sizes: [
      "S22", "S22+", "S22 Ultra",
      "S23", "S23+", "S23 Ultra",
      "S24", "S24+", "S24 Ultra",
      "S25", "S25+", "S25 Ultra",
      "S26", "S26+", "S26 Ultra",
    ],
    description:
      "Shockproof silicone case for Samsung Galaxy S-series with precise camera and port cutouts.",
    image: "/products/cover-samsung-generic.jpg",
  },
  {
    name: "Tripod Stand",
    price: "Rs. 1,799",
    category: "Electronics",
    description:
      "Extendable tripod stand with phone holder, suitable for photography and video recording.",
    image: "/products/tripod-stand.jpg",
  },
  {
    name: "Wireless Collar Mic",
    price: "Rs. 3,999",
    category: "Electronics",
    description:
      "Wireless lavalier microphone for phone recording — ideal for vlogs, interviews and reels.",
    image: "/products/wireless-mic.jpg",
  },
  {
    name: "Power Bank",
    price: "Rs. 2,499",
    category: "Power Bank",
    sizes: ["10000mAh", "20000mAh", "30000mAh", "40000mAh", "50000mAh"],
    optionLabel: "Capacity",
    description:
      "Portable power bank with fast charging output, available in multiple capacities.",
    image: "/products/power-bank-generic.jpg",
  },
  {
    name: "Mobile Gimbal Stabilizer",
    price: "Rs. 6,999",
    category: "Electronics",
    description:
      "3-axis handheld gimbal for smooth, shake-free phone video recording.",
    image: "/products/mobile-gimbal.jpg",
  },
  {
    name: "Podcast Mic Stand",
    price: "Rs. 2,299",
    category: "Electronics",
    description:
      "Adjustable boom arm mic stand for podcasting and streaming setups.",
    image: "/products/podcast-stand.jpg",
  },
  {
    name: "Ladies Undergarments Set",
    price: "Rs. 1,299",
    category: "Undergarments",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Comfortable everyday ladies undergarments set made from soft, breathable fabric.",
    image: "/products/ladies-undergarments.jpg",
  },
  {
    name: "Ladies Nighty Suit",
    price: "Rs. 1,899",
    category: "Undergarments",
    sizes: ["S", "M", "L", "XL"],
    description:
      "Soft and comfortable nighty suit, perfect for everyday loungewear and sleepwear.",
    image: "/products/ladies-nighty.jpg",
  },
];
