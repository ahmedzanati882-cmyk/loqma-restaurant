window.LOQMA = window.LOQMA || {};

/**
 * قائمة الطعام (أسعار تجريبية واقعية بالجنيه المصري وقابلة للتعديل)
 */
window.LOQMA.menuItems = [
  // الوجبات الرئيسية
  {
    id: 1,
    name: "مشويات لقمة المشكلة",
    category: "الوجبات الرئيسية",
    price: 380,
    popular: true,
    tag: "الأكثر طلبًا",
    desc: "تشكيلة فاخرة من الكباب، الكفتة، والشيش طاووق المشوي على الفحم مع خبز محمص وسلطة طحينة.",
    img: "https://images.unsplash.com/photo-1777891257717-6a83ac8e0bac?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "ستيك ريب آي بالزبدة والأعشاب",
    category: "الوجبات الرئيسية",
    price: 450,
    popular: false,
    tag: "اختيار الشيف",
    desc: "شريحة لحم بقري طري مشوية حسب طلبك مع صوص الفلفل والبطاطس المهروسة والخضار السوتيه.",
    img: "https://images.unsplash.com/photo-1694345598429-00511c301452?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "شيش طاووق مشوي على الفحم",
    category: "الوجبات الرئيسية",
    price: 265,
    popular: false,
    tag: "طازج يوميًا",
    desc: "أسياخ صدور الدجاج المتبلة باللبن والتوابل الشرقية مع ثومية وخبز طازج ومخلل.",
    img: "https://images.unsplash.com/photo-1777891257551-bd5ecdb71c7e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "كباب لحم ضاني بالبطاطس",
    category: "الوجبات الرئيسية",
    price: 340,
    popular: false,
    tag: "على الفحم",
    desc: "كباب لحم ضاني متبل ومشوي بعناية يُقدم مع بطاطس مقلية ذهبية وخضروات مشوية.",
    img: "https://images.unsplash.com/photo-1726947147359-65de4d245979?auto=format&fit=crop&w=800&q=80"
  },

  // البرجر
  {
    id: 5,
    name: "برجر لقمة سبيشيال دبل",
    category: "البرجر",
    price: 235,
    popular: true,
    tag: "الأكثر مبيعًا",
    desc: "قطعتا لحم أنجوس مشويتان على اللهب، جبن شيدر ذائب، خس، بصل مكرمل، وصوص لقمة المدخن.",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "تشيز برجر كرسبي",
    category: "البرجر",
    price: 195,
    popular: false,
    tag: "جديد",
    desc: "صدر دجاج مقرمش بالتوابل الخاصة مع شرائح الجبن، خس طازج، ومايونيز الأعشاب.",
    img: "https://images.unsplash.com/photo-1692737347720-90de4c1862d6?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    name: "بلاك ترافل برجر",
    category: "البرجر",
    price: 260,
    popular: false,
    tag: "جورميه",
    desc: "خبز بريوش أسود طري مع برجر لحم فاخر، فطر مشوي، جبن سويسري، وصوص الترافل.",
    img: "https://images.unsplash.com/photo-1536748240857-8179775c9a67?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 8,
    name: "سموك هاوس برجر كومبو",
    category: "البرجر",
    price: 245,
    popular: false,
    tag: "مع البطاطس",
    desc: "لحم بقري مشوي مع بيف بيكون مدخن، صوص الباربكيو، حلقات بصل مقرمشة، وبطاطس مقلية.",
    img: "https://images.unsplash.com/photo-1761315413892-e657595928ed?auto=format&fit=crop&w=800&q=80"
  },// البيتزا
  {
    id: 9,
    name: "بيتزا بيبروني مدخنة",
    category: "البيتزا",
    price: 240,
    popular: true,
    tag: "الأكثر طلبًا",
    desc: "عجينة إيطالية مخمرة 24 ساعة مع صوص طماطم غني، جبن موتزاريلا طبيعي، وشرائح بيبروني بقري.",
    img: "https://images.unsplash.com/photo-1573821663912-6df460f9c684?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    name: "بيتزا مارجريتا نابولي",
    category: "البيتزا",
    price: 190,
    popular: false,
    tag: "كلاسيك",
    desc: "صلصة طماطم سان مارزانو، جبن موتزاريلا طازج، أوراق ريحان عطري، ورشة زيت زيتون بكر.",
    img: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    name: "بيتزا أرتيزان بالأعشاب والجبن",
    category: "البيتزا",
    price: 255,
    popular: false,
    tag: "مخبوزة بالحطب",
    desc: "مزيج فاخر من أربعة أنواع جبن إيطالي مع أعشاب البحر المتوسط وحواف مقرمشة ذهبية.",
    img: "https://images.unsplash.com/photo-1683550070624-655e456450fd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    name: "بيتزا طماطم كرزية وريحان",
    category: "البيتزا",
    price: 215,
    popular: false,
    tag: "نباتي",
    desc: "طماطم كرزية مشوية مع موتزاريلا بافالو وصوص بيستو طازج بنكهة إيطالية أصيلة.",
    img: "https://images.unsplash.com/photo-1774806189085-50ffb246e013?auto=format&fit=crop&w=800&q=80"
  },

  // الساندوتشات
  {
    id: 13,
    name: "شاورما لحم عربي سبيشيال",
    category: "الساندوتشات",
    price: 155,
    popular: true,
    tag: "الأكثر طلبًا",
    desc: "شرائح لحم مشوي على السيخ بتتبيلة شرقية مع طحينة، بصل، بقدونس، ومخلل في خبز طازج.",
    img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 14,
    name: "راب دجاج مشوي بالثومية",
    category: "الساندوتشات",
    price: 140,
    popular: false,
    tag: "سريع ولذيذ",
    desc: "دجاج شاورما متبل ومشوي مع ثومية كريمية وخس مقرمش وبطاطس محمرة.",
    img: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 15,
    name: "ساندوتش لقمة كرسبي راب",
    category: "الساندوتشات",
    price: 150,
    popular: false,
    tag: "مقرمش",
    desc: "تورتيلا محمصة محشوة بستربس الدجاج المقرمش مع جبن شيدر وصوص سبايسي خفيف.",
    img: "https://images.unsplash.com/photo-1760888548893-bc2f7e09e972?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 16,
    name: "ساندوتش ستيك جريل بالجبن",
    category: "الساندوتشات",
    price: 185,
    popular: false,
    tag: "مميز",
    desc: "خبز بانيني محمص محشو بشرائح الستيك المشوي والفلفل الألوان والجبن الذائب.",
    img: "https://images.unsplash.com/photo-1676300187437-f09c6397a959?auto=format&fit=crop&w=800&q=80"
  },

  // المقبلات
  {
    id: 17,
    name: "تشكيلة مقبلات لقمة الشرقية",
    category: "المقبلات",
    price: 165,
    popular: false,
    tag: "للمشاركة",
    desc: "صحن متكامل يضم الحمص، المتبل، ورق العنب، والخبز المحمص بزيت الزيتون.",
    img: "https://images.unsplash.com/photo-1767114915974-3481fa23cbb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 18,
    name: "حمص بالطحينة وزيت الزيتون",
    category: "المقبلات",
    price: 75,
    popular: false,
    tag: "كلاسيك",
    desc: "حمص كريمي ناعم مخفوق بالطحينة وعصير الليمون ومغطى بزيت الزيتون البكر والسماق.",
    img: "https://images.unsplash.com/photo-1636044996113-58f159578a9d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 19,
    name: "بطاطس ذهبية مقرمشة بالتوابل",
    category: "المقبلات",
    price: 65,
    popular: false,
    tag: "مقرمشة",
    desc: "سلة بطاطس طازجة مقلية حتى القرمشة المثالية مع بهارات لقمة وصوص الجبن.",
    img: "https://images.unsplash.com/photo-1700406901630-be74b14dbb5e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 20,
    name: "خبز مقرمش مع تغميسات الشيف",
    category: "المقبلات",
    price: 90,
    popular: false,
    tag: "مقبلات ساخنة",
    desc: "خبز مخبوز طازج بالثوم والأعشاب يُقدم مع ثلاث تغميسات مميزة.",
    img: "https://images.unsplash.com/photo-1763637674539-5ef67d4a4506?auto=format&fit=crop&w=800&q=80"
  },// المشروبات
  {
    id: 21,
    name: "موهيتو ليمون ونعناع منعش",
    category: "المشروبات",
    price: 75,
    popular: false,
    tag: "مثلج",
    desc: "ليمون طازج مع أوراق النعناع الفريش والثلج المجروش والصودا المنعشة.",
    img: "https://images.unsplash.com/photo-1690921822670-5929218ab41d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 22,
    name: "آيس سبانيش لاتيه",
    category: "المشروبات",
    price: 85,
    popular: false,
    tag: "الأكثر طلبًا",
    desc: "إسبريسو غني ممزوج بالحليب البارد والحليب المكثف المحلى فوق مكعبات الثلج.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 23,
    name: "سموذي مانجو طازج",
    category: "المشروبات",
    price: 80,
    popular: false,
    tag: "طبيعي 100%",
    desc: "مانجو طبيعي مخفوق بدون إضافات صناعية لمذاق استوائي غني ومنعش.",
    img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 24,
    name: "موهيتو فيري بيري مثلج",
    category: "المشروبات",
    price: 85,
    popular: false,
    tag: "منعش",
    desc: "مزيج التوت البري والأحمر مع النعناع والليمون لإحساس انتعاش فوري.",
    img: "https://images.unsplash.com/photo-1753263453239-fef8e92b5040?auto=format&fit=crop&w=800&q=80"
  },

  // الحلويات
  {
    id: 25,
    name: "بقلاوة تركية بالفستق الحلبي",
    category: "الحلويات",
    price: 120,
    popular: false,
    tag: "شرقي فاخر",
    desc: "طبقات رقائق مقرمشة محشوة بأجود أنواع الفستق الحلبي ومسقية بالشربات الخفيف.",
    img: "https://images.unsplash.com/photo-1617806501553-d3a6a3a7b227?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 26,
    name: "كنافة بالقشطة والفستق",
    category: "الحلويات",
    price: 110,
    popular: false,
    tag: "ساخنة",
    desc: "كنافة ذهبية محشوة بقشطة طازجة غنية ومزينة بالفستق المجروش.",
    img: "https://images.unsplash.com/photo-1617806501736-fc7cab7c05bf?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 27,
    name: "تورتة شوكولاتة غنية",
    category: "الحلويات",
    price: 135,
    popular: false,
    tag: "شوكولاتة بلجيكية",
    desc: "طبقات كيك شوكولاتة هشة مغطاة بصوص جاناش الشوكولاتة الداكنة الناعم.",
    img: "https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 28,
    name: "تشيز كيك فراولة",
    category: "الحلويات",
    price: 125,
    popular: false,
    tag: "كريمي",
    desc: "تشيز كيك مخبوز بقوام كريمي ناعم مع طبقة بسكويت مقرمشة وصوص الفراولة الطازج.",
    img: "https://images.unsplash.com/photo-1744421460450-80702774eb9e?auto=format&fit=crop&w=800&q=80"
  }
];