// Central Service Catalog for أي خدمة
// Single source of truth for all service data

export const categories = [
  {
    id: 'cleaning',
    name: 'النظافة والتعقيم',
    slug: 'cleaning',
    image: '/images/النظافة والتعقيم.png',
    description: 'خدمات تنظيف احترافية لمنزلك أو مكتبك بأعلى معايير الجودة',
    homeDescription: 'تنظيف شامل للمنازل والمكاتب وتعقيم احترافي',
    subcategories: [
      { id: 'building-cleaning', title: 'تنظيف عمارات', desc: 'تنظيف وتعقيم شامل للمداخل والممرات والواجهات والمصاعد', img: '/images/building.png' },
      { id: 'pool-cleaning', title: 'تنظيف حمامات سباحة', desc: 'تنظيف وتعقيم المسابح والمناطق المحيطة', img: '/images/pool.png' },
      { id: 'apartment-cleaning', title: 'تنظيف شقق', desc: 'تنظيف شامل للشقق وغرف النوم والمطابخ والحمامات', img: '/images/apartment.png' },
      { id: 'pest-control', title: 'تطهير من الحشرات', desc: 'مكافحة الحشرات والقوارض بمواد آمنة وفعالة', img: '/images/bugs.png' },
      { id: 'house-cleaning', title: 'تنظيف منازل', desc: 'تنظيف يومي أو عميق لجميع أجزاء المنزل', img: '/images/house.png' },
      { id: 'office-cleaning', title: 'تنظيف مكاتب', desc: 'تنظيف وتعقيم المكاتب ومساحات العمل', img: '/images/office.png' },
      { id: 'sofa-cleaning', title: 'تنظيف كنب ومفروشات', desc: 'تنظيف وتعقيم الكنب والسجاد والمفروشات', img: '/images/sofa.png' },
      { id: 'kitchen-cleaning', title: 'تنظيف المطابخ', desc: 'تنظيف وتعقيم المطابخ وإزالة الدهون والبقع', img: '/images/kitchen.png' },
    ],
  },
  {
    id: 'finishing',
    name: 'التشطيب والإصلاح',
    slug: 'finishing',
    image: '/images/تشطيب واصلاح-Photoroom.png',
    description: 'خدمات تشطيب وإصلاح احترافية لمنزلك',
    homeDescription: 'جميع أعمال التشطيب ودهانات والإصلاحات العامة',
    subcategories: [
      { id: 'gypsum', title: 'جبس بورد', desc: 'تركيب وتشطيب الجبس بورد بأحدث التصاميم' },
      { id: 'ceramic', title: 'سيراميك ورخام وبلاط', desc: 'تركيب وإصلاح السيراميك والرخام والبلاط' },
      { id: 'aluminum', title: 'حدادة وألوميتال', desc: 'أعمال الحدادة والألوميتال للنوافذ والأبواب' },
      { id: 'doors', title: 'إصلاح أبواب وشبابيك', desc: 'إصلاح وتركيب الأبواب والشبابيك بجميع أنواعها' },
      { id: 'painting', title: 'نقاشة', desc: 'أعمال الدهان والديكور بأجود أنواع الدهانات' },
    ],
  },
  {
    id: 'maintenance',
    name: 'الصيانة المنزلية',
    slug: 'maintenance',
    image: '/images/غسالة واصلاح-Photoroom.png',
    description: 'صيانة منزلية شاملة على أيدي فنيين متخصصين',
    homeDescription: 'صيانة دورية وإصلاح الأعطال الكهربائية والسباكة وغيرها',
    subcategories: [
      { id: 'plumbing', title: 'سباكة', desc: 'إصلاح تسريبات المياه وصيانة المواسير والأدوات الصحية' },
      { id: 'electrical', title: 'كهربائي', desc: 'صيانة وتركيب الأنظمة الكهربائية والإنارة' },
      { id: 'carpentry', title: 'نجار', desc: 'أعمال النجارة وإصلاح الأثاث الخشبي' },
      { id: 'blacksmith', title: 'حداد', desc: 'أعمال الحدادة وإصلاح الهياكل المعدنية' },
      { id: 'ac-repair', title: 'فني تكييف', desc: 'صيانة وتركيب المكيفات وتنظيف الفلاتر' },
      { id: 'appliance-repair', title: 'فني أجهزة', desc: 'صيانة الأجهزة المنزلية والكهربائية' },
    ],
  },
  {
    id: 'moving',
    name: 'النقل والتركيب',
    slug: 'moving',
    image: '/images/شاحنة-Photoroom.png',
    description: 'خدمات نقل وتركيب آمنة وموثوقة',
    homeDescription: 'نقل العفش وتركيب الأثاث والأجهزة بأمان واحترافية',
    subcategories: [
      { id: 'furniture-moving', title: 'عفش', desc: 'نقل الأثاث بأمان مع التغليف والحماية' },
      { id: 'assembly', title: 'فك وتركيب', desc: 'فك وتركيب الأثاث والأجهزة باحترافية' },
      { id: 'packaging', title: 'تغليف', desc: 'تغليف المحتويات بمواد عالية الجودة' },
      { id: 'crane', title: 'ونش', desc: 'خدمات الرفع بالونش للأماكن المرتفعة' },
    ],
  },
  {
    id: 'security',
    name: 'الأنظمة الأمنية والضمان',
    slug: 'security',
    image: '/images/كاميرة مراقبة-Photoroom.png',
    description: 'حماية منزلك بأحدث الأنظمة الأمنية',
    homeDescription: 'تركيب كاميرات المراقبة وأنظمة الأمن والإنذار',
    subcategories: [
      { id: 'cameras', title: 'تركيب كاميرات', desc: 'تركيب وصيانة كاميرات المراقبة عالية الدقة' },
      { id: 'intercom', title: 'تركيب إنتركم', desc: 'تركيب أنظمة الاتصال الداخلي والجرس' },
      { id: 'alarm', title: 'تركيب إنذار', desc: 'تركيب أنظمة الإنذار ضد السرقة والحريق' },
      { id: 'security-solutions', title: 'حلول أمنية', desc: 'حلول أمنية متكاملة للمنازل والشركات' },
    ],
  },
  {
    id: 'care',
    name: 'الخدمات اليومية والرعاية',
    slug: 'care',
    image: '/images/رعاية أطفال-Photoroom.png',
    description: 'رعاية متخصصة لكبار السن والأطفال',
    homeDescription: 'خدمات رعاية الأطفال وكبار السن والمساعدات المنزلية',
    subcategories: [
      { id: 'elderly-care', title: 'رعاية كبار السن', desc: 'رعاية صحية واجتماعية لكبار السن على أيدي متخصصين' },
      { id: 'child-care', title: 'رعاية الأطفال', desc: 'رعاية آمنة وممتعة للأطفال في المنزل' },
    ],
  },
  {
    id: 'garden',
    name: 'خدمات الحدائق والمساحات الخارجية',
    slug: 'garden',
    image: '/images/outdoor-Photoroom.png',
    description: 'تصميم وصيانة الحدائق والمساحات الخارجية',
    homeDescription: 'تنسيق الحدائق، قص العشب، زراعة النباتات وتنظيف المساحات',
    subcategories: [
      { id: 'landscaping', title: 'تنسيق الحدائق', desc: 'تصميم وتنسيق الحدائق بأحدث الطرق' },
      { id: 'tree-trimming', title: 'قص الأشجار', desc: 'قص وتشذيب الأشجار والشجيرات' },
      { id: 'irrigation', title: 'تركيب شبكات الري', desc: 'تركيب وصيانة شبكات الري التلقائي' },
      { id: 'garden-cleaning', title: 'تنظيف الحدائق', desc: 'تنظيف المساحات الخارجية وإزالة المخلفات' },
    ],
  },
  {
    id: 'car',
    name: 'صيانة السيارات',
    slug: 'car',
    image: '/images/صيانة سيارات-Photoroom.png',
    description: 'صيانة دورية وإصلاح السيارات على أيدي فنيين متخصصين',
    homeDescription: 'صيانة دورية، فحص الأعطال، تغيير الزيوت والإطارات وغيرها',
    subcategories: [
      { id: 'periodic-maintenance', title: 'صيانة دورية', desc: 'الصيانة الدورية الشاملة للسيارات' },
      { id: 'diagnostics', title: 'فحص الأعطال', desc: 'كشف الأعطال بأجهزة حديثة ودقيقة' },
      { id: 'oil-change', title: 'تغيير الزيوت', desc: 'تغيير زيت المحرك والفلاتر بمواد عالية الجودة' },
      { id: 'tires', title: 'إطارات', desc: 'تركيب وإصلاح وموازنة الإطارات' },
      { id: 'car-wash', title: 'غسيل سيارات', desc: 'غسيل وتلميع السيارات داخلياً وخارجياً' },
    ],
  },
]

// Home page carousel services (subset for quick access)
export const homeCarouselServices = [
  { id: 'house-cleaning', title: 'تنظيف منازل', image: '/images/house.png' },
  { id: 'apartment-cleaning', title: 'تنظيف شقق', image: '/images/apartment.png' },
  { id: 'sofa-cleaning', title: 'تنظيف كنب', image: '/images/sofa.png' },
  { id: 'kitchen-cleaning', title: 'تنظيف مطابخ', image: '/images/kitchen.png' },
  { id: 'pool-cleaning', title: 'تنظيف مسابح', image: '/images/pool.png' },
  { id: 'pest-control', title: 'مكافحة حشرات', image: '/images/bugs.png' },
  { id: 'plumbing', title: 'سباكة', image: '/images/plumbing.png' },
  { id: 'electrical', title: 'كهرباء', image: '/images/electrical.png' },
]

// Service profile data templates
export const serviceProfileData = {
  pest: {
    type: 'pest',
    gradient: 'sp-hero-pest',
    features: ['إبادة تامة وفورية', 'ضمان رضا العميل 100%', 'فنيون مكافحة معتمدون', 'مبيدات آمنة ومرخصة'],
    includes: [
      'فحص شامل للمكان لتحديد بؤر الإصابة وأنواع الحشرات',
      'استخدام مبيدات ألمانية آمنة ومرخصة من وزارة الصحة',
      'معالجة الشقوق والفتحات لمنع عودة الحشرات',
      'رش وقائي للمحيط الخارجي للمكان لضمان الحماية',
      'متابعة مجانية خلال فترة الضمان المحددة',
    ],
    faqCategory: 'pest',
    priceNote: 'يختلف السعر حسب حجم المكان ونوع الحشرات',
    showPestSection: true,
  },
  cleaning: {
    type: 'cleaning',
    gradient: 'sp-hero-clean',
    features: ['نظافة عميقة وشاملة', 'ضمان رضا العميل 100%', 'فريق عمل مدرب وموثوق', 'استخدام أحدث المعدات'],
    includes: [
      'تنظيف شامل للغرف والممرات باستخدام معدات متطورة',
      'غسيل وتلميع الأرضيات بمواد مخصصة تحافظ على جودتها',
      'تعقيم وتطهير الحمامات والمطابخ لضمان بيئة صحية',
      'إزالة البقع من الأثاث والمفروشات بعناية فائقة',
      'تعطير المكان بروائح منعشة ومريحة تدوم طويلاً',
    ],
    faqCategory: 'cleaning',
    priceNote: 'يختلف السعر حسب مساحة المكان ودرجة الاتساخ',
    showPestSection: false,
  },
  maintenance: {
    type: 'maintenance',
    gradient: 'sp-hero-maint',
    features: ['إصلاح سريع وفعال', 'ضمان على الصيانة', 'فنيون ذوو خبرة وكفاءة', 'توفير قطع غيار أصلية'],
    includes: [
      'فحص مبدئي لتحديد المشكلة أو العطل بدقة عالية',
      'توفير الأدوات والمعدات اللازمة لإتمام الصيانة بكفاءة',
      'استبدال القطع التالفة بقطع غيار أصلية ومضمونة',
      'اختبار عمل الجهاز أو النظام بعد الانتهاء من الصيانة',
      'تقديم نصائح إرشادية للعميل لتجنب تكرار العطل',
    ],
    faqCategory: 'maintenance',
    priceNote: 'يختلف السعر حسب نوع العطل وقطع الغيار المطلوبة',
    showPestSection: false,
  },
  default: {
    type: 'default',
    gradient: 'sp-hero-default',
    features: ['خدمة احترافية ومضمونة', 'التزام بالمواعيد', 'طاقم عمل متخصص', 'أسعار تنافسية'],
    includes: [
      'خدمة احترافية ومضمونة تلبي احتياجاتك',
      'استخدام أفضل المواد والأدوات لضمان الجودة',
      'فريق عمل مدرب ومجهز للتعامل مع كافة الظروف',
      'إنجاز العمل في الوقت المحدد بكل دقة وكفاءة',
      'متابعة وضمان على العمل لضمان رضاك التام',
    ],
    faqCategory: 'default',
    priceNote: 'يختلف السعر حسب حجم ونطاق الخدمة المطلوبة',
    showPestSection: false,
  },
}

// FAQ data
export const faqData = {
  pest: [
    { q: 'هل يجب أن أغادر المنزل أثناء الرش؟', a: 'نعم، ننصح بإخلاء المكان لمدة ساعتين على الأقل بعد انتهاء الرش، خاصةً إذا كان في المنزل أطفال أو حيوانات أليفة. سيُعلمك الفني بالوقت المناسب للعودة.' },
    { q: 'هل المبيدات آمنة على أفراد الأسرة؟', a: 'جميع المبيدات التي نستخدمها مرخصة من وزارة الصحة المصرية وذات تأثير ضئيل جداً على الإنسان بعد انتهاء فترة التهوية الموصى بها (ساعتان). تبخّر المادة الفعالة يتم بسرعة دون أثر ضار.' },
    { q: 'كم مرة أحتاج الخدمة في السنة؟', a: 'يُنصح بجلسة وقائية كل 3 إلى 6 أشهر للحفاظ على المنزل خالياً من الحشرات تماماً، خاصةً في فصل الصيف. بعض الأماكن تحتاج تكراراً أقل بحسب درجة الإصابة الأولية.' },
    { q: 'هل الخدمة مضمونة في حالة عودة الحشرات؟', a: 'نعم، نوفر ضمان 30 يوماً. إذا عادت الحشرات خلال هذه الفترة، نُعيد الخدمة مجاناً دون أي رسوم إضافية. فقط أخبرنا وسيصل الفني في أقرب وقت.' },
    { q: 'هل أحتاج إلى تغطية الأطعمة والأواني قبل الرش؟', a: 'نعم، ننصح بتغطية الأطعمة المكشوفة والأواني وإبعادها عن مناطق الرش. الفني سيوجهك بالإرشادات الكاملة قبل بدء العمل للحفاظ على سلامة كل شيء.' },
  ],
  cleaning: [
    { q: 'هل تحضرون معدات ومواد التنظيف أم أحتاج توفيرها؟', a: 'نحضر معنا جميع المعدات والمواد اللازمة للتنظيف. لا تحتاج إلى توفير أي شيء، فريقنا مجهز بالكامل بأحدث الأدوات ومواد التنظيف المتخصصة.' },
    { q: 'كم عدد أفراد الفريق الذي سيأتي للتنظيف؟', a: 'يعتمد ذلك على مساحة المكان. للشقق العادية يأتي فريق من 2 إلى 3 أفراد، وللمساحات الكبيرة أو التنظيف العميق نرسل فريقاً أكبر لإنجاز العمل في وقت أقل.' },
    { q: 'كم تستغرق عملية التنظيف لشقة متوسطة الحجم؟', a: 'في المتوسط تستغرق شقة 100م² ما بين ساعتين إلى ثلاث ساعات للتنظيف العادي، وقد تصل إلى 5 ساعات للتنظيف العميق (Deep Cleaning). ستحصل على تقدير دقيق عند الحجز.' },
    { q: 'هل يمكنني الحضور أثناء عملية التنظيف؟', a: 'بالتأكيد، يمكنك التواجد في المنزل أثناء التنظيف إذا رغبت. فريقنا محترف ومُدرَّب على الخصوصية والتعامل الاحترافي الكامل مع العملاء.' },
    { q: 'هل تنظفون المطابخ والحمامات بشكل عميق أيضاً؟', a: 'نعم، التنظيف يشمل الحمامات والمطابخ بشكل كامل وعميق، بما في ذلك تعقيم وتطهير الأسطح، إزالة الترسبات والجير، وتلميع الأرضيات والسيراميك.' },
  ],
  maintenance: [
    { q: 'هل يمكنني معرفة تكلفة الإصلاح قبل البدء؟', a: 'نعم، يقوم الفني بفحص العطل أولاً ثم يُقدّم لك تقديراً واضحاً للتكلفة قبل بدء العمل. لن يُنفَّذ أي شيء دون موافقتك المسبقة على السعر.' },
    { q: 'هل قطع الغيار المستخدمة أصلية؟', a: 'نستخدم دائماً قطع غيار أصلية من الموزعين المعتمدين. في حالات نادرة جداً قد نستخدم بدائل معتمدة وعالية الجودة مع إعلامك مسبقاً والحصول على موافقتك.' },
    { q: 'ما هي مدة الضمان على أعمال الصيانة؟', a: 'نوفر ضمان 30 يوماً على جميع أعمال الصيانة التي نُنفذها. إذا عاد نفس العطل خلال هذه الفترة، سنُصلحه مجاناً تاماً بدون أي رسوم إضافية.' },
    { q: 'كم يستغرق الفني في الوصول بعد الحجز؟', a: 'في حالات الأعطال العاجلة، يمكننا إرسال فني خلال ساعتين في نطاق القاهرة الكبرى. في الحالات العادية، يُحدَّد موعد في نفس اليوم أو اليوم التالي حسب التوافر.' },
    { q: 'هل يمكن إجراء الصيانة الدورية الوقائية قبل حدوث الأعطال؟', a: 'بالطبع! نوفر خدمة الصيانة الوقائية الدورية للأجهزة والأنظمة (تكييفات، سباكة، كهرباء). هذه الخدمة توفر عليك تكاليف أعطال كبيرة مستقبلاً.' },
  ],
  default: [
    { q: 'كيف يمكنني حجز الخدمة؟', a: 'يمكنك الحجز مباشرةً من الموقع بالضغط على "احجز الآن" أو عبر التواصل معنا على واتساب. ستختار الموعد المناسب لك وسيصل الفريق في الوقت المحدد.' },
    { q: 'هل هناك رسوم فحص أو زيارة قبل تنفيذ الخدمة؟', a: 'لا، زيارة المعاينة مجانية تماماً. يزور الفني المكان، يُقيّم المتطلبات، ويُقدم لك تسعيراً واضحاً قبل أي التزام.' },
    { q: 'ما طرق الدفع المتاحة؟', a: 'نقبل الدفع نقداً عند الانتهاء من الخدمة، كما ندعم التحويل البنكي وبطاقات الدفع الإلكتروني. اختر الطريقة الأنسب لك.' },
    { q: 'ما هو نطاق تغطية الخدمة؟', a: 'نغطي حالياً القاهرة الكبرى والجيزة والإسكندرية. نعمل على التوسع المستمر لتغطية المزيد من المناطق قريباً.' },
    { q: 'كيف أتأكد من مستوى الفنيين؟', a: 'جميع فنيينا اجتازوا اختبارات كفاءة عملية وتم التحقق من هويتهم. يمكنك أيضاً الاطلاع على تقييمات العملاء السابقين لكل فني قبل الحجز.' },
  ],
}

// Carousel images for service profiles
export const serviceCarouselImages = {
  'office-cleaning': ['/images/تنظيف مكاتب-1.jpg', '/images/تنظيف مكاتب-2.jpg', '/images/تنظيف مكاتب-3.jpg'],
  'sofa-cleaning': ['/images/تنظيف كنب و مفروشات-1.jpg', '/images/تنظيف كنب و مفروشات-2.jpg', '/images/تنظيف كنب و مفروشات-3.jpg'],
  'house-cleaning': ['/images/تنظيف منازل-1.jpg', '/images/تنظيف منازل-2.jpg', '/images/تنظيف منازل-3.jpg'],
  'apartment-cleaning': ['/images/تنظيف شقق.jpg', '/images/تنظيف شقق (2).jpg', '/images/تنظيف شقق (3).jpg'],
  'building-cleaning': ['/images/تنظيف عمارات (1).png', '/images/تنظيف عمارات (2).png', '/images/تنظيف عمارات (3).png'],
  'kitchen-cleaning': ['/images/تنظيف مطابخ.jpg', '/images/تنظيف مطابخ (2).jpg', '/images/تنظيف مطابخ.png'],
  'pest-control': ['/images/تطهير من الحشرات (1).jpg', '/images/تطهير من الحشرات (2).jpg', '/images/تطهير من الحشرات (3).jpg'],
  'pool-cleaning': ['/images/pool cleaing.jpg', '/images/pool-cleaning (1).jpg', '/images/pool-cleaning (2).jpg'],
}

// Before/after images
export const beforeAfterImages = {
  'kitchen-cleaning': { before: '/images/مطبخ متسخ بعد.jpg', after: '/images/مطبخ متسخ قبل.png' },
}

// Helper functions
export function getCategoryById(id) {
  return categories.find((cat) => cat.id === id)
}

export function getCategoryBySlug(slug) {
  return categories.find((cat) => cat.slug === slug)
}

export function getSubcategoryById(id) {
  for (const cat of categories) {
    const sub = cat.subcategories.find((s) => s.id === id)
    if (sub) return { ...sub, category: cat }
  }
  return null
}

export function getSubcategoryByTitle(title) {
  for (const cat of categories) {
    const sub = cat.subcategories.find((s) => s.title === title)
    if (sub) return { ...sub, category: cat }
  }
  return null
}

export function getServiceType(title) {
  if (!title) return 'default'
  if (title.includes('حشرات') || title.includes('مكافحة') || title.includes('رش')) return 'pest'
  if (title.includes('نظافة') || title.includes('تنظيف') || title.includes('غسيل')) return 'cleaning'
  if (title.includes('صيانة') || title.includes('تصليح') || title.includes('سباكة') || title.includes('كهرباء')) return 'maintenance'
  return 'default'
}

export function getServiceProfileData(title) {
  const type = getServiceType(title)
  return serviceProfileData[type] || serviceProfileData.default
}

export function getCarouselImages(subcategoryId) {
  return serviceCarouselImages[subcategoryId] || [
    'https://placehold.co/1200x500/eaeaea/888?text=Service+Image+1',
    'https://placehold.co/1200x500/eaeaea/888?text=Service+Image+2',
    'https://placehold.co/1200x500/eaeaea/888?text=Service+Image+3',
  ]
}

export function getBeforeAfterImages(subcategoryId) {
  return beforeAfterImages[subcategoryId] || {
    before: 'https://placehold.co/1000x400/3d3d3d/fff?text=Before',
    after: 'https://placehold.co/1000x400/806450/fff?text=After',
  }
}

export function getFAQ(faqCategory) {
  return faqData[faqCategory] || faqData.default
}

// Normalize Arabic text for search
export function normalizeArabic(text) {
  return text
    .replace(/[أإآا]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ي/g, 'ى')
    .trim()
    .toLowerCase()
}

export function searchServices(query) {
  const normalizedQuery = normalizeArabic(query)
  if (!normalizedQuery) return categories

  return categories
    .map((cat) => {
      const matchingSubs = cat.subcategories.filter((sub) => {
        const title = normalizeArabic(sub.title)
        const desc = sub.desc ? normalizeArabic(sub.desc) : ''
        return title.includes(normalizedQuery) || desc.includes(normalizedQuery)
      })

      if (normalizeArabic(cat.name).includes(normalizedQuery)) {
        return cat // Return full category if name matches
      }

      if (matchingSubs.length > 0) {
        return { ...cat, subcategories: matchingSubs }
      }

      return null
    })
    .filter(Boolean)
}

// Legacy URL compatibility helpers
export function parseLegacyServiceParams(searchParams) {
  const title = searchParams.get('title')
  const parent = searchParams.get('parent')
  const desc = searchParams.get('desc')
  const img = searchParams.get('img')

  if (title) {
    const sub = getSubcategoryByTitle(title)
    if (sub) {
      return {
        subcategoryId: sub.id,
        subcategoryTitle: sub.title,
        categoryId: sub.category.id,
        categoryName: sub.category.name,
        description: desc || sub.desc,
        image: img || sub.img,
      }
    }
  }

  return null
}

export function buildBookingUrl(serviceData) {
  const params = new URLSearchParams()
  if (serviceData.title) params.set('service', serviceData.title)
  if (serviceData.desc) params.set('desc', serviceData.desc)
  if (serviceData.img) params.set('img', serviceData.img)
  return `/booking?${params.toString()}`
}
