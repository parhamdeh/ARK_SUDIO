// ============================================================
// ARK STUDIO - Bilingual (FA/EN) + Image Uploader + Clay UI
// ============================================================

// دیکشنری ترجمه‌ها
const translations = {
  fa: {
    brandSub: 'آرک استودیو یزد',
    navHome: 'خانه',
    navPackages: 'پکیج‌ها',
    navServices: 'خدمات',
    navWhy: 'چرا آرک؟',
    navPortfolio: 'نمونه‌کارها',
    navContact: 'تماس با ما',

    heroBadge: 'CONTENT PRODUCTION STUDIO • YAZD',
    heroTitle: 'شروعی قدرتمند برای <span class="text-gradient-red">دیده‌شدن برند شما</span>',
    heroDesc: 'تولید محتوای حرفه‌ای با کیفیت جهانی؛ محتوای هدفمند، خلاقانه و مناسب با الگوریتم اینستاگرام برای رشد واقعی پیج و افزایش تعامل کسب‌وکار شما.',
    heroBtn1: 'مشاهده پکیج‌های اقتصادی',
    heroBtn2: 'مشاوره اختصاصی رایگان',

    stat1Num: '+۴',
    stat1Label: 'جلسه فیلم‌برداری در ماه',
    stat2Num: '12K',
    stat2Label: 'شروع پکیج از تومان',
    stat3Label: 'تعهد به کیفیت جهانی',

    tag1: 'فیلم‌برداری حرفه‌ای',
    tag2: 'تدوین و تیزر',
    tag3: 'رشد واقعی پیج',

    sloganText: 'محتوای حرفه‌ای، <span>سرمایه‌گذاری هوشمندانه</span> است.',

    packagesTitle: 'پکیج‌های <span class="text-gradient-red">اقتصادی آرک استودیو</span>',
    packagesSub: 'انتخاب هوشمندانه بر اساس نیاز برند شما؛ همراه با مدیریت کامل پیج و مشاوره اختصاصی',

    pkgNormalName: 'پکیج اقتصادی',
    pkgNormalDesc: 'مناسب شروع و تثبیت حضور منظم برند در اینستاگرام',
    pkgNormalF1: '۴ ویدیو در ماه',
    pkgNormalF2: 'در ۴ جلسه فیلم‌برداری',
    pkgNormalF3: 'فیلم‌برداری و تدوین حرفه‌ای',
    pkgNormalF4: 'طراحی کاور و تیزر',
    pkgNormalF5: 'آپلود و انتشار محتوا',
    chooseNormal: 'انتخاب پکیج Normal',

    pkgVipName: 'پکیج VIP',
    pkgVipDesc: 'تعادل عالی میان تعداد محتوا، تعامل و رشد سریع پیج',
    pkgVipF1: '۸ ویدیو در ماه',
    pkgVipF2: 'در ۴ جلسه فیلم‌برداری',
    pkgVipF3: 'فیلم‌برداری و تدوین حرفه‌ای',
    pkgVipF4: 'مدیریت کامل پیج و انتشار',
    pkgVipF5: 'مشاوره اختصاصی برند شما',
    chooseVip: 'انتخاب پکیج VIP',

    pkgCipName: 'پکیج CIP (اختصاصی)',
    pkgCipDesc: 'حداکثر قدرت محتوایی برای برندهایی با هدف تسخیر بازار',
    pkgCipF1: '۱۲ ویدیو در ماه',
    pkgCipF2: 'در ۴ جلسه فیلم‌برداری',
    pkgCipF3: 'تولید محتوای خاص و کاور اختصاصی',
    pkgCipF4: 'مدیریت کامل پیج و استراتژی محتوا',
    pkgCipF5: 'پشتیبانی و مشاوره در تمام مراحل',
    chooseCip: 'انتخاب پکیج CIP',

    bestSeller: 'پرفروش‌ترین',
    priceLabel: 'قیمت نهایی پکیج',
    currency: 'تومان',

    servicesTitle: 'خدمات تخصصی <span class="text-gradient-red">آرک استودیو</span>',
    servicesSub: 'از ایده و فیلم‌برداری تا انتشار نهایی، تمام مراحل در کنار شما هستیم',
    srv1Title: 'فیلم‌برداری حرفه‌ای',
    srv1Desc: 'ضبط تصاویر سینمایی و تبلیغاتی با تجهیزات پیشرفته و نورپردازی استاندارد در یزد.',
    srv2Title: 'تدوین حرفه‌ای',
    srv2Desc: 'تدوین ریتمیک، اصلاح رنگ، صداگذاری و تیزرهای جذاب متناسب با هویت برند شما.',
    srv3Title: 'مدیریت کامل پیج',
    srv3Desc: 'برنامه‌ریزی تقویم محتوایی، انتشار اصولی و تعامل هدفمند با مخاطبین.',
    srv4Title: 'آپلود و انتشار محتوا',
    srv4Desc: 'انتشار در بهترین زمان‌بندی ممکن مطابق با الگوریتم اینستاگرام.',
    srv5Title: 'طراحی کاور و تیزر',
    srv5Desc: 'طراحی گرافیک کاورهای کلیک‌خور و تیزرهای جذاب برای جلب توجه مخاطب.',
    srv6Title: 'مشاوره اختصاصی برند',
    srv6Desc: 'تحلیل رقبا و ارائه استراتژی محتوایی اختصاصی برای رشد واقعی کسب‌وکار شما.',

    whyTitle: 'چرا <span class="text-gradient-red">آرک استودیو</span>؟',
    why1Title: 'کیفیت حرفه‌ای، نتایج ماندگار',
    why1Desc: 'استفاده از تجهیزات مدرن و تیم متخصص برای خلق تصاویری در شأن برند شما.',
    why2Title: 'محتوای هدفمند خلاقانه',
    why2Desc: 'طراحی سناریو و محتوای کاملاً منطبق با الگوریتم اینستاگرام و علایق مخاطب هدف.',
    why3Title: 'تمرکز بر رشد واقعی پیج',
    why3Desc: 'افزایش جذب تعامل (Engagement) و تبدیل فالوور به مشتری واقعی.',
    why4Title: 'پشتیبانی در تمام مراحل',
    why4Desc: 'ارتباط مستقیم و همراهی مستمر از لحظه ایده‌پردازی تا انتشار و بازخورد.',

    portfolioTitle: 'نمونه‌کارها و <span class="text-gradient-red">پروژه‌های برندها</span>',
    portfolioSub: 'بخشی از خروجی‌های استودیو در حوزه تبلیغات، ریلز و تیزرهای تجاری',
    uploadTitle: 'بارگذاری تصاویر واقعی (لوگو و پوستر پکیج‌ها)',
    uploadSub: 'تصاویر خود را از سیستم انتخاب کنید تا بلافاصله در سایت جایگزین شوند (در حافظه مرورگر ذخیره می‌شود)',
    btnUploadLogo: 'انتخاب لوگوی ARK',
    btnUploadPoster: 'انتخاب پوستر پکیج‌ها',
    btnResetImages: 'بازنشانی تصاویر',
    posterCardTitle: 'پوستر رسمی پکیج‌های اقتصادی ARK STUDIO',
    posterCardBtn: 'مشاهده در اینستاگرام',
    port1Title: 'تیزر تبلیغاتی برند تجاری',
    port1Sub: 'فیلم‌برداری • تدوین • کاور اختصاصی',
    port2Title: 'پکیج محتوایی اینستاگرام',
    port2Sub: 'مدیریت پیج • تولید ۸ ویدیو ماهانه',
    port3Title: 'کمپین محتوایی رشد پیج',
    port3Sub: 'مشاوره برند • استراتژی الگوریتم',

    contactTitle: 'همراه رشد برند شما هستیم',
    contactDesc: 'برای دریافت مشاوره اختصاصی و رزرو نوبت فیلم‌برداری در یزد، از طریق راه‌های زیر با ما در ارتباط باشید.',
    contactPhoneLabel: 'شماره تماس مستقیم',
    contactInstaLabel: 'صفحه اینستاگرام',
    contactAddrLabel: 'آدرس استودیو',
    contactAddrValue: 'بلوار دانشگاه، بعد از چهار راه پژوهش، کوچه قانون، نبش شفا',
    formTitle: 'درخواست مشاوره سریع',
    formNameLabel: 'نام و نام خانوادگی',
    formNamePlaceholder: 'مثلاً: علی محمدی',
    formPhoneLabel: 'شماره تماس',
    formPkgLabel: 'پکیج مورد نظر',
    formMsgLabel: 'توضیحات برند / کسب‌وکار',
    formMsgPlaceholder: 'کمی درباره کسب‌وکار و هدف خود بنویسید...',
    formSubmit: 'ارسال درخواست از طریق واتساپ / تماس',
    footerSub: 'آرک استودیو یزد | تولید محتوای حرفه‌ای با کیفیت جهانی'
  },

  en: {
    brandSub: 'ARK STUDIO YAZD',
    navHome: 'Home',
    navPackages: 'Packages',
    navServices: 'Services',
    navWhy: 'Why ARK?',
    navPortfolio: 'Portfolio',
    navContact: 'Contact',

    heroBadge: 'CONTENT PRODUCTION STUDIO • YAZD',
    heroTitle: 'A Powerful Start to <span class="text-gradient-red">Make Your Brand Seen</span>',
    heroDesc: 'World-class professional content production; targeted, creative content aligned with the Instagram algorithm to genuinely grow your page and engagement.',
    heroBtn1: 'View Economic Packages',
    heroBtn2: 'Free Brand Consultation',

    stat1Num: '4+',
    stat1Label: 'Shooting Sessions / Month',
    stat2Num: '12K',
    stat2Label: 'Packages Start From (Toman)',
    stat3Label: 'Commitment to World-Class Quality',

    tag1: 'Pro Videography',
    tag2: 'Editing & Teasers',
    tag3: 'Real Page Growth',

    sloganText: 'Professional content is <span>smart investment</span>.',

    packagesTitle: '<span class="text-gradient-red">ARK STUDIO</span> Economic Packages',
    packagesSub: 'Smart choice based on your brand needs; including full page management and dedicated consultation.',

    pkgNormalName: 'Normal Package',
    pkgNormalDesc: 'Ideal for starting and maintaining a consistent Instagram presence',
    pkgNormalF1: '4 videos per month',
    pkgNormalF2: 'In 4 shooting sessions',
    pkgNormalF3: 'Pro videography & editing',
    pkgNormalF4: 'Cover & teaser design',
    pkgNormalF5: 'Content upload & publishing',
    chooseNormal: 'Select Normal Package',

    pkgVipName: 'VIP Package',
    pkgVipDesc: 'Perfect balance between content volume, engagement, and rapid growth',
    pkgVipF1: '8 videos per month',
    pkgVipF2: 'In 4 shooting sessions',
    pkgVipF3: 'Pro videography & editing',
    pkgVipF4: 'Full page management & publishing',
    pkgVipF5: 'Dedicated brand consultation',
    chooseVip: 'Select VIP Package',

    pkgCipName: 'CIP Package (Custom)',
    pkgCipDesc: 'Maximum content power for brands aiming to dominate the market',
    pkgCipF1: '12 videos per month',
    pkgCipF2: 'In 4 shooting sessions',
    pkgCipF3: 'Custom content & exclusive covers',
    pkgCipF4: 'Full page management & content strategy',
    pkgCipF5: 'Full support & consultation at every step',
    chooseCip: 'Select CIP Package',

    bestSeller: 'Best Seller',
    priceLabel: 'Final Package Price',
    currency: 'Toman',

    servicesTitle: '<span class="text-gradient-red">ARK STUDIO</span> Specialized Services',
    servicesSub: 'From concept and shooting to final publishing, we are with you at every step',
    srv1Title: 'Pro Videography',
    srv1Desc: 'Cinematic and commercial shooting with advanced gear and standard lighting in Yazd.',
    srv2Title: 'Pro Video Editing',
    srv2Desc: 'Rhythmic editing, color grading, sound design, and engaging brand teasers.',
    srv3Title: 'Full Page Management',
    srv3Desc: 'Content calendar planning, proper publishing, and targeted audience engagement.',
    srv4Title: 'Upload & Publishing',
    srv4Desc: 'Publishing at optimal times aligned with the Instagram algorithm.',
    srv5Title: 'Cover & Teaser Design',
    srv5Desc: 'High-CTR cover graphics and eye-catching teasers to grab audience attention.',
    srv6Title: 'Dedicated Brand Consulting',
    srv6Desc: 'Competitor analysis and custom content strategy for real business growth.',

    whyTitle: 'Why <span class="text-gradient-red">ARK STUDIO</span>?',
    why1Title: 'Pro Quality, Lasting Results',
    why1Desc: 'Modern equipment and an expert team to create visuals worthy of your brand.',
    why2Title: 'Creative Targeted Content',
    why2Desc: 'Scripts and content fully aligned with the Instagram algorithm and target audience.',
    why3Title: 'Focus on Real Page Growth',
    why3Desc: 'Boost engagement and turn followers into real customers.',
    why4Title: 'Support at Every Step',
    why4Desc: 'Direct communication and continuous support from ideation to publishing.',

    portfolioTitle: 'Portfolio & <span class="text-gradient-red">Brand Projects</span>',
    portfolioSub: 'A selection of studio outputs in advertising, reels, and commercial teasers',
    uploadTitle: 'Upload Real Images (Logo & Package Poster)',
    uploadSub: 'Choose your images from your device to instantly replace them on the site (saved in browser storage)',
    btnUploadLogo: 'Choose ARK Logo',
    btnUploadPoster: 'Choose Package Poster',
    btnResetImages: 'Reset Images',
    posterCardTitle: 'Official ARK STUDIO Economic Packages Poster',
    posterCardBtn: 'View on Instagram',
    port1Title: 'Commercial Brand Teaser',
    port1Sub: 'Videography • Editing • Custom Cover',
    port2Title: 'Instagram Content Package',
    port2Sub: 'Page Management • 8 Videos / Month',
    port3Title: 'Page Growth Content Campaign',
    port3Sub: 'Brand Consulting • Algorithm Strategy',

    contactTitle: "We're With You to Grow Your Brand",
    contactDesc: 'For dedicated consultation and booking a shooting session in Yazd, reach out via the channels below.',
    contactPhoneLabel: 'Direct Phone',
    contactInstaLabel: 'Instagram Page',
    contactAddrLabel: 'Studio Address',
    contactAddrValue: 'Bolvar-e Daneshgah, after Chahar Rahe Pazhohesh, Kooche Qanoon, Nabsh-e Shafa, Yazd',
    formTitle: 'Quick Consultation Request',
    formNameLabel: 'Full Name',
    formNamePlaceholder: 'e.g. John Doe',
    formPhoneLabel: 'Phone Number',
    formPkgLabel: 'Preferred Package',
    formMsgLabel: 'Brand / Business Details',
    formMsgPlaceholder: 'Tell us briefly about your business and goals...',
    formSubmit: 'Send Request via WhatsApp / Call',
    footerSub: 'ARK STUDIO YAZD | World-Class Content Production'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. سال جاری
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. اسکرول پروگرس
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;
  });

  // 3. منوی موبایل
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => navLinks.classList.remove('open'))
    );
  }

  // 4. سیستم دوزبانه (FA / EN)
  let currentLang = localStorage.getItem('ark_lang') || 'fa';
  const langToggle = document.getElementById('langToggle');
  const langLabel = document.getElementById('langLabel');

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ark_lang', lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    if (langLabel) langLabel.textContent = lang === 'fa' ? 'EN' : 'فا';

    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'fa' ? 'en' : 'fa');
    });
  }
  applyLanguage(currentLang);

  // 5. بارگذاری و ذخیره لوگو و پوستر در مرورگر (حل مشکل نمایش تصاویر)
  const logoInputs = [
    document.getElementById('siteLogoImg'),
    document.getElementById('heroLogoImg'),
    document.getElementById('siteLogoClone')
  ];
  const posterImgs = [
    document.getElementById('mainPosterImg'),
    ...document.querySelectorAll('.poster-clone')
  ];

  const defaultLogoSVG =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'><circle cx='150' cy='150' r='140' fill='%2315080c' stroke='%23ff1e42' stroke-width='6'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='%23ff1e42' font-size='60' font-weight='900' font-family='Arial'>ARK</text></svg>";

  const defaultPosterSVG =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'><rect width='800' height='1000' fill='%2314080c'/><text x='400' y='480' text-anchor='middle' fill='%23ff1e42' font-size='36' font-weight='bold' font-family='Arial'>ARK STUDIO POSTER</text><text x='400' y='540' text-anchor='middle' fill='%23aaa' font-size='22' font-family='Arial'>Click Upload Poster Above</text></svg>";

  function setAllImages(imgs, src) {
    imgs.forEach((img) => {
      if (!img) return;
      img.src = src;
      img.style.display = 'block';
    });
  }

  // بازیابی تصاویر ذخیره شده
  const savedLogo = localStorage.getItem('ark_custom_logo');
  const savedPoster = localStorage.getItem('ark_custom_poster');

  if (savedLogo) setAllImages(logoInputs, savedLogo);
  else {
    logoInputs.forEach((img) => {
      if (!img) return;
      img.onerror = () => { img.onerror = null; img.src = defaultLogoSVG; };
    });
  }

  if (savedPoster) setAllImages(posterImgs, savedPoster);
  else {
    posterImgs.forEach((img) => {
      if (!img) return;
      img.onerror = () => { img.onerror = null; img.src = defaultPosterSVG; };
    });
  }

  // آپلود لوگو از سیستم
  const logoUploadInput = document.getElementById('logoUploadInput');
  if (logoUploadInput) {
    logoUploadInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        localStorage.setItem('ark_custom_logo', dataUrl);
        setAllImages(logoInputs, dataUrl);
      };
      reader.readAsDataURL(file);
    });
  }

  // آپلود پوستر از سیستم
  const posterUploadInput = document.getElementById('posterUploadInput');
  if (posterUploadInput) {
    posterUploadInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target.result;
        localStorage.setItem('ark_custom_poster', dataUrl);
        setAllImages(posterImgs, dataUrl);
      };
      reader.readAsDataURL(file);
    });
  }

  // بازنشانی تصاویر
  const resetBtn = document.getElementById('resetImagesBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem('ark_custom_logo');
      localStorage.removeItem('ark_custom_poster');
      setAllImages(logoInputs, 'assets/images/logo.png');
      setAllImages(posterImgs, 'assets/images/poster.jpg');
      logoInputs.forEach((img) => {
        if (!img) return;
        img.onerror = () => { img.onerror = null; img.src = defaultLogoSVG; };
      });
      posterImgs.forEach((img) => {
        if (!img) return;
        img.onerror = () => { img.onerror = null; img.src = defaultPosterSVG; };
      });
    });
  }

  // 6. انتخاب پکیج و اسکرول به فرم
  const pkgSelect = document.getElementById('clientPkg');
  document.querySelectorAll('.select-pkg').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-pkg');
      if (pkgSelect && val) pkgSelect.value = val;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 7. ارسال فرم به واتساپ
  const consultForm = document.getElementById('consultForm');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const pkg = document.getElementById('clientPkg').value;
      const msg = document.getElementById('clientMsg').value.trim();

      const text =
        currentLang === 'fa'
          ? `سلام آرک استودیو 👋\nنام: ${name}\nشماره تماس: ${phone}\nپکیج انتخابی: ${pkg}\nتوضیحات: ${msg || 'مشاوره اختصاصی'}`
          : `Hello ARK STUDIO 👋\nName: ${name}\nPhone: ${phone}\nPackage: ${pkg}\nDetails: ${msg || 'Dedicated consultation'}`;

      window.open(`https://wa.me/989017260666?text=${encodeURIComponent(text)}`, '_blank');
    });
  }
});