export default {
  common: {
    backToTop: 'بازگشت به بالا'
  },
  nav: {
    brand: 'PoE',
    home: 'خانه',
    calculator: 'ماشین‌حساب',
    privacy: 'حریم خصوصی',
    contact: 'تماس',
    themeDark: 'تم شب',
    themeLight: 'تم روز',
    langSwitch: 'تغییر زبان'
  },
  home: {
    badge: 'مستقل · کاملاً سمت کلاینت · بدون بک‌اند',
    title: 'برنامه‌ریزی دقیق بودجه توان PoE سوئیچ‌ها',
    subtitle:
      'مصرف رزرو اسمی IEEE و واقعی را روی 6 سوئیچ محبوب مقایسه کنید، افت کابل Cat5e تا Cat8 و پیک بوت/IR را لحاظ کنید، چیدمان پورت‌ها را بصری ببینید، توان AC را به ماشین‌حساب UPS بفرستید و خروجی PDF، Excel یا CSV بگیرید.',
    ctaPrimary: 'ورود به ماشین‌حساب PoE',
    ctaSecondary: 'حریم خصوصی',
    featuresTitle: 'طراحی‌شده برای مهندسان شبکه و تیم‌های IT',
    features: {
      switchesTitle: '6 مدل سوئیچ محبوب پیش‌فرض',
      switchesDesc:
        'شروع سریع با سوئیچ‌های Cisco، Ubiquiti UniFi، MikroTik و HPE Aruba — به‌علاوه ورود دستی بودجه، پورت و حالت منبع تغذیه افزونه (N+1).',
      typicalTitle: 'رزرو IEEE در برابر مصرف واقعی',
      typicalDesc:
        'مقایسه هم‌زمان سقف تضمینی IEEE 802.3af/at/bt با مصرف واقعی روزمره، همراه با حاشیه اوج مصرف بوت سرد و مادون‌قرمز شب (0 تا 30%).',
      deratingTitle: 'افت توان کابل Cat5e تا Cat8',
      deratingDesc:
        'لحاظ کردن افت مقاومت مسی کابل‌های Cat5e، Cat6، Cat6A، Cat7 و Cat8 در متراژ 0 تا 100 متر برای محاسبه حاشیه امن واقعی‌تر.',
      panelTitle: 'پنل جلویی گرافیکی سوئیچ',
      panelDesc:
        'نمایش پورت‌به‌پورت سوئیچ با رنگ‌بندی گروه‌های دستگاه، مشخص شدن پورت‌های آزاد و جزئیات هر پورت هنگام قرار گرفتن ماوس.',
      upgradeTitle: 'ارسال به UPS و پیشنهاد ارتقا',
      upgradeDesc:
        'تخمین توان ورودی AC (بازده ~85%) با لینک مستقیم به ماشین‌حساب UPS و پیشنهاد خودکار سوئیچ بعدی هنگام عبور از بودجه یا پورت.',
      exportTitle: 'اشتراک‌گذاری و خروجی کامل',
      exportDesc:
        'وضعیت محاسبه را با URL query params معتبر به اشتراک بگذارید و خروجی پاک‌سازی‌شده PDF، Excel (xlsx)، CSV و TXT را مستقیم در مرورگر دانلود کنید.'
    }
  },
  calc: {
    title: 'ماشین‌حساب بودجه توان PoE',
    subtitle: 'مدل سوئیچ را انتخاب کنید (یا توان کل را دستی وارد نمایید)، گروه‌های دستگاه PoE را اضافه کنید و هشدار بودجه و پورت را لحظه‌ای ببینید.',
    switchSectionTitle: 'بودجه توان سوئیچ',
    switchSelectLabel: 'مدل سوئیچ',
    customSwitchOption: 'سفارشی / ورود دستی بودجه (W)',
    budgetLabel: 'بودجه کل PoE (W)',
    portsLabel: 'تعداد پورت PoE در دسترس',
    cableToggle: 'لحاظ کردن افت توان بر اساس طول کابل (اختیاری)',
    cableTypeLabel: 'نوع کابل',
    cableLengthLabel: 'متوسط طول کابل (m)',
    cableHint: 'اضافه کردن سربار مقاومت مسی کابل در مسیرهای طولانی (0 تا 100m).',
    devicesTitle: 'دستگاه‌های متصل PoE',
    addDeviceBtn: 'افزودن گروه دستگاه',
    clearAllBtn: 'بازنشانی نمونه',
    deviceNameLabel: 'نام دستگاه',
    deviceNamePlaceholder: 'مثلاً اکسس‌پوینت Wi-Fi 6',
    deviceClassLabel: 'کلاس / استاندارد PoE',
    deviceQtyLabel: 'تعداد',
    deviceCustomWattsLabel: 'وات هر دستگاه',
    removeDeviceLabel: 'حذف ردیف',
    copyLinkBtn: 'کپی لینک اشتراک‌گذاری',
    copiedLink: 'لینک کپی شد!',
    resultTitle: 'خلاصه بودجه توان',
    usedLabel: 'توان مصرفی',
    remainingLabel: 'ظرفیت باقی‌مانده',
    portsUsedLabel: 'پورت‌های استفاده‌شده',
    cableOverheadLabel: 'سربار کابل',
    overBudgetWarning:
      'عبور از بودجه! مجموع مصرف دستگاه‌ها به مقدار {excess} W از ظرفیت PoE سوئیچ بیشتر است.',
    overPortsWarning:
      'عبور از تعداد پورت! {used} دستگاه اضافه کرده‌اید اما سوئیچ فقط {ports} پورت PoE دارد.',
    statusHealthy: 'ظرفیت آزاد مناسب',
    statusCaution: 'متوسط — حاشیه امن را زیر نظر بگیرید',
    statusCritical: 'نزدیک به سقف بودجه',
    statusOverload: 'عبور از بودجه!',
    chartTitle: 'نمودار توزیع توان',
    chartSubtitle: 'مقایسه مصرف هر گروه دستگاه با ظرفیت باقی‌مانده سوئیچ.',
    chartRemaining: 'باقی‌مانده',
    exportTitle: 'خروجی گزارش',
    tableTitle: 'جدول تفکیک مصرف دستگاه‌ها',
    colDevice: 'گروه دستگاه',
    colClass: 'استاندارد / کلاس',
    colQty: 'تعداد',
    colPerDev: 'وات / دستگاه',
    colTotal: 'مجموع (W)',
    reservedVsTypicalLabel: 'رزرو اسمی IEEE در برابر مصرف واقعی',
    typicalLabel: 'مصرف واقعی روزمره',
    reservedLabel: 'حداکثر تضمینی IEEE',
    acDrawLabel: 'توان تخمینی ورودی AC (بازده ~85% PSU)',
    sendToUpsBtn: 'ارسال {watts} W به ماشین‌حساب UPS',
    redundantPsuToggle: 'منبع تغذیه افزونه (Redundant N+1)',
    redundantPsuWarning:
      'در حالت N+1 نباید توان دو PSU را با هم جمع بزنید؛ توان یک منبع تغذیه را وارد کنید تا هنگام خرابی یکی، شبکه قطع نشود.',
    spikeToggle: 'لحاظ حاشیه اوج مصرف (Cold-Boot / Night IR)',
    spikeLabel: 'حاشیه اوج مصرف (%)',
    spikeHint: 'شبیه‌سازی پیک لحظه‌ای هنگام روشن شدن هم‌زمان یا روشن شدن LED مادون‌قرمز دوربین‌ها در شب (0–30%).',
    spikeOverheadLabel: 'حاشیه پیک بوت / IR',
    recommendedTitle: 'پیشنهاد خودکار سوئیچ بعدی',
    recommendedDesc: '{name} دارای {budget} W بودجه و {ports} پورت PoE است.',
    applyRecommendedBtn: 'انتخاب این سوئیچ',
    panelTitle: 'پنل جلویی گرافیکی پورت‌به‌پورت سوئیچ',
    panelSubtitle: '{used} از {total} پورت PoE اختصاص داده شده است.',
    portFree: 'پورت آزاد',
    colTypical: 'واقعی (W)',
    emptyDevices: 'حداقل یک گروه دستگاه PoE اضافه کنید تا بودجه محاسبه شود.'
  },
  contact: {
    title: 'تماس',
    subtitle: 'سوال، گزارش باگ یا پیشنهاد همکاری دارید؟ از طریق هر یک از راه‌های زیر در ارتباط باشید.',
    items: {
      email: { label: 'ایمیل', value: "omidbolandy{'@'}gmail.com", desc: 'ارسال مستقیم ایمیل برای پشتیبانی، بازخورد و گزارش امنیتی.' },
      telegram: { label: 'تلگرام', value: "{'@'}obkWorksBot", desc: 'پیام سریع و پیگیری ابزارها از طریق ربات تلگرام.' },
      linkedin: { label: 'لینکدین', value: 'in/omid-bolandy', desc: 'پروفایل حرفه‌ای و ارتباط کاری.' },
      github: { label: 'گیت‌هاب', value: 'github.com/omidbolandy', desc: 'مخازن کد، ابزارها و پروژه‌های متن‌باز.' },
      website: { label: 'سایت شخصی', value: 'www.obkworks.tr', desc: 'نمونه‌کارها، آزمایشگاه‌های شبکه و سایر ابزارهای obkWorks است.' }
    }
  },
  privacy: {
    title: 'سیاست حریم خصوصی',
    updated: 'آخرین بروزرسانی: 2026-12-28',
    p1Title: 'محاسبه 100% سمت کلاینت',
    p1Body:
      'تمام محاسبات بودجه PoE، رسم نمودار و تولید خروجی‌های PDF، Excel و CSV کاملاً داخل مرورگر شما انجام می‌شود و هیچ داده‌ای به سرور ارسال نمی‌گردد.',
    p2Title: 'استفاده از localStorage',
    p2Body:
      'تنها تنظیمات تم (شب/روز)، زبان انتخاب‌شده (EN/FA)، فلگ دیتای نمونه اولیه و آخرین مقادیر ماشین‌حساب در localStorage ذخیره می‌شود و هر زمان می‌توانید آن را پاک کنید.',
    p4Title: 'امنیت و تماس',
    p4Body:
      "گزارش‌های امنیتی را می‌توانید به omidbolandy{'@'}gmail.com ارسال کنید (همچنین در /.well-known/security.txt ثبت شده است)."
  },
  notFound: {
    title: 'صفحه پیدا نشد',
    subtitle: 'آدرسی که وارد کرده‌اید وجود ندارد یا ممکن است جابه‌جا شده باشد.',
    backHome: 'بازگشت به خانه',
    openCalc: 'ورود به ماشین‌حساب'
  },
  ecosystem: {
    title: 'بیشتر از اکوسیستم obkWorks',
    subtitle: 'ابزارهای رایگان شبکه و عملیاتی یکجا ساخته obk',
    items: {
      portfolio: { name: 'obk Portfolio', desc: 'نمونه‌کارها، مقالات و آزمایشگاه‌های شبکه.' },
      netops: { name: 'NetOps', desc: 'مدیریت متمرکز زیرساخت شبکه.' },
      topology: { name: 'obk Topology', desc: 'ابزار ترسیم توپولوژی و نمودار شبکه.' },
      sla: { name: 'SLA Tracker', desc: 'ردیابی قرارداد و آپتایم SLA.' },
      invoice: { name: 'Invoice', desc: 'ابزار سریع صدور فاکتور سمت کلاینت.' },
      ups: { name: 'UPS Runtime Calculator', desc: 'محاسبه توان پشتیبان و زمان باتری UPS.' },
      vault: { name: 'Password Vault', desc: 'نگهداری امن رمز سوئیچ‌ها در مرورگر.' }
    }
  },
  footer: {
    rights: 'تمامی حقوق محفوظ است.',
    builtWith: 'ساخته‌شده توسط'
  }
}
