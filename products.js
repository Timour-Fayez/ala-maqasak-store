/* =====================================================================
   products.js  —  ملف واحد تعدّل منه كل حاجة (من غير ما تلمس التصميم)
   1) STORE   : إعدادات المتجر (الاسم، الواتساب، الماسنجر، السوشيال)
   2) PRODUCTS: المنتجات
   3) PAGES   : نصوص صفحات "من نحن" و"الاستبدال والاسترجاع"
   ===================================================================== */

/* ---------- 1) إعدادات المتجر ---------- */
window.STORE = {
  name: { ar: "على مقاسك", en: "ALA MAQASAK" },
  tagline: {
    ar: "هوديز شبابي وبناتي بتكمّل لوكك",
    en: "Youth & girls hoodies that finish your look"
  },

  // ⚠️ غيّر الرقم ده برقمك: بالصيغة الدولية، من غير + ولا مسافات (مصر = 20 ثم الرقم من غير الصفر)
  whatsapp: "201044531293",
  phoneDisplay: "01044531293",

  // ⚠️ غيّر YOUR_PAGE بيوزر صفحتك على فيسبوك (الجزء اللي بعد facebook.com/)
  messenger: "https://m.me/YOUR_PAGE",

  socials: {
    instagram: "https://instagram.com/YOUR_PAGE",
    facebook: "https://facebook.com/YOUR_PAGE",
    tiktok: "https://tiktok.com/@YOUR_PAGE"
  },

  currency: { ar: "ج.م", en: "EGP" },
  returnDays: 14,

  // لغة رسالة الطلب اللي توصلك على واتساب ("ar" أو "en")
  orderLang: "ar"
};

/* ---------- 2) المنتجات ----------
   gender : "boys" (شبابي) أو "girls" (بناتي)
   fit    : "regular" أو "crop"
   style  : "pullover" أو "zip"
   images : لو حطيت روابط/مسارات صور حقيقية (مثلاً ["img/y01-1.jpg","img/y01-2.jpg"])
            هتظهر بدل الصور المؤقتة. سيبها [] لحد ما تجهّز الصور.
   oldPrice: اختياري، لو موجود بيظهر خصم.
   isNew   : true يظهر في "وصل حديثًا".
*/
window.PRODUCTS = [
  {
    id: "y-01", gender: "boys", fit: "regular", style: "pullover", photoFit: "contain",
    name: { ar: "هودي بيسك أسود", en: "Basic Hoodie - Black" },
    price: 700, isNew: true,
    desc: {
      ar: "هودي سادة بقماش تقيل وكاب بحبل وجيب كنغر. يتلبس مع أي حاجة.",
      en: "A plain hoodie in a heavy fabric with a drawstring hood and kangaroo pocket. Goes with anything."
    },
    details: {
      ar: ["سادة من غير طبعات", "كاب بحبل", "جيب أمامي", "أطراف مطاطية"],
      en: ["Plain, no print", "Drawstring hood", "Front pocket", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#1B1C20", ar: "أسود", en: "Black", image: "img/basic-black.jpg" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"], images: []
  },
  {
    id: "y-02", gender: "boys", fit: "regular", style: "pullover", photoFit: "contain",
    name: { ar: "هودي بيسك أبيض", en: "Basic Hoodie - White" },
    price: 700, isNew: true,
    desc: {
      ar: "هودي سادة بقماش تقيل وكاب بحبل وجيب كنغر. يتلبس مع أي حاجة.",
      en: "A plain hoodie in a heavy fabric with a drawstring hood and kangaroo pocket. Goes with anything."
    },
    details: {
      ar: ["سادة من غير طبعات", "كاب بحبل", "جيب أمامي", "أطراف مطاطية"],
      en: ["Plain, no print", "Drawstring hood", "Front pocket", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#F2F2F2", ar: "أبيض", en: "White", image: "img/basic-white.jpg" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"], images: []
  },
  {
    id: "y-03", gender: "boys", fit: "regular", style: "pullover", photoFit: "contain",
    name: { ar: "هودي بيسك نبيتي", en: "Basic Hoodie - Burgundy" },
    price: 700,
    desc: {
      ar: "هودي سادة بقماش تقيل وكاب بحبل وجيب كنغر. يتلبس مع أي حاجة.",
      en: "A plain hoodie in a heavy fabric with a drawstring hood and kangaroo pocket. Goes with anything."
    },
    details: {
      ar: ["سادة من غير طبعات", "كاب بحبل", "جيب أمامي", "أطراف مطاطية"],
      en: ["Plain, no print", "Drawstring hood", "Front pocket", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#6B1F2B", ar: "نبيتي", en: "Burgundy", image: "img/basic-burgundy.jpg" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"], images: []
  },
  {
    id: "y-04", gender: "boys", fit: "regular", style: "pullover", photoFit: "contain",
    name: { ar: "هودي بيسك بيج", en: "Basic Hoodie - Beige" },
    price: 700,
    desc: {
      ar: "هودي سادة بقماش تقيل وكاب بحبل وجيب كنغر. يتلبس مع أي حاجة.",
      en: "A plain hoodie in a heavy fabric with a drawstring hood and kangaroo pocket. Goes with anything."
    },
    details: {
      ar: ["سادة من غير طبعات", "كاب بحبل", "جيب أمامي", "أطراف مطاطية"],
      en: ["Plain, no print", "Drawstring hood", "Front pocket", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#C9B28F", ar: "بيج", en: "Beige", image: "img/basic-beige.jpg" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"], images: []
  },
  {
    id: "y-05", gender: "boys", fit: "regular", style: "pullover", photoFit: "contain",
    name: { ar: "هودي بيسك أزرق رمادي", en: "Basic Hoodie - Slate blue" },
    price: 700,
    desc: {
      ar: "هودي سادة بقماش تقيل وكاب بحبل وجيب كنغر. يتلبس مع أي حاجة.",
      en: "A plain hoodie in a heavy fabric with a drawstring hood and kangaroo pocket. Goes with anything."
    },
    details: {
      ar: ["سادة من غير طبعات", "كاب بحبل", "جيب أمامي", "أطراف مطاطية"],
      en: ["Plain, no print", "Drawstring hood", "Front pocket", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#5E7A91", ar: "أزرق رمادي", en: "Slate blue", image: "img/basic-slate.jpg" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"], images: []
  },
  {
    id: "g-01", gender: "girls", fit: "crop", style: "zip", photoFit: "contain",
    name: { ar: "هودي زيب كروب بناتي أبيض", en: "Girls Cropped Zip Hoodie - White" },
    price: 350, isNew: true,
    desc: {
      ar: "هودي كروب بسوستة كاملة وجيبين أمامين وكاب. قصة قصيرة تتلبس مع الجينز.",
      en: "Cropped full-zip hoodie with a hood and two front pockets. A short cut that pairs with denim."
    },
    details: {
      ar: ["قصة كروب", "سوستة كاملة", "جيبين أمامين", "كاب", "أطراف مطاطية"],
      en: ["Cropped cut", "Full zip", "Two front pockets", "Hood", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#F2F2F2", ar: "أبيض", en: "White", image: "img/girls-zip-white.jpg" }
    ],
    sizes: ["S", "M", "L", "XL"], images: []
  },
  {
    id: "g-02", gender: "girls", fit: "crop", style: "zip", photoFit: "contain",
    name: { ar: "هودي زيب كروب بناتي بني", en: "Girls Cropped Zip Hoodie - Brown" },
    price: 450, isNew: true,
    desc: {
      ar: "هودي كروب بسوستة كاملة وجيبين أمامين وكاب. قصة قصيرة تتلبس مع الجينز.",
      en: "Cropped full-zip hoodie with a hood and two front pockets. A short cut that pairs with denim."
    },
    details: {
      ar: ["قصة كروب", "سوستة كاملة", "جيبين أمامين", "كاب", "أطراف مطاطية"],
      en: ["Cropped cut", "Full zip", "Two front pockets", "Hood", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#7A4A2B", ar: "بني", en: "Brown", image: "img/girls-zip-brown.jpg" }
    ],
    sizes: ["S", "M", "L", "XL"], images: []
  },
  {
    id: "g-03", gender: "girls", fit: "crop", style: "zip", photoFit: "contain",
    name: { ar: "هودي زيب كروب بناتي سماوي", en: "Girls Cropped Zip Hoodie - Sky blue" },
    price: 550,
    desc: {
      ar: "هودي كروب بسوستة كاملة وجيبين أمامين وكاب. قصة قصيرة تتلبس مع الجينز.",
      en: "Cropped full-zip hoodie with a hood and two front pockets. A short cut that pairs with denim."
    },
    details: {
      ar: ["قصة كروب", "سوستة كاملة", "جيبين أمامين", "كاب", "أطراف مطاطية"],
      en: ["Cropped cut", "Full zip", "Two front pockets", "Hood", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#9CC9EE", ar: "سماوي", en: "Sky blue", image: "img/girls-zip-blue.jpg" }
    ],
    sizes: ["S", "M", "L", "XL"], images: []
  },
  {
    id: "g-04", gender: "girls", fit: "crop", style: "zip", photoFit: "contain",
    name: { ar: "هودي زيب كروب بناتي أخضر مينت", en: "Girls Cropped Zip Hoodie - Mint" },
    price: 650,
    desc: {
      ar: "هودي كروب بسوستة كاملة وجيبين أمامين وكاب. قصة قصيرة تتلبس مع الجينز.",
      en: "Cropped full-zip hoodie with a hood and two front pockets. A short cut that pairs with denim."
    },
    details: {
      ar: ["قصة كروب", "سوستة كاملة", "جيبين أمامين", "كاب", "أطراف مطاطية"],
      en: ["Cropped cut", "Full zip", "Two front pockets", "Hood", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#9CC9B4", ar: "أخضر مينت", en: "Mint", image: "img/girls-zip-mint.jpg" }
    ],
    sizes: ["S", "M", "L", "XL"], images: []
  },
  {
    id: "g-05", gender: "girls", fit: "crop", style: "zip", photoFit: "contain",
    name: { ar: "هودي زيب كروب بناتي كحلي", en: "Girls Cropped Zip Hoodie - Navy" },
    price: 700,
    desc: {
      ar: "هودي كروب بسوستة كاملة وجيبين أمامين وكاب. قصة قصيرة تتلبس مع الجينز.",
      en: "Cropped full-zip hoodie with a hood and two front pockets. A short cut that pairs with denim."
    },
    details: {
      ar: ["قصة كروب", "سوستة كاملة", "جيبين أمامين", "كاب", "أطراف مطاطية"],
      en: ["Cropped cut", "Full zip", "Two front pockets", "Hood", "Ribbed cuffs and hem"]
    },
    colors: [
      { hex: "#1F2A5C", ar: "كحلي", en: "Navy", image: "img/girls-zip-navy.jpg" }
    ],
    sizes: ["S", "M", "L", "XL"], images: []
  }
];

/* ---------- 3) نصوص الصفحات ----------
   كل فقرة سطر منفصل. {days} بتتحول لمدة الاسترجاع تلقائيًا. عدّلها زي ما تحب.
*/
window.PAGES = {
  about: {
    title: { ar: "من نحن", en: "About us" },
    body: {
      ar: [
        "على مقاسك براند ملابس متخصص في الهوديز الشبابي والبناتي. بدأنا بفكرة بسيطة: هودي مريح ويتلبس كل يوم، بقصّة حلوة وسعر معقول.",
        "بنختار الخامات والألوان والقصّات بعناية، ونصمّم كل قطعة عشان تتلبس مع الجينز والترينج والكاجوال.",
        "بتطلب مباشرة من خلال واتساب أو ماسنجر، وبنرد عليك ونأكد معاك المقاس واللون والتوصيل."
      ],
      en: [
        "Ala Maqasak is a clothing brand focused on youth and girls hoodies. We started with a simple idea: a comfortable hoodie you can wear every day, with a good cut and a fair price.",
        "We choose fabrics, colours and cuts with care, and design every piece to go with jeans, joggers and casual outfits.",
        "You order directly through WhatsApp or Messenger, and we reply to confirm size, colour and delivery."
      ]
    }
  },
  returns: {
    title: { ar: "سياسة الاستبدال والاسترجاع", en: "Exchange & return policy" },
    body: {
      ar: [
        "تقدر تستبدل أو ترجّع المنتج خلال {days} يوم من تاريخ الاستلام.",
        "شروط الاستبدال والاسترجاع: المنتج يكون بحالته الأصلية، غير ملبوس وغير مغسول، ومعاه التيكيت والتغليف.",
        "لو المقاس مش مناسب، نبدّله لك بمقاس تاني حسب المتاح.",
        "لو وصلك منتج فيه عيب تصنيع أو مختلف عن اللي طلبته، هنبدّله لك.",
        "للتقديم: ابعت لنا على واتساب أو ماسنجر برقم الطلب وصور المنتج، وهنرد عليك بالخطوات."
      ],
      en: [
        "You can exchange or return an item within {days} days of receiving it.",
        "Conditions: the item must be in its original condition, unworn and unwashed, with tags and packaging.",
        "If the size does not fit, we will swap it for another size, subject to availability.",
        "If you receive an item with a manufacturing defect, or one that differs from what you ordered, we will replace it.",
        "To request: message us on WhatsApp or Messenger with your order number and photos, and we will reply with the next steps."
      ]
    }
  }
};
