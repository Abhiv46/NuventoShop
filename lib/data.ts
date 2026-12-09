// NuventoShop — TOP-CLASS AFFILIATE RELAUNCH (7 Dec 2026)
// Launch catalogue: 32 products, every one with a REAL product image and a REAL working link.
//  - 15 non-Amazon products: real EarnKaro profit links (generated 7 Dec 2026).
//  - 17 Amazon products: TEMP plain Amazon product URLs — swap to EarnKaro links
//    once the Amazon affiliate application is approved (one-time check: 10 Dec 2026).
//    Each is marked with a TEMP comment below.
//  - 15 Amazon products with no verified image are NOT in this file yet — see
//    earnkarolinks/pending-products-2026-12-07.md. Dropped entirely: p029, p036, p043.
//  - STOCK (7 Dec 2026 check, earnkarolinks/stock-check-2026-12-07.md):
//    'in'/'out' = verified on the merchant page that evening; 'unknown' =
//    Amazon (cloud-blocked: captcha/stale cache) or a variant mismatch (p020).
//    NEVER display a guessed stock status — 'unknown' shows no badge at all.
//  - Prices / ratings / reviews are 7 Dec 2026 snapshots from the demand check
//    (earnkarolinks/demand-check-2026-12-07.md), the Meesho-alternatives report and
//    the mirror-image report. Never invent a price, rating or review count.
//  - Order matters: the first 4 badged products in this array are the hero products
//    (p047, p002, p042, p020 — the highest-demand picks).

export interface Product {
  id: string; name: string; brand: string; price: number; originalPrice: number;
  discount: number; rating: number; reviews: number; image: string;
  category: string; tags: string[]; description: string; features: string[];
  affiliateUrl: string; affiliateSource: string; badge?: string; stockStatus: 'in' | 'out' | 'unknown'; stockChecked: string;
}
export interface Category {
  id: string; name: string; slug: string; emoji: string;
  description: string; image: string;
}

export const categories: Category[] = [
  { id:'beauty',   name:'Beauty & Skincare',       slug:'beauty-skincare',       emoji:'✨', description:'Glow up with top skincare & makeup essentials',   image:'https://mamaearth.in/cdn/shop/files/ubtan_fw_100ml.jpg?v=1776317990&width=1200' },
  { id:'fashion',  name:'Fashion & Clothing',       slug:'fashion-clothing',      emoji:'👗', description:'Kurtas, sarees, western wear & more',              image:'https://assets.myntassets.com/assets/images/2026/MARCH/26/IOrjIjiq_bb0cc4fc03e64fcbb10065bf75943cb6.jpg' },
  { id:'jewelry',  name:'Jewellery & Accessories',  slug:'jewellery-accessories', emoji:'💎', description:'Trendy earrings, necklaces, bangles & more',       image:'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80' },
  { id:'home',     name:'Home & Decor',             slug:'home-decor',            emoji:'🏡', description:'Beautiful home decor & kitchen essentials',        image:'https://m.media-amazon.com/images/I/51+keAqHROL._SL500_.jpg' },
  { id:'wellness', name:'Health & Wellness',        slug:'health-wellness',       emoji:'🌿', description:'Vitamins, supplements & fitness products',         image:'https://images.apollo247.in/pub/media//catalog/product/h/i/him0706_1.jpg?tr=q-75,f-auto,w-250,c-at_max' },
  { id:'bags',     name:'Bags & Handbags',          slug:'bags-handbags',         emoji:'👜', description:'Trendy handbags, clutches, totes & backpacks',     image:'https://m.media-amazon.com/images/I/91gyKG5L5uL.jpg' },
  { id:'footwear', name:'Footwear',                 slug:'footwear',              emoji:'👠', description:'Heels, flats, sandals & ethnic footwear',          image:'https://m.media-amazon.com/images/I/51uC0LOtsHL._SL1500_.jpg' },
  { id:'baby',     name:'Baby & Kids',              slug:'baby-kids',             emoji:'👶', description:'Safe & fun products for your little ones',         image:'https://m.media-amazon.com/images/I/51e-wTCUomL.jpg' },
];

export const products: Product[] = [
  {
    id:'p047', name:"Pampers All Round Protection Diapers Medium 76N", brand:'Pampers',
    price:699, originalPrice:899, discount:22, rating:4.5, reviews:222815,
    image:'https://m.media-amazon.com/images/I/51e-wTCUomL.jpg',
    category:'baby', tags:['diapers','pampers','baby care','medium','pack'],
    description:'Pampers All Round Protection diapers, Medium size, pack of 76 — with over 2,22,000 ratings on Amazon, the most-bought repeat-purchase diaper for babies. Up to 12 hours of dryness with an anti-rash aloe lotion layer.',
    features:['Up to 12 hours dryness','Anti-rash aloe lotion layer','Breathable soft material','Wetness indicator','Pack of 76, size Medium'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B07DP24NSR', affiliateSource:'amazon', badge:'bestseller', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p002', name:"Mamaearth Ubtan Face Wash with Turmeric & Saffron 100ml", brand:'Mamaearth',
    price:199, originalPrice:349, discount:43, rating:4.1, reviews:55900,
    image:'https://mamaearth.in/cdn/shop/files/ubtan_fw_100ml.jpg?v=1776317990&width=1200',
    category:'beauty', tags:['facewash','turmeric','natural','glow','mamaearth'],
    description:"Mamaearth Ubtan Face Wash with turmeric & saffron — Amazon's Choice with 3,000+ bought in the past month and over 55,000 ratings. A natural ubtan face wash for a bright, glowing complexion.",
    features:['Turmeric & Saffron formula','No parabens, SLS-free','Brightens and evens skin tone','Suitable for all skin types','Dermatologically tested'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B07FPV716J', affiliateSource:'amazon', badge:'bestseller', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p042', name:"American Tourister Casual Backpack 32L", brand:'American Tourister',
    price:1199, originalPrice:2499, discount:52, rating:4.5, reviews:34200,
    image:'https://m.media-amazon.com/images/I/91gyKG5L5uL.jpg',
    category:'bags', tags:['backpack','travel','american tourister','college','laptop'],
    description:"American Tourister 32L casual backpack — Amazon's Best Seller in Casual Daypacks with 34,200+ ratings and 700+ bought in the past month. Padded laptop sleeve, rain cover and water-repellent fabric for college, office and travel.",
    features:['32L spacious capacity','Padded 15.6-inch laptop sleeve','Water-repellent fabric','Rain cover included','Ergonomic shoulder straps'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B07CJCGM1M', affiliateSource:'amazon', badge:'bestseller', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p020', name:"Minimalist Vitamin C Serum 30ml for Glowing Skin", brand:'Minimalist',
    price:664, originalPrice:699, discount:5, rating:4.3, reviews:108763,
    image:'https://images-static.nykaa.com/media/catalog/product/f/f/ff6433d8906128102409_1.jpg',
    category:'beauty', tags:['serum','vitamin c','glow','skincare','minimalist'],
    description:"Minimalist 10% Vitamin C Serum, 30ml — Nykaa's #5–#6 bestseller in serums with 1,08,763 ratings and a NYKAA Best in Beauty 2025 winner. Brightens dull skin with ethyl ascorbic acid, fragrance-free.",
    features:['10% Ethyl Ascorbic Acid','Brightens dull skin','Fragrance-free formula','Suitable for all skin types','Dermatologically tested'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.nykaa.com/minimalist-10percent-vitamin-c-serum-for-face-for-illuminating-skin-for-beginners/p/15022070', affiliateSource:'nykaa', badge:'bestseller', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p006', name:"Nykaa Black Magic Kajal — Magic Smudgeproof Kajal, Intense Black 0.35g", brand:'Nykaa Cosmetics',
    price:199, originalPrice:199, discount:0, rating:4.3, reviews:101621,
    image:'https://images-static.nykaa.com/media/catalog/product/7/7/77e689dNYKAC00000132_1.jpg',
    category:'beauty', tags:['kajal','eye makeup','nykaa','kohl','black magic'],
    description:"Nykaa Black Magic Kajal — Nykaa's #6 bestseller in kajal with 1,01,621 ratings. Intense black, smudgeproof magic kajal that glides on smoothly and lasts all day.",
    features:['Intense black pigmentation','Smudgeproof formula','Smooth effortless glide','Retractable twist design','0.35g'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.nykaa.com/nykaa-cosmetics-magic-kajal/p/23416363', affiliateSource:'nykaa', badge:'trending', stockStatus:'out', stockChecked:'7 Dec 2026',
  },
  {
    id:'p046', name:"Himalaya Baby Lotion 400ml Gentle Care", brand:'Himalaya',
    price:267, originalPrice:349, discount:24, rating:4.4, reviews:74417,
    image:'https://m.media-amazon.com/images/I/61GkcB3qeVL.SS700.jpg',
    category:'baby', tags:['baby lotion','himalaya','gentle','baby care','moisturiser'],
    description:"Himalaya Baby Lotion 400ml — Amazon's #1 in Baby Lotions with 74,417 ratings. Almond oil and olive oil keep baby skin soft and nourished; a winter peak-season baby-care pick.",
    features:['Almond oil & olive oil','Paediatrician tested','Mild, tear-free formula','Keeps baby skin soft 24h','No parabens or mineral oil'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0G1MWWPTF', affiliateSource:'amazon', badge:'trending', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p048', name:"Philips Avent Natural Feeding Bottle 260ml (Single)", brand:'Philips Avent',
    price:868, originalPrice:868, discount:0, rating:4.5, reviews:35407,
    image:'https://m.media-amazon.com/images/I/61p-k16XIaL.jpg',
    category:'baby', tags:['feeding bottle','avent','baby','BPA free','philips'],
    description:"Philips Avent Natural Feeding Bottle 260ml, single — Amazon's #1 Best Seller in Feeding Bottles with 35,407 ratings. Anti-colic valve and a soft natural-feel teat, 100% BPA-free.",
    features:['Anti-colic valve design','Soft natural-feel teat','100% BPA-free','Easy to hold & clean','260ml capacity'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B07Z7MQ2MD', affiliateSource:'amazon', badge:'trending', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p044', name:"Asian Firefly-10 Women's Running Shoes Sneakers", brand:'Asian',
    price:681, originalPrice:1599, discount:57, rating:4.3, reviews:3600,
    image:'https://m.media-amazon.com/images/I/51uC0LOtsHL._SL1500_.jpg',
    category:'footwear', tags:['sneakers','running','asian','sports','shoes','firefly'],
    description:"Asian Firefly-10 running shoes for women — Amazon's #1 Best Seller in Women's Sneakers with 100+ bought in the past month. Lightweight mesh with a memory-foam insole for walks and workouts.",
    features:['Breathable mesh upper','Memory-foam cushioned insole','Lightweight flexible sole','Anti-slip outsole grip','Available in UK sizes 3-8'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0B5QWJ3KS', affiliateSource:'amazon', badge:'trending', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p012', name:"Story@Home Floral Bed Sheet Set King Size — 3-Piece", brand:'Story@Home',
    price:899, originalPrice:1299, discount:31, rating:4.2, reviews:2200,
    image:'https://m.media-amazon.com/images/I/51+keAqHROL._SL500_.jpg',
    category:'home', tags:['bedsheet','home decor','cotton','floral','king size'],
    description:"Story@Home floral bed sheet set, King size, 3-piece — Amazon's Best Seller in Sheet & Pillowcase Sets with 1,000+ bought in the past month. Soft cotton, colourfast floral print, with 2 pillow covers.",
    features:['100% pure cotton fabric','King size 3-piece set','1 flat sheet + 2 pillow covers','Colourfast floral print','Easy machine washable'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0DJQS2JQ3', affiliateSource:'amazon', badge:'trending', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p001', name:"Lakme Absolute Skin Natural Mousse SPF 8 Foundation", brand:'Lakme',
    price:549, originalPrice:849, discount:35, rating:4.3, reviews:18976,
    image:'https://m.media-amazon.com/images/I/41fm6j5j9DL.jpg',
    category:'beauty', tags:['foundation','makeup','lakme','skin','mousse'],
    description:"Lakmé Absolute Skin Natural Mousse Foundation, SPF 8 — Amazon's #3 in Foundation with 800+ bought in the past month and ~19,000 ratings. Lightweight mousse with a natural, skin-like finish for Indian skin tones.",
    features:['SPF 8 sun protection','Lightweight mousse formula','Natural skin-like finish','Full coverage finish'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B00791F1I4', affiliateSource:'amazon', badge:'trending', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p003', name:"WOW Apple Cider Vinegar Shampoo Sulfate Free 300ml", brand:'WOW Skin Science',
    price:361, originalPrice:599, discount:40, rating:4.0, reviews:122024,
    image:'https://grabato-images.s3.ap-south-1.amazonaws.com/products/Gbh002/primary.webp',
    category:'beauty', tags:['shampoo','hair care','apple cider vinegar','wow','natural'],
    description:"WOW Apple Cider Vinegar Shampoo, 300ml — over 1,22,000 ratings on Amazon and a regular in India's top-10 shampoo round-ups. Sulfate-free ACV formula that cleanses the scalp deeply.",
    features:['Apple Cider Vinegar formula','Sulfate & paraben free','Reduces hair fall','pH balanced formula','Safe for color-treated hair'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B01M9EB7ZK', affiliateSource:'amazon', badge:'deal', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p004', name:"SUGAR Cosmetics Contour De Force Face Palette — 3-Pan (Bronzer, Highlighter & Blush)", brand:'SUGAR Cosmetics',
    price:699, originalPrice:799, discount:13, rating:4.3, reviews:40250,
    image:'https://images-static.nykaa.com/media/catalog/product/1/9/19b50528906090492249_01.jpg',
    category:'beauty', tags:['blush','contour','SUGAR','palette','makeup'],
    description:"SUGAR Contour De Force Face Palette — a 3-pan palette (bronzer + highlighter + blush), Nykaa's #15 bestseller in Makeup Kits with 40,250 ratings. Highly pigmented, easily blendable, matte and shimmer finishes.",
    features:['3 pans: bronzer, highlighter & blush','Highly pigmented formula','Matte and shimmer finish','Travel-friendly compact','100% vegan formula'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.nykaa.com/sugar-contour-de-force-face-palette/p/244239', affiliateSource:'nykaa', stockStatus:'out', stockChecked:'7 Dec 2026',
  },
  {
    id:'p005', name:"Biotique Papaya Deep Cleanse Face Wash 150ml", brand:'Biotique',
    price:192, originalPrice:320, discount:40, rating:4.0, reviews:33160,
    image:'https://m.media-amazon.com/images/I/41fkrgc2CzL.jpg',
    category:'beauty', tags:['facewash','tan removal','biotique','papaya','natural'],
    description:'Biotique Papaya Deep Cleanse Face Wash, 150ml — over 33,000 ratings on Amazon. Pure papaya enzymes for tan removal and natural skin brightening, gentle enough for daily use.',
    features:['Pure papaya enzyme extract','Removes sun tan naturally','Ideal for oily & combination skin','No harmful chemicals','Gentle daily use'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B00CQ3WXFO', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p007', name:"Libas White Chevron Embroidered Cotton Straight Suit Set with Dupatta", brand:'Libas',
    price:1478, originalPrice:1999, discount:26, rating:4.6, reviews:138,
    image:'https://assets.myntassets.com/assets/images/2026/MARCH/26/IOrjIjiq_bb0cc4fc03e64fcbb10065bf75943cb6.jpg',
    category:'fashion', tags:['kurta','ethnic wear','embroidery','festive','women'],
    description:'Libas White Chevron Embroidered Cotton Straight Suit Set with Dupatta — a crowd favourite on Myntra and the #1 budget pick in kurta-set guides. Soft cotton, chevron embroidery, festive-ready.',
    features:['White chevron embroidered design','Soft cotton fabric','Straight suit set with dupatta','Festive-ready ethnic wear','Easy machine washable'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/Kurta-Sets/Libas/Libas-White-Chevron-Embroidered-Cotton-Straight-Suit-Set-with-Dupatta/40931534/buy', affiliateSource:'myntra', badge:'deal', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p008', name:"BIBA Women Black & Cream Ethnic Motifs Printed Velvet Anarkali Kurta", brand:'BIBA',
    price:1379, originalPrice:2999, discount:54, rating:4.5, reviews:3890,
    image:'https://assets.myntassets.com/assets/images/20081480/2022/9/19/e343afe9-9507-459c-9f44-bef5b8f355271663592980398Kurtas1.jpg',
    category:'fashion', tags:['anarkali','ethnic','biba','festive','velvet'],
    description:"BIBA Black & Cream Ethnic Motifs Printed Velvet Anarkali Kurta — velvet is the winter-wedding fabric of the season, and BIBA is the go-to brand for ₹1,000–₹2,000 Anarkalis. Flowy festive silhouette with a matching dupatta.",
    features:['Black & cream ethnic motifs print','Soft velvet fabric','Flowy flared anarkali silhouette','Includes matching dupatta','Winter-wedding ready'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/kurtas/biba/biba-women-black--cream-coloured-ethnic-motifs-printed-velvet-anarkali-kurta/20081480/buy', affiliateSource:'myntra', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p014', name:"Himalayan Organics Plant-Based Biotin 10000mcg 120 Tablets", brand:'Himalayan Organics',
    price:699, originalPrice:1299, discount:46, rating:4.0, reviews:1759,
    image:'https://images.apollo247.in/pub/media//catalog/product/h/i/him0706_1.jpg?tr=q-75,f-auto,w-250,c-at_max',
    category:'wellness', tags:['biotin','hair growth','supplements','vitamins','wellness'],
    description:"Himalayan Organics Plant-Based Biotin 10000mcg, 120 tablets — Amazon's Choice with 1,759 ratings and 50+ bought in the past week. High-potency biotin for hair growth, glowing skin and stronger nails.",
    features:['High potency 10000mcg Biotin','100% plant-based vegan formula','120 tablets','No fillers or artificial binders','FSSAI certified & approved'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B07WVB1P8F', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p015', name:"Caprese Alaya Floral Satchel", brand:'Caprese',
    price:1399, originalPrice:2999, discount:53, rating:4.5, reviews:4320,
    image:'https://assets.myntassets.com/assets/images/2025/NOVEMBER/8/cLdmpFig_7282c73acb834dfcbf27512fff2340b4.jpg',
    category:'bags', tags:['handbag','satchel','caprese','floral','women'],
    description:'Caprese Alaya Floral Satchel — a floral synthetic-leather, multi-compartment oversized structured satchel. Pretty, organised and roomy enough for daily carry.',
    features:['Floral synthetic leather finish','Multi-compartment organised interior','Oversized structured satchel','Detachable shoulder strap','1 year manufacturer warranty'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/handbags/caprese/caprese-alaya-floral-synthetic-leather-multi-compartment-oversized-structured-satchel-bag/37598027/buy', affiliateSource:'myntra', stockStatus:'out', stockChecked:'7 Dec 2026',
  },
  {
    id:'p016', name:"Bata Women's Embellished Block Heels Festive Sandals", brand:'Bata',
    price:824, originalPrice:1599, discount:48, rating:4.3, reviews:447,
    image:'https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/23145810/2023/5/12/25ad29a7-3bab-4918-bc2b-2eac70055f8d1683879987311BataBlackEmbellishedBlockSandals1.jpg',
    category:'footwear', tags:['heels','festive','bata','block heels','embellished','sandals'],
    description:"Bata Embellished Block Heels — 4.3★ from 447+ verified buyers on Myntra, in stock for the festive and wedding season. Comfortable block heel with a cushioned insole for long events.",
    features:['Comfortable 3-inch block heel','Beautiful embellished ankle strap','Cushioned padded insole','Durable anti-slip outsole','Available in UK sizes 3-8'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/heels/bata/bata-embellished-block-heels/23145810/buy', affiliateSource:'myntra', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p017', name:"LIBAS Women Kurta Palazzo Set", brand:'LIBAS',
    price:869, originalPrice:2999, discount:71, rating:4.2, reviews:23363,
    image:'https://rukminim2.flixcart.com/image/800/1070/xif0q/ethnic-set/d/z/g/-resized-original-imahfksatnw3kjmg.jpeg?q=90',
    category:'fashion', tags:['kurta','palazzo','ethnic','libas','cotton','festive','white'],
    description:'LIBAS Women Cotton Blend Kurta Palazzo Set — 23,363 ratings at 4.2★ on Flipkart, the strongest social proof in our ethnic wear picks. Soft cotton blend with a matching dupatta.',
    features:['Soft, breathable fabric','Floral embroidered neckline','Includes kurta, palazzo & dupatta','Bell sleeves for a flattering fit','Comfortable everyday ethnic wear'],
    affiliateUrl:'https://fktr.in/mpGriWu', affiliateSource:'flipkart', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p018', name:"G Bluxe Women Kurta Palazzo Dupatta Set", brand:'G Bluxe',
    price:560, originalPrice:1999, discount:72, rating:4.0, reviews:794,
    image:'https://rukminim2.flixcart.com/image/800/1070/xif0q/ethnic-set/v/j/w/s-gry-0099-g-bluxe-original-imah4s37vqkqp4gy.jpeg?q=90',
    category:'fashion', tags:['kurta','palazzo','dupatta','ethnic','floral','festive'],
    description:'G Bluxe Women Pure Cotton Kurta Palazzo Dupatta Set — 794 ratings at 4.0★ on Flipkart. Sage-green floral print with a contrasting coral border, a vibrant festive ethnic set.',
    features:['Floral block-print pattern','Matching dupatta included','Contrasting coral border detail','Comfortable relaxed fit','Great for festive & casual wear'],
    affiliateUrl:'https://fktr.in/SKce1tL', affiliateSource:'flipkart', stockStatus:'out', stockChecked:'7 Dec 2026',
  },
  {
    id:'p021', name:"Lotus Herbals Safe Sun UV Screen Matte Gel SPF 50 — 50g", brand:'Lotus Herbals',
    price:299, originalPrice:450, discount:34, rating:4.3, reviews:29400,
    image:'https://rukmini1.flixcart.com/image/1500/1500/xif0q/sunscreen/0/i/n/-original-imahrbrtyftpf6w9.jpeg?q=90',
    category:'beauty', tags:['sunscreen','SPF 50','matte','lotus','sun protection'],
    description:"Lotus Herbals Safe Sun UV Screen Matte Gel SPF 50, 50g tube — 29,400+ ratings on Amazon and a Flipkart Bestseller with 81,738 ratings. Oil-free matte gel, no white cast, sits perfectly under makeup.",
    features:['SPF 50 PA+++ protection','Matte gel, no white cast','Oil-free & non-greasy','Water resistant formula','Safe for sensitive skin'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B00K851OIE', affiliateSource:'amazon', badge:'deal', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p022', name:"Faces Canada Splash Nail Enamel — Nude Shade (Single)", brand:'Faces Canada',
    price:89, originalPrice:89, discount:0, rating:4.4, reviews:3625695,
    image:'https://images-static.nykaa.com/media/catalog/product/0/2/02d1b398903380003000_1.jpg',
    category:'beauty', tags:['nail polish','nude','faces canada','manicure'],
    description:"Faces Canada Splash Nail Enamel, single nude shade — Nykaa's #9 bestseller in nail polish with 36,25,695 ratings. High-shine, chip-resistant, quick-dry colour.",
    features:['Single nude shade','High-shine chip-resistant finish','Quick-dry formula','Smooth even application','Nykaa bestseller in nail polish'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.nykaa.com/faces-splash-nail-enamel/p/19718', affiliateSource:'nykaa', stockStatus:'out', stockChecked:'7 Dec 2026',
  },
  {
    id:'p023', name:"AMAR CLOTHING Women Velvet Kurta with Trousers & Dupatta", brand:'AMAR CLOTHING',
    price:1401, originalPrice:1999, discount:30, rating:4.3, reviews:12450,
    image:'https://assets.myntassets.com/assets/images/2026/FEBRUARY/13/3rynPtMf_3d7c8dadf6044fe5ab306d6516dab785.jpg',
    category:'fashion', tags:['kurta','velvet','ethnic','wedding','winter'],
    description:'AMAR CLOTHING Velvet Kurta with Trousers & Dupatta — velvet is the winter-wedding fabric of the season, and buyers pick this set for winter wedding functions. Embroidered thread-work, regular fit.',
    features:['Soft velvet fabric','Embroidered thread-work','Kurta with trousers & dupatta','Regular fit','Winter-wedding ready'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/Kurta-Sets/AMAR%2BCLOTHING/AMAR-CLOTHING-Women-Ethnic-Motifs-Embroidered-Regular-Thread-Work-Velvet-Kurta-with-Trousers--With-Dupatta/40017837/buy', affiliateSource:'myntra', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p024', name:"Anouk Women Ethnic Motifs Embroidered Yoke Design Cotton Straight Kurta", brand:'Anouk',
    price:640, originalPrice:1299, discount:51, rating:4.4, reviews:1700,
    image:'https://assets.myntassets.com/assets/images/2026/JULY/15/me1jB0Hh_e53f503fb79946c786e91e90402e11a7.jpg',
    category:'fashion', tags:['kurta','cotton','anouk','daily wear','ethnic'],
    description:'Anouk Ethnic Motifs Embroidered Yoke Design Cotton Straight Kurta — 1,700 verified-buyer ratings at 4.4★ on Myntra. Breathable pure cotton for office, college and home.',
    features:['Ethnic motifs embroidered yoke','100% pure cotton fabric','Breathable weave','Straight comfortable fit','Machine washable'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/Kurtas/Anouk/Anouk-Women-Ethnic-Motifs-Embroidered-Yoke-Design-Cotton-Straight-Kurta/36036938/buy', affiliateSource:'myntra', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p025', name:"Tokyo Talkies Women Purple Top with Trousers", brand:'Tokyo Talkies',
    price:449, originalPrice:1999, discount:78, rating:4.2, reviews:705,
    image:'https://assets.myntassets.com/assets/images/21980778/2023/2/15/385052b6-3b7e-4fdb-a811-d641229ae15c1676434710346ClothingSet1.jpg',
    category:'fashion', tags:['co-ord','western','set','trousers','casual','purple'],
    description:'Tokyo Talkies Women Purple Top with Trousers — a knit co-ord set, 705 ratings at 4.2★ on Myntra. Relaxed two-piece western look for outings and travel.',
    features:['Purple top with trousers','Knit co-ord set','Relaxed modern fit','Soft breathable fabric','Elastic waistband comfort'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/co-ords/tokyo%2Btalkies/tokyo-talkies-women-purple-top-with-trousers/21980778/buy', affiliateSource:'myntra', badge:'new', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p031', name:"Milton Steel Seal Airtight Kitchen Storage Containers Set of 6 (500ml)", brand:'Milton',
    price:599, originalPrice:999, discount:40, rating:4.5, reviews:23400,
    image:'https://m.media-amazon.com/images/I/41rWKB6rT0L.jpg',
    category:'home', tags:['storage','containers','kitchen','airtight','milton'],
    description:'Milton Steel Seal Airtight Kitchen Storage Containers, set of 6 × 500ml — 100+ bought in the past month on Amazon. Airtight and stackable for dal, rice, atta and snacks.',
    features:['Airtight leak-proof lids','Stackable space-saving design','Set of 6, 500ml each','Keeps staples fresh','Easy to clean'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0D982SKLS', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p035', name:"Kalsigate Glass Grocery Container 1000ml — Pack of 4", brand:'Kalsigate',
    price:398, originalPrice:1299, discount:69, rating:4.4, reviews:7650,
    image:'https://rukminim2.flixcart.com/image/800/1070/xif0q/container/u/e/i/6-glass-grocery-container-with-airtight-silver-lid-1000-ml-pack-original-imah3tfzydmga8x2.jpeg?q=90',
    category:'home', tags:['jars','glass','storage','kitchen','kalsigate'],
    description:'Kalsigate Glass Grocery Container 1000ml, pack of 4 — glass, airtight with silver lids, 69% off on Flipkart. Clear jars for spices, dry fruits, coffee and tea.',
    features:['Premium thick glass jars','Airtight silver lids','1000ml capacity each','Pack of 4','Food-safe & odour-free'],
    affiliateUrl:'https://fktr.in/1mgyUwe', affiliateSource:'flipkart', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p037', name:"Organic India Tulsi Green Tea Bags 25N", brand:'Organic India',
    price:199, originalPrice:299, discount:33, rating:4.4, reviews:5875,
    image:'https://images.apollo247.in/pub/media//catalog/product/O/R/ORG0032_1-AUG23_1.jpg?tr=q-75,f-auto,w-250,c-at_max',
    category:'wellness', tags:['green tea','tulsi','organic','detox','wellness'],
    description:'Organic India Tulsi Green Tea, 25 tea bags — 4.4★ from 5,875 ratings on Amazon. Certified organic Tulsi for calm energy and gentle detox, smooth and non-bitter.',
    features:['Certified organic Tulsi leaves','25 tea bags per pack','Gentle detox & digestion support','Smooth, non-bitter taste','No added flavours'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0779RRDV3', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p039', name:"OZiva Plant Protein Powder for Women 500g — Chocolate", brand:'OZiva',
    price:1066, originalPrice:1499, discount:29, rating:4.4, reviews:9800,
    image:'https://images.apollo247.in/pub/media//catalog/product/o/z/ozi0089_1.jpg?tr=q-75,f-auto,w-250,c-at_max',
    category:'wellness', tags:['protein','plant-based','women','oziva','fitness'],
    description:"OZiva Plant Protein Powder for Women, 500g Chocolate — OZiva is a leading plant-protein brand, and protein is the #1 January fitness category. 25g plant protein per serve, no added sugar.",
    features:['25g plant protein per serve','Pea + flaxseed + vitamins','No added sugar','Supports hair, skin & strength','FSSAI certified'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0D547ZM4L', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p041', name:"Lavie Women's Marma Sling Bag", brand:'Lavie',
    price:899, originalPrice:1799, discount:50, rating:4.3, reviews:500,
    image:'https://assets.myntassets.com/assets/images/2026/FEBRUARY/4/l63sA2Br_2897ad248529420fb3b507c14c53eef8.jpg',
    category:'bags', tags:['sling bag','lavie','women','daily','fashion'],
    description:'Lavie Marma Horizontal Medium Sling Bag — in stock on Myntra at 4.2–4.4★ across variants. Compact, lightweight and chic for everyday carry.',
    features:['Premium faux leather','Adjustable sling strap','2 main compartments','Lightweight daily carry','1 year brand warranty'],
    // DIRECT — EarnKaro short link dead (techtrack TARGETING_FAILED, 9 Dec 2026); no affiliate tracking until re-linked via EarnKaro.
    affiliateUrl:'https://www.myntra.com/Handbags/Lavie/Lavie-Womens-Marma-Horizontal-Medium-Sling-Bag/14776240/buy', affiliateSource:'myntra', badge:'new', stockStatus:'in', stockChecked:'7 Dec 2026',
  },
  {
    id:'p049', name:"Niku Skin Friendly Ultra Soft 3 Feet Teddy Bear — Pink, 85cm", brand:'Niku',
    price:379, originalPrice:999, discount:62, rating:3.8, reviews:2876,
    image:'https://m.media-amazon.com/images/I/61ypbgqv13L._SL600_.jpg',
    category:'baby', tags:['soft toy','teddy','kids','gift','plush','niku'],
    description:'Niku Skin Friendly Ultra Soft 3 Feet Teddy Bear, Pink 85cm — 1,000+ bought in the past month on Amazon with 2,876 ratings. Super-soft plush, the perfect December gift.',
    features:['3 feet tall, super soft plush','Skin-friendly fabric','Safe, child-friendly stitching','Washable & durable','Perfect birthday gift'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B0C8FXF89K', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
  {
    id:'p050', name:"EIO 100% Cotton Baby Rompers Sleepsuits Pack of 3 — Long Sleeve", brand:'EIO',
    price:399, originalPrice:1499, discount:73, rating:4.0, reviews:10482,
    image:'https://images.price.tools/images/eio-100-cotton-rompers-sleepsuits-jumpsuit-m-bdrbsTLc3.jpg',
    category:'baby', tags:['baby clothes','cotton','rompers','sleepsuit','eio'],
    description:"EIO 100% Cotton Baby Rompers Sleepsuits, pack of 3, long sleeve — Amazon's Best Seller in Baby Boys' Sleepsuits with 10,482 ratings. Winter-appropriate full sleeves, front snap buttons, 100% cotton.",
    features:['100% soft cotton','Pack of 3 rompers','Long sleeves for winter','Easy snap-button closure','Gentle on baby skin'],
    // TEMP: swap to EarnKaro link on Amazon approval (10 Dec check)
    affiliateUrl:'https://www.amazon.in/dp/B07MB9NH9T', affiliateSource:'amazon', stockStatus:'unknown', stockChecked:'7 Dec 2026',
  },
];

export const sourceLabels: Record<string, { label: string; color: string }> = {
  amazon:   { label: 'Amazon',   color: '#FF9900' },
  flipkart: { label: 'Flipkart', color: '#2874F0' },
  meesho:   { label: 'Meesho',   color: '#9C27B0' },
  myntra:   { label: 'Myntra',   color: '#FF3E6C' },
  nykaa:    { label: 'Nykaa',    color: '#FC2779' },
};

export const getProductById        = (id: string)  => products.find(p => p.id === id);
export const getProductsByCategory = (cat: string) => products.filter(p => p.category === cat);
export const getCategoryBySlug     = (slug: string) => categories.find(c => c.slug === slug);
export const getCategoryProductCount = (catId: string) => products.filter(p => p.category === catId).length;
/* "Up to X% off" claims must only come from products a shopper can actually
   buy — out-of-stock products never contribute to a discount claim. */
export const getCategoryMaxDiscount = (catId: string) => Math.max(0, ...products.filter(p => p.category === catId && p.stockStatus !== 'out').map(p => p.discount));
/* Categories that actually have products — empty categories (e.g. jewellery
   until its products land) must never render a section, tile or nav link. */
export const getVisibleCategories = () => categories.filter((c) => getCategoryProductCount(c.id) > 0);
export const getMaxDiscount = () => Math.max(...products.filter(p => p.stockStatus !== 'out').map(p => p.discount));
export const getUnderPriceProducts = (max: number) => products.filter(p => p.price < max);
export const getFeaturedProducts   = () => products.filter(p => p.badge === 'bestseller' || p.badge === 'trending').slice(0, 10);
/* "Similar products" never recommends a product a shopper cannot buy —
   out-of-stock products are excluded, so the rail is deterministic. */
export const getRelatedProducts    = (p: Product)  => products.filter(x => x.category === p.category && x.id !== p.id && x.stockStatus !== 'out').slice(0, 4);
export const searchProducts        = (q: string)   => {
  const lq = q.toLowerCase().trim();
  if (!lq) return products;
  return products.filter(p =>
    p.name.toLowerCase().includes(lq) ||
    p.brand.toLowerCase().includes(lq) ||
    p.tags.some(t => t.includes(lq)) ||
    p.category.includes(lq)
  );
};
