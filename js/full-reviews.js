

// Init featured reviews Swiper
const featured = new Swiper(".featured-swiper", {
  slidesPerView: 1,
  spaceBetween: 16,
  loop: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  breakpoints: {
    768: { slidesPerView: 1.2 },
  },
})

const additionalReviews = [
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NielsHome",
    username: "NielsHome",
    country: "Denmark",
    flag: "https://flagcdn.com/24x18/dk.png",
    timeAgo: "5 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas designed our Scandinavian furniture shop with a clean, minimalist aesthetic that perfectly captures our brand vision. The inventory system effortlessly manages our varied product catalog and customization options.",
    gigDetails: "$520 • 11 days • Furniture Store Build",
    hasResponse: true,
    response: "Thank you Niels! Your furniture designs are truly inspiring. It was a pleasure bringing them online!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SiobhanOrganic",
    username: "SiobhanOrganic",
    country: "Ireland",
    flag: "https://flagcdn.com/24x18/ie.png",
    timeAgo: "5 months ago",
    isRepeated: true,
    rating: 5,
    review:
      "Adamas delivered outstanding results for our organic food marketplace platform! The multi-vendor infrastructure operates seamlessly and our customers adore the subscription box functionality. SEO enhancements have significantly boosted our visibility online.",
    gigDetails: "$680 • 14 days • Multi-vendor Marketplace",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DimitrisClay",
    username: "DimitrisClay",
    country: "Greece",
    flag: "https://flagcdn.com/24x18/gr.png",
    timeAgo: "6 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas brought our traditional pottery brand to life with an exquisite storefront. The cultural narratives and customization capabilities resonate strongly with our customer base. International logistics integration has unlocked exciting markets worldwide!",
    gigDetails: "$360 • 9 days • Cultural Artisan Store",
    hasResponse: true,
    response: "Your pottery is absolutely gorgeous Dimitris! Honored to help share Greek culture with the world.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=KasiaAmber",
    username: "KasiaAmber",
    country: "Poland",
    flag: "https://flagcdn.com/24x18/pl.png",
    timeAgo: "6 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas delivered exceptional work on our amber jewelry retail space! The verification mechanisms and certificate production guarantee customers can trust our genuine Baltic amber authenticity. The design exudes professionalism and refinement throughout!",
    gigDetails: "$440 • 10 days • Jewelry Authentication Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TomasCrystal",
    username: "TomasCrystal",
    country: "Czech Republic",
    flag: "https://flagcdn.com/24x18/cz.png",
    timeAgo: "7 months ago",
    isRepeated: true,
    rating: 5,
    review:
      "Adamas created an outstanding crystal and glassware store with breathtaking visual displays and 360-degree product rotations. The wholesale section has dramatically improved our dealer relationship management. Outstanding execution!",
    gigDetails: "$590 • 12 days • Crystal Gallery + B2B Portal",
    hasResponse: true,
    response:
      "Your crystal craftsmanship is absolutely stunning Tomas! Thank you for the opportunity to showcase such artistry.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BalazVino",
    username: "BalazVino",
    country: "Hungary",
    flag: "https://flagcdn.com/24x18/hu.png",
    timeAgo: "7 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "An ideal wine commerce platform! The vintage management, cellar tracking, and legal verification systems function beautifully. Customers really enjoy the flavor profile details and beverage pairing suggestions. Precisely what we were seeking!",
    gigDetails: "$650 • 13 days • Wine E-commerce + Features",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JoaoTiles",
    username: "JoaoTiles",
    country: "Portugal",
    flag: "https://flagcdn.com/24x18/pt.png",
    timeAgo: "8 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas constructed a spectacular marketplace for our traditional azulejos collection. The design visualization technology and bespoke design service connection have transformed customer engagement. Exceptional results!",
    gigDetails: "$480 • 11 days • Tile Design Studio",
    hasResponse: true,
    response:
      "Your azulejos are genuine works of art Joao! Happy to help preserve and share this beautiful Portuguese tradition.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MaxAlpine",
    username: "MaxAlpine",
    country: "Austria",
    flag: "https://flagcdn.com/24x18/at.png",
    timeAgo: "8 months ago",
    isRepeated: true,
    rating: 5,
    review:
      "Outstanding alpine sports retailer! The equipment matching tool and mountain climate integration deliver remarkable customer value. The inventory system manages our complex seasonal product variations with excellence!",
    gigDetails: "$720 • 15 days • Alpine Sports Store + Weather API",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnjaBees",
    username: "AnjaBees",
    country: "Slovenia",
    flag: "https://flagcdn.com/24x18/si.png",
    timeAgo: "9 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas crafted an attractive organic honey retailer with rich educational materials about beekeeping and ecological responsibility. The membership program and bee sponsorship partnership integration have cultivated an exceptionally engaged customer community!",
    gigDetails: "$380 • 8 days • Organic Honey Store + Subscriptions",
    hasResponse: true,
    response:
      "Your commitment to sustainable beekeeping is truly inspiring Anja! Happy to help spread awareness about bee conservation.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MartinBlock",
    username: "MartinBlock",
    country: "Estonia",
    flag: "https://flagcdn.com/24x18/ee.png",
    timeAgo: "9 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas built a next-generation digital services platform with robust blockchain technology for protected commerce. The automated contracts and trust measurement system perform flawlessly. A genuinely groundbreaking implementation!",
    gigDetails: "$850 • 18 days • Blockchain Marketplace",
    hasResponse: true,
    response:
      "Your vision for blockchain integration was ahead of its time Martin! Exciting to work on such innovative projects.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=WeiMingTech",
    username: "WeiMingTech",
    country: "Singapore",
    flag: "https://flagcdn.com/24x18/sg.png",
    timeAgo: "9 months ago",
    isRepeated: true,
    rating: 5,
    review:
      "Impeccable craftsmanship! Adamas built our electronics store with sophisticated search options and product comparison tools that customers adore. The stock management connection operates flawlessly and saves us considerable time daily.",
    gigDetails: "$890 • 16 days • Electronics Store + Inventory",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AhmedPrestige",
    username: "AhmedPrestige",
    country: "UAE",
    flag: "https://flagcdn.com/24x18/ae.png",
    timeAgo: "10 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "The luxury timepiece gallery that Adamas created is breathtakingly beautiful. Elite buyer interface, credential documentation, and concierge delivery systems all function flawlessly. Our distinguished clientele are completely delighted!",
    gigDetails: "$1200 • 20 days • Luxury Watch Store",
    hasResponse: true,
    response: "It was an honor to work on such a prestigious brand Ahmed. Thank you for your trust!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SomchaiKitchen",
    username: "SomchaiKitchen",
    country: "Thailand",
    flag: "https://flagcdn.com/24x18/th.png",
    timeAgo: "10 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Our Thai eatery's digital ordering platform is excellent! Menu configuration, heat intensity adjustments, and delivery coordination work without friction. Our diners appreciate the streamlined purchase experience!",
    gigDetails: "$280 • 5 days • Restaurant Ordering System",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=HarperTrails",
    username: "HarperTrails",
    country: "New Zealand",
    flag: "https://flagcdn.com/24x18/nz.png",
    timeAgo: "10 months ago",
    isRepeated: true,
    rating: 5,
    review:
      "Spectacular outdoor adventure equipment retailer! The equipment leasing platform and route discovery feature are distinctive offerings our patrons genuinely cherish. Revenue has grown tremendously!",
    gigDetails: "$520 • 10 days • Adventure Gear + Rentals",
    hasResponse: true,
    response: "New Zealand's landscapes are incredible Harper! Glad to help adventurers explore them safely.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ValeriaBeans",
    username: "ValeriaBeans",
    country: "Colombia",
    flag: "https://flagcdn.com/24x18/co.png",
    timeAgo: "11 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas developed the ideal digital storefront for our specialty coffee enterprise. Bean-to-brew transparency, recurring purchase options, and preparation instructions make our retail presence distinctive and memorable!",
    gigDetails: "$420 • 9 days • Coffee Subscription Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=OscarMinimal",
    username: "OscarMinimal",
    country: "Sweden",
    flag: "https://flagcdn.com/24x18/se.png",
    timeAgo: "11 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Minimalist home furnishings store that embodies our aesthetic flawlessly. The immersive space preview capability has substantially enhanced our conversion metrics. Remarkable achievement!",
    gigDetails: "$680 • 14 days • Furniture Store + AR Preview",
    hasResponse: true,
    response: "Scandinavian design is always a pleasure to work with Oscar. Thank you!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FatimaWeave",
    username: "FatimaWeave",
    country: "Morocco",
    flag: "https://flagcdn.com/24x18/ma.png",
    timeAgo: "11 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Exquisite storefront for our hand-crafted Berber carpet line. The narratives regarding our craftspeople and bespoke dimension calculator are outstanding features our buyers value tremendously!",
    gigDetails: "$340 • 7 days • Artisan Rug Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AlastairSpirits",
    username: "AlastairSpirits",
    country: "UK",
    flag: "https://flagcdn.com/24x18/gb.png",
    timeAgo: "12 months ago",
    isRepeated: true,
    rating: 5,
    review:
      "Excellent spirits retail platform with age confirmation, flavor profile information, and collector tools. The limited-edition bottle bidding function is superb and our enthusiasts are thrilled!",
    gigDetails: "$780 • 15 days • Whisky Store + Auctions",
    hasResponse: true,
    response: "Working on whisky e-commerce was a treat Alastair! Cheers to your continued success!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RaviSpice",
    username: "RaviSpice",
    country: "India",
    flag: "https://flagcdn.com/24x18/in.png",
    timeAgo: "12 months ago",
    isRepeated: false,
    rating: 5,
    review:
      "Our spice retail network is booming! Menu recommendations, seasoning combinations, and quality promises have differentiated us from our market rivals. Expert implementation!",
    gigDetails: "$390 • 8 days • Spice Marketplace",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=IsabellaVino",
    username: "IsabellaVino",
    country: "Chile",
    flag: "https://flagcdn.com/24x18/cl.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Premium wine store featuring vineyard digital experiences and wine club membership programs. The vintage progression tracker is original and our buyers enjoy following their preferred selections!",
    gigDetails: "$560 • 12 days • Winery E-commerce",
    hasResponse: true,
    response: "Chilean wines deserve a beautiful showcase Isabella. Happy to deliver!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ThanhLacquer",
    username: "ThanhLacquer",
    country: "Vietnam",
    flag: "https://flagcdn.com/24x18/vn.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas created an refined showroom for our classical lacquered artwork collection. The digital showcase experience and creator portfolios enhance the appeal that collectors seek!",
    gigDetails: "$450 • 10 days • Art Gallery Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=EmreBazaar",
    username: "EmreBazaar",
    country: "Turkey",
    flag: "https://flagcdn.com/24x18/tr.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Our historic marketplace-style commerce platform is visually stunning! The multi-seller framework, price negotiation simulation, and heritage messaging align perfectly with our varied selection!",
    gigDetails: "$720 • 14 days • Marketplace Platform",
    hasResponse: true,
    response: "Turkish craftsmanship is legendary Emre. Honored to showcase it online!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AminHeritage",
    username: "AminHeritage",
    country: "Egypt",
    flag: "https://flagcdn.com/24x18/eg.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Breathtaking historical artifact marketplace with verification credentials and informative descriptions for each item. The educational-commercial equilibrium is truly exceptional!",
    gigDetails: "$480 • 11 days • Artifact Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LuzAlpaca",
    username: "LuzAlpaca",
    country: "Peru",
    flag: "https://flagcdn.com/24x18/pe.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Attractive marketplace for our alpaca-based textiles! The fabricator features, moral business certifications, and fit information are exactly what we needed to engage conscious shoppers!",
    gigDetails: "$380 • 8 days • Textile E-commerce",
    hasResponse: true,
    response: "Peruvian textiles are incredible Luz. Thank you for sharing this craft with the world!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=OleSeafood",
    username: "OleSeafood",
    country: "Norway",
    flag: "https://flagcdn.com/24x18/no.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Our high-end seafood retailer is excelling tremendously. Refrigerated supply management, quality assurance, and recurring shipment boxes perform beautifully. Client happiness surpasses all expectations!",
    gigDetails: "$620 • 13 days • Seafood E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=WambuiRoast",
    username: "WambuiRoast",
    country: "Kenya",
    flag: "https://flagcdn.com/24x18/ke.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas established an impressive marketplace for our source-specific coffee line. Origin narratives, batch freshness indicators, and brewing education are fantastic features our patrons treasure!",
    gigDetails: "$340 • 7 days • Coffee Direct Store",
    hasResponse: true,
    response: "Kenyan coffee is exceptional Wambui! Happy to help connect farmers directly with coffee lovers.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=GudrunKnit",
    username: "GudrunKnit",
    country: "Iceland",
    flag: "https://flagcdn.com/24x18/is.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Excellent storefront for our classic icelandic wool knitwear. The pattern selection tool and detailed body measurements are fantastic additions our shoppers appreciate!",
    gigDetails: "$420 • 9 days • Wool Products Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MarcusRum",
    username: "MarcusRum",
    country: "Jamaica",
    flag: "https://flagcdn.com/24x18/jm.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Our rum production storefront is wonderful! Age confirmation, mixed-drink formulas, and factory adventure booking function smoothly. The island atmosphere is captured beautifully!",
    gigDetails: "$480 • 10 days • Spirits E-commerce",
    hasResponse: true,
    response: "Caribbean rum culture is vibrant Marcus! Great working on this exciting project.",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LigitaLinen",
    username: "LigitaLinen",
    country: "Latvia",
    flag: "https://flagcdn.com/24x18/lv.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Gorgeous linen merchandise platform with garment care information and bespoke proportions. The heritage design collection imparts an authentic cultural element our community treasures!",
    gigDetails: "$350 • 8 days • Linen Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MariaArtisan",
    username: "MariaArtisan",
    country: "Philippines",
    flag: "https://flagcdn.com/24x18/ph.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas designed a fantastic commerce space for Philippine artisans. The interactive components and craftsperson testimonies transform it from mere retail into something tremendously significant!",
    gigDetails: "$520 • 11 days • Artisan Marketplace",
    hasResponse: true,
    response: "Filipino craftsmanship deserves global recognition Maria. Thank you for this opportunity!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AndreiBees",
    username: "AndreiBees",
    country: "Romania",
    flag: "https://flagcdn.com/24x18/ro.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Our healthy honey marketplace is outstanding. Apiary narratives, pollen composition records, and seasonal stock information are excellent additions that foster consumer confidence!",
    gigDetails: "$320 • 7 days • Honey E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SantiagoLeather",
    username: "SantiagoLeather",
    country: "Argentina",
    flag: "https://flagcdn.com/24x18/ar.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Gorgeous leather products marketplace! The product modification technology, personalization capabilities, and maintenance manuals are precisely what our affluent customers seek. Superior caliber!",
    gigDetails: "$580 • 12 days • Leather Goods Store",
    hasResponse: true,
    response: "Argentinian leather quality is unmatched Santiago. Proud to showcase it!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=IvanOlive",
    username: "IvanOlive",
    country: "Croatia",
    flag: "https://flagcdn.com/24x18/hr.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Ideal oil retail solution with crop records, tasting information, and food pairing advice. The membership-based offering has demonstrated remarkable growth among our devoted patrons!",
    gigDetails: "$380 • 8 days • Olive Oil E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ElinaRose",
    username: "ElinaRose",
    country: "Bulgaria",
    flag: "https://flagcdn.com/24x18/bg.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas crafted an elegant marketplace for our floral goods collection. The component openness and manufacturing documentation builds powerful credibility with our selective buyers!",
    gigDetails: "$340 • 7 days • Natural Beauty Store",
    hasResponse: true,
    response: "Bulgarian rose products are legendary Elina. Happy to help share them globally!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JosephLace",
    username: "JosephLace",
    country: "Malta",
    flag: "https://flagcdn.com/24x18/mt.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Our traditional filigree and delicate lace marketplace is refined and tremendously effective. The fabricator bios and cultural origin details are marvelous additions our shoppers treasure!",
    gigDetails: "$420 • 9 days • Heritage Crafts Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JonasAmber",
    username: "JonasAmber",
    country: "Lithuania",
    flag: "https://flagcdn.com/24x18/lt.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Outstanding Baltic amber adornment retailer! Credential verification, trapped-inclusion catalogues, and bespoke creation services run flawlessly. Our aficionados are tremendously impressed!",
    gigDetails: "$480 • 10 days • Amber Jewelry Store",
    hasResponse: true,
    response: "Baltic amber has millions of years of history Jonas. Honored to showcase it!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AisyahBatik",
    username: "AisyahBatik",
    country: "Malaysia",
    flag: "https://flagcdn.com/24x18/my.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Stunning batik textile marketplace with symbol documentation and personalized material options. The worldwide customer base connects deeply with our enriching cultural storytelling!",
    gigDetails: "$360 • 8 days • Batik Fabric Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BudiWood",
    username: "BudiWood",
    country: "Indonesia",
    flag: "https://flagcdn.com/24x18/id.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas engineered a remarkable furniture retail platform with lifelike item presentations and responsible sourcing documentation. The bespoke manufacturing infrastructure manages our most demanding requirements brilliantly!",
    gigDetails: "$720 • 15 days • Furniture E-commerce",
    hasResponse: true,
    response: "Indonesian craftsmanship is world-renowned Budi. Thank you for the collaboration!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AndreasOlive",
    username: "AndreasOlive",
    country: "Cyprus",
    flag: "https://flagcdn.com/24x18/cy.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Our ancestral olive plantation marketplace is excellent. Legacy descriptions, gathering information, and flavored liquid membership deliveries generate authentic consumer bonds that endure!",
    gigDetails: "$340 • 7 days • Farm Direct Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MartinCuero",
    username: "MartinCuero",
    country: "Uruguay",
    flag: "https://flagcdn.com/24x18/uy.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Magnificent leather accessory marketplace with customization and engraving services. The dependability guarantee and upkeep reservation options are outstanding additions our patrons value!",
    gigDetails: "$460 • 10 days • Leather Accessories",
    hasResponse: true,
    response: "Uruguayan leather craftsmanship is exceptional Martin. Great working together!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ChiomaStyle",
    username: "ChiomaStyle",
    country: "Nigeria",
    flag: "https://flagcdn.com/24x18/ng.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Wonderful Pan-African apparel marketplace! The material assortment, made-to-order services, and occasion recommendations are fantastic for our diverse and fashionable customers!",
    gigDetails: "$520 • 11 days • Fashion E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MeiLingTea",
    username: "MeiLingTea",
    country: "Taiwan",
    flag: "https://flagcdn.com/24x18/tw.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas developed the ultimate leaf infusion marketplace with harvest information, steeping guidelines, and cup complement recommendations. Our membership tea program has grown tremendously!",
    gigDetails: "$420 • 9 days • Tea E-commerce",
    hasResponse: true,
    response: "Taiwanese oolong teas are exceptional MeiLing. Honored to help share the culture!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PeterGlass",
    username: "PeterGlass",
    country: "Slovakia",
    flag: "https://flagcdn.com/24x18/sk.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Attractive crafted glass marketplace with bespoke project capabilities and artisan portfolios. The handling assurance for sensitive materials operates superbly and safeguards our work!",
    gigDetails: "$480 • 10 days • Glass Art Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MilicaBees",
    username: "MilicaBees",
    country: "Serbia",
    flag: "https://flagcdn.com/24x18/rs.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Our handmade honey marketplace is flourishing! The ecological beekeeping descriptions and recurring seasonal assortments have fostered an exceptionally enthusiastic customer following!",
    gigDetails: "$320 • 7 days • Honey E-commerce",
    hasResponse: true,
    response: "Serbian beekeeping traditions are wonderful Milica. Happy to support sustainable practices!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PabloFresh",
    username: "PabloFresh",
    country: "Costa Rica",
    flag: "https://flagcdn.com/24x18/cr.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas designed a fantastic coffee marketplace with agricultural digital exhibitions and environmental compliance records. The batch freshness monitoring is a remarkable feature our shoppers adore!",
    gigDetails: "$380 • 8 days • Coffee Direct Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=YohannesWeave",
    username: "YohannesWeave",
    country: "Ethiopia",
    flag: "https://flagcdn.com/24x18/et.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Lovely conventional fabric retailer! The fabric methodology descriptions and craftsperson collective components create much more than commerce. Deeply meaningful initiative!",
    gigDetails: "$420 • 9 days • Traditional Textiles",
    hasResponse: true,
    response: "Ethiopian textile heritage is rich and beautiful Yohannes. Thank you for sharing it!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RosaMaya",
    username: "RosaMaya",
    country: "Guatemala",
    flag: "https://flagcdn.com/24x18/gt.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Marvelous Aboriginal artisanship trading network with manufacturing communities highlighted. The equitable commerce validation and historical background offer authentic advantages for values-driven buyers!",
    gigDetails: "$460 • 10 days • Crafts Marketplace",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=BatukhanSoft",
    username: "BatukhanSoft",
    country: "Mongolia",
    flag: "https://flagcdn.com/24x18/mn.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Opulent wool fiber marketplace with herder heritage and material classification references. The care guidelines and maintenance appointment arrangements are marvelous additions our shoppers love!",
    gigDetails: "$580 • 12 days • Cashmere E-commerce",
    hasResponse: true,
    response: "Mongolian cashmere is unparalleled Batukhan. Proud to help showcase its quality!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CarlosWeave",
    username: "CarlosWeave",
    country: "Panama",
    flag: "https://flagcdn.com/24x18/pa.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Excellent Panama hat marketplace! The thread density recommendations and proportional adjustment functionality are ideal for our refined worldwide customers. Fantastic achievement!",
    gigDetails: "$380 • 8 days • Hat E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NadiaGourmet",
    username: "NadiaGourmet",
    country: "Lebanon",
    flag: "https://flagcdn.com/24x18/lb.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas constructed a marvelous specialty food marketplace with flavor combinations and present assembly tools. Intercontinental delivery for delicate products performs consistently!",
    gigDetails: "$440 • 9 days • Gourmet Food Store",
    hasResponse: true,
    response: "Lebanese cuisine is incredible Nadia. Happy to help share it worldwide!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TshiringWeave",
    username: "TshiringWeave",
    country: "Bhutan",
    flag: "https://flagcdn.com/24x18/bt.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Exquisite marketplace for our inherited woven materials. The symbol descriptions and rural village information sections forge impactful relationships with our patrons!",
    gigDetails: "$420 • 9 days • Heritage Textiles",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=PemaArtisan",
    username: "PemaArtisan",
    country: "Nepal",
    flag: "https://flagcdn.com/24x18/np.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Our Himalayan creations marketplace is outstanding! The ethical transaction emphasis, creator support narratives, and item legitimacy credentials are fantastic components!",
    gigDetails: "$380 • 8 days • Himalayan Crafts",
    hasResponse: true,
    response: "Nepali artisanship is remarkable Pema. Honored to support the communities!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SamiClay",
    username: "SamiClay",
    country: "Tunisia",
    flag: "https://flagcdn.com/24x18/tn.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Adamas engineered a breathtaking earthenware marketplace with production class offerings and personalized item requests. The ancient technique demonstrations are a marvelous pedagogical element!",
    gigDetails: "$340 • 7 days • Pottery E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RafaelTobacco",
    username: "RafaelTobacco",
    country: "Cuba",
    flag: "https://flagcdn.com/24x18/cu.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Outstanding cigar marketplace with preservation knowledge and storage advice. The taste documentation and beverage recommendations improve the whole retail journey!",
    gigDetails: "$520 • 11 days • Premium Cigars Store",
    hasResponse: true,
    response: "Cuban cigar culture is legendary Rafael. Great project to work on!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LaithGold",
    username: "LaithGold",
    country: "Jordan",
    flag: "https://flagcdn.com/24x18/jo.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Wonderful Arab jewelry marketplace with modification services and ancestry narratives. The legitimacy verification and professional assessment tools generate strong consumer assurance!",
    gigDetails: "$480 • 10 days • Heritage Jewelry",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=RuwanGems",
    username: "RuwanGems",
    country: "Sri Lanka",
    flag: "https://flagcdn.com/24x18/lk.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Adamas developed a superior jewel marketplace with document connection and beginning-to-consumer tracking. Interactive specialist sessions operate efficiently for our intercontinental patrons!",
    gigDetails: "$680 • 14 days • Gemstone E-commerce",
    hasResponse: true,
    response: "Sri Lankan gems are world-famous Ruwan. Thank you for trusting me with this!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AliCarpet",
    username: "AliCarpet",
    country: "Pakistan",
    flag: "https://flagcdn.com/24x18/pk.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Beautiful rug marketplace with comprehensive threading specifications and interior layout simulation. The measurement computation system assists customers in making assured acquisitions!",
    gigDetails: "$520 • 11 days • Carpet E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=LeylaCaviar",
    username: "LeylaCaviar",
    country: "Azerbaijan",
    flag: "https://flagcdn.com/24x18/az.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Deluxe luxury fish roe marketplace with grade tracking and consumption suggestions. The chilled delivery infrastructure guarantees excellent condition on each delivery!",
    gigDetails: "$580 • 12 days • Luxury Food Store",
    hasResponse: true,
    response: "Caspian caviar deserves premium presentation Leyla. Happy with the results!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=KhalidIncense",
    username: "KhalidIncense",
    country: "Oman",
    flag: "https://flagcdn.com/24x18/om.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Charming scent marketplace with classification documentation and application guidelines. The heritage and responsible procurement messaging strongly connects with our patrons!",
    gigDetails: "$380 • 8 days • Aromatics E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=FahadPearls",
    username: "FahadPearls",
    country: "Bahrain",
    flag: "https://flagcdn.com/24x18/bh.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Adamas engineered an refined organic pearl marketplace with diving narratives and legitimacy documentation. The bespoke design feature is genuinely remarkable!",
    gigDetails: "$620 • 13 days • Pearl Jewelry Store",
    hasResponse: true,
    response: "Bahraini pearl diving heritage is fascinating Fahad. Honored to showcase it!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NoraGallery",
    username: "NoraGallery",
    country: "Qatar",
    flag: "https://flagcdn.com/24x18/qa.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Gorgeous creative display network featuring interactive gallery experiences and investor subscription choices. The auction technology for exclusive collections performs magnificently!",
    gigDetails: "$780 • 16 days • Art Gallery Platform",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=SarahScent",
    username: "SarahScent",
    country: "Kuwait",
    flag: "https://flagcdn.com/24x18/kw.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Elegant fragrance marketplace with characteristic matching and individualized composition capabilities. The present bundling and tailored buying support feature is genuinely superb!",
    gigDetails: "$540 • 11 days • Perfume E-commerce",
    hasResponse: true,
    response: "Arabian perfumery is an art form Sarah. Thank you for this opportunity!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=AbdullahDates",
    username: "AbdullahDates",
    country: "Saudi Arabia",
    flag: "https://flagcdn.com/24x18/sa.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Excellent luxury date marketplace with kind references and gift arrangement personalization. The Ramadan exclusive options drive remarkable periodic commerce yearly!",
    gigDetails: "$420 • 9 days • Gourmet Dates Store",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=EmmaLace",
    username: "EmmaLace",
    country: "Belgium",
    flag: "https://flagcdn.com/24x18/be.png",
    timeAgo: "1 year ago",
    isRepeated: true,
    rating: 5,
    review:
      "Adamas developed a sophisticated lace merchandise platform with design collections and made-to-order production. The craftsperson cultural narratives provide marvelous meaning our patrons appreciate!",
    gigDetails: "$380 • 8 days • Lace E-commerce",
    hasResponse: true,
    response: "Belgian lace craftsmanship is legendary Emma. Happy to showcase it online!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MarcMoselle",
    username: "MarcMoselle",
    country: "Luxembourg",
    flag: "https://flagcdn.com/24x18/lu.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Refined vineyard beverage marketplace with winery descriptions and beverage entertainment scheduling. The wine club membership option has shown remarkable success for our firm!",
    gigDetails: "$480 • 10 days • Wine E-commerce",
    hasResponse: false,
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=HansCraft",
    username: "HansCraft",
    country: "Liechtenstein",
    flag: "https://flagcdn.com/24x18/li.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Attractive highland craftsmanship marketplace with community fabricators and uncommon item releases. The distinctiveness greatly fascinates our selective buyers!",
    gigDetails: "$420 • 9 days • Alpine Crafts Store",
    hasResponse: true,
    response: "Liechtenstein's intimate craft community is special Hans. Great collaboration!",
  },
  {
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=JordiSlopes",
    username: "JordiSlopes",
    country: "Andorra",
    flag: "https://flagcdn.com/24x18/ad.png",
    timeAgo: "1 year ago",
    isRepeated: false,
    rating: 5,
    review:
      "Outstanding skiing apparatus marketplace with fitting information and ski resort network integrations. The reservation administration system operates smoothly for our hill community!",
    gigDetails: "$560 • 12 days • Ski Equipment Store",
    hasResponse: false,
  },
]

let currentlyShown = 10
let loadedReviews = 0

document.getElementById("loadMoreBtn").addEventListener("click", () => {
  const reviewsContainer = document.getElementById("reviewsContainer")
  const reviewCount = document.getElementById("reviewCount")
  const loadMoreBtn = document.getElementById("loadMoreBtn")

  // Load 5 more reviews each time
  const reviewsToLoad = Math.min(5, additionalReviews.length - loadedReviews)

  for (let i = 0; i < reviewsToLoad; i++) {
    const review = additionalReviews[loadedReviews + i]

    const reviewHTML = `
      <article class="bg-white rounded-lg p-4 shadow-md review-card">
        <div class="review-header">
          <div class="review-user-info">
            <img src="${review.avatar}" alt="avatar" class="w-12 h-12 rounded-full flex-shrink-0 bg-gray-100" />
            <div class="review-user-details">
              <div class="review-user-meta">
                <p class="font-medium">${review.username}</p>
                <img src="${review.flag}" alt="${review.country}" />
                ${review.isRepeated ? '<span class="repeated-client-badge">Repeated Client</span>' : ""}
              </div>
              <p class="text-xs text-gray-500">${review.country} • ${review.timeAgo}</p>
            </div>
          </div>
          <div class="review-rating">
            ${Array(review.rating)
              .fill(0)
              .map(() => '<span class="star">⭐</span>')
              .join("")}
          </div>
        </div>

        <p class="review-text">${review.review}</p>

        <p class="review-gig-details">${review.gigDetails}</p>

        ${
          review.hasResponse
            ? `<div class="review-response">
                  <p class="response-label">Adamas response:</p>
                  <p class="response-text">${review.response}</p>
                </div>`
            : ""
        }
      </article>
    `

    reviewsContainer.insertAdjacentHTML("beforeend", reviewHTML)
  }

  loadedReviews += reviewsToLoad
  reviewCount.textContent = `Showing ${Math.min(currentlyShown + loadedReviews, additionalReviews.length)} of ${additionalReviews.length}`

  if (loadedReviews >= additionalReviews.length) {
    loadMoreBtn.style.display = "none"
  }
})
