
// ============================================================================
// پرده‌سرای جاهد (تاسیس ۱۳۸۹) - Bundle Standalone
// React 18 + Tailwind CSS + Architectural Arch Design System
// ============================================================================
const { useState, useEffect, useMemo, useRef } = React;


// Lucide SVG Icons Library
const createIcon = (svgContent) => (props) => {
  const { className = "w-5 h-5", size = 20, ...rest } = props;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
};

const Sparkles = createIcon('<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>');
const ArrowLeft = createIcon('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>');
const ArrowRight = createIcon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>');
const ArrowUpDown = createIcon('<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>');
const Award = createIcon('<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>');
const Briefcase = createIcon('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>');
const Calculator = createIcon('<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>');
const Calendar = createIcon('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>');
const Check = createIcon('<path d="M20 6 9 17l-5-5"/>');
const CheckCircle = createIcon('<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>');
const CheckCircle2 = createIcon('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>');
const ChevronDown = createIcon('<path d="m6 9 6 6 6-6"/>');
const Clock = createIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>');
const CreditCard = createIcon('<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>');
const DollarSign = createIcon('<line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>');
const Edit3 = createIcon('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>');
const Eye = createIcon('<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>');
const EyeOff = createIcon('<path d="9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>');
const FileText = createIcon('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>');
const Filter = createIcon('<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>');
const Flame = createIcon('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>');
const HeartHandshake = createIcon('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.86.86 2.26.86 3.12 0L15 8"/>');
const HelpCircle = createIcon('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>');
const History = createIcon('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>');
const ImageIcon = createIcon('<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>');
const Layers = createIcon('<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>');
const Lock = createIcon('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>');
const LogOut = createIcon('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>');
const Mail = createIcon('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>');
const MapPin = createIcon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>');
const Menu = createIcon('<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>');
const MessageSquare = createIcon('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>');
const Moon = createIcon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>');
const Package = createIcon('<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>');
const Phone = createIcon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>');
const PhoneCall = createIcon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M14.05 2a9 9 0 0 1 8 7.94"/><path d="M14.05 6A5 5 0 0 1 18 10"/>');
const Plus = createIcon('<path d="M5 12h14"/><path d="M12 5v14"/>');
const Quote = createIcon('<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>');
const RefreshCw = createIcon('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>');
const Ruler = createIcon('<path d="m21.41 5.41-8.83-8.83a2 2 0 0 0-2.83 0L1.41 4.93a2 2 0 0 0 0 2.83l8.83 8.83a2 2 0 0 0 2.83 0l8.34-8.35a2 2 0 0 0 0-2.83Z"/><path d="m6.5 8.5 2 2"/><path d="m10.5 12.5 2 2"/><path d="m14.5 16.5 2 2"/>');
const Scissors = createIcon('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" x2="8.12" y1="4" y2="15.88"/><line x1="14.47" x2="20" y1="14.48" y2="20"/><line x1="8.12" x2="12" y1="8.12" y2="12"/>');
const Search = createIcon('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>');
const Send = createIcon('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>');
const Share2 = createIcon('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>');
const Shield = createIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>');
const ShieldCheck = createIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>');
const ShoppingCart = createIcon('<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>');
const SlidersHorizontal = createIcon('<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>');
const Star = createIcon('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>');
const Sun = createIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>');
const Timer = createIcon('<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>');
const Trash2 = createIcon('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>');
const TrendingDown = createIcon('<polyline points="22 17 13.5 8.5 8.5 13.5 2 7"/><polyline points="16 17 22 17 22 11"/>');
const TrendingUp = createIcon('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>');
const Truck = createIcon('<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18.5" r="2.5"/><circle cx="7" cy="18.5" r="2.5"/>');
const UserCheck = createIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>');
const UserPlus = createIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>');
const Users = createIcon('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>');
const X = createIcon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');
const AlertCircle = createIcon('<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>');


// ==================== initialData.js ====================
const initialEmployees = [
  {
    id: 1,
    name: 'مهندس سامان جاهد',
    role: 'طراح ارشد دکوراسیون و معماری',
    salary: 28000000,
    phone: '09123456789',
    email: 'saman.jahed@gmail.com',
    status: 'فعال',
    hireDate: '۱۳۹۵/۰۲/۱۰'
  },
  {
    id: 2,
    name: 'استاد علی مرادی',
    role: 'سرپرست کارگاه دوخت صنعتی',
    salary: 24500000,
    phone: '09124445566',
    email: 'moradi.tailor@yahoo.com',
    status: 'فعال',
    hireDate: '۱۳۹۲/۰۶/۱۵'
  },
  {
    id: 3,
    name: 'مهدی رضوانی',
    role: 'کارشناس اندازه‌گیری لیزری و سمپل در محل',
    salary: 19000000,
    phone: '09127778899',
    email: 'rezvani.m@gmail.com',
    status: 'فعال',
    hireDate: '۱۳۹۸/۱۱/۲۰'
  },
  {
    id: 4,
    name: 'رضا اکبری',
    role: 'نصاب ارشد پرده‌های برقی و زبرا',
    salary: 20500000,
    phone: '09129990011',
    email: 'akbari.install@gmail.com',
    status: 'فعال',
    hireDate: '۱۳۹۷/۰۴/۰۱'
  }
];

const initialPayments = [
  {
    id: 1,
    trackingCode: 'PAY-948102',
    customerName: 'مهندس علیرضا سهرابی',
    type: 'دریافتی کارتخوان شوروم',
    amount: 28500000,
    date: '۱۴۰۴/۰۸/۲۲',
    status: 'موفق و تسویه‌شده',
    description: 'تسویه کامل فاکتور پرده مخمل کالیفرنیا ویلای لواسان'
  },
  {
    id: 2,
    trackingCode: 'PAY-521940',
    customerName: 'خانم دکتر مریم افشار',
    type: 'چک صیادی بنفش',
    amount: 10725000,
    date: '۱۴۰۴/۰۸/۲۴',
    status: 'در انتظار وصول چک',
    description: 'قسط اول دوخت پرده زبرا ژاکارد برج مروارید'
  },
  {
    id: 3,
    trackingCode: 'PAY-719300',
    customerName: 'هتل بین‌المللی آریا',
    type: 'حواله بانکی پایا',
    amount: 34300000,
    date: '۱۴۰۴/۰۸/۲۵',
    status: 'موفق و تسویه‌شده',
    description: 'پیش‌پرداخت ۳۵ متر پرده بلک‌اوت سوئیت‌های VIP'
  },
  {
    id: 4,
    trackingCode: 'PAY-210984',
    customerName: 'کارخانه نساجی بورسا ترکیه',
    type: 'هزینه خرید پارچه و متریال',
    amount: 45000000,
    date: '۱۴۰۴/۰۸/۲۰',
    status: 'تسویه‌شده',
    description: 'خرید مستقیم ۶ طاقه مخمل شانل و آستر بلک‌اوت'
  }
];

// ==================== curtains.js ====================
const initialCurtains = [
  {
    id: 101,
    title: "پرده زبرا طرح ژاکارد نقره‌ای",
    category: "زبرا",
    type: "زبرا",
    color: "طوسی نقره‌ای",
    colorHex: "#A0AAB2",
    material: "پلی‌استر ترک نانو ضدلک",
    dimensions: "۳ × ۲.۸ متر",
    price: 1650000,
    oldPrice: 1950000,
    discount: "۱۵٪ تخفیف",
    image: "./images/curtains/curtain-101.jpg",
    gallery: [
      "./images/curtains/curtain-101.jpg",
      "./images/curtains/hero-arch.jpg",
      "./images/curtains/gallery-1.jpg"
    ],
    description: "پرده زبرا مدرن دو مکانیزم با پارچه ژاکارد نانو ساخت کشور ترکیه. کنترل ۱۰۰٪ میزان نور ورودی با زنجیر روان آلومینیومی، بدون نیاز به آستری و با شستشوی فوق‌العاده آسان.",
    features: ["ضد لک و دافع گرد و غبار", "مکانیزم گیربکس بی‌صدا", "پارچه ترک با گارانتی ۲ ساله", "قاب آلومینیوم فابریک"],
    rating: 4.9,
    reviewsCount: 38,
    inStock: true,
    specs: {
      "عرض استاندارد": "تا ۳ متر یکپارچه",
      "قابلیت شستشو": "با اسفنج و شامپو فرش",
      "مکانیزم کنترل": "زنجیر آلومینیومی تقویت‌شده",
      "کشور مبدا": "ترکیه (بورسا)",
      "درصد پوشش نور": "تنظیم دلخواه از ۱۰٪ تا ۹۰٪"
    }
  },
  {
    id: 102,
    title: "پرده مخمل کالیفرنیا شانل سوپرسافت رویال",
    category: "پارچه ای",
    type: "پارچه ای",
    color: "زرشکی طلایی",
    colorHex: "#722F37",
    material: "مخمل کالیفرنیا شانل سوپرسافت",
    dimensions: "۴ × ۲.۹ متر",
    price: 2850000,
    oldPrice: 3400000,
    discount: "۱۸٪ ویژه",
    image: "./images/curtains/curtain-102.jpg",
    gallery: [
      "./images/curtains/curtain-102.jpg",
      "./images/curtains/category-over.jpg",
      "./images/curtains/gallery-3.jpg"
    ],
    description: "پارچه مخمل سوپرسافت سنگین کالیفرنیا مناسب سالن‌های پذیرایی مجلل و مستر. دارای ریزش ابریشمی و ایستایی فوق‌العاده شیک با دوخت پلیسه فرانسوی یا پانچ استیل ضد زنگ.",
    features: ["تار و پود فوق‌العاده متراکم", "عایق حرارتی و صوتی زمستانه", "ثبات رنگ ۱۰۰٪ در شستشو", "بدنه بدون چروک و پرزدهی"],
    rating: 5.0,
    reviewsCount: 52,
    inStock: true,
    specs: {
      "عرض پارچه": "۳۰۰ سانتی‌متر",
      "نوع دوخت پیشنهادی": "پانچ استیل / پلیسه ریز فرانسوی",
      "قابلیت شستشو": "ماشین لباسشویی با آب سرد",
      "کشور مبدا": "ایتالیا / وارداتی درجه یک",
      "درصد پوشش نور": "۹۵٪ بلک‌اوت طبیعی"
    }
  },
  {
    id: 103,
    title: "پرده حریر الگانت سیم‌بافت شاین صدفی",
    category: "پارچه ای",
    type: "پارچه ای",
    color: "شیری صدفی",
    colorHex: "#F5F2EB",
    material: "حریر الگانت سیم‌بافت ترک",
    dimensions: "۵ × ۲.۸ متر",
    price: 1200000,
    oldPrice: 1450000,
    discount: "۱۰٪ تخفیف",
    image: "./images/curtains/curtain-103.jpg",
    gallery: [
      "./images/curtains/curtain-103.jpg",
      "./images/curtains/category-under.jpg",
      "./images/curtains/gallery-4.jpg"
    ],
    description: "حریر لطیف با الیاف سیم‌بافت ملایم که جلوه‌ای براق و پرنور به سالن‌های نشیمن و پذیرایی می‌بخشد. عبور ملایم نور خورشید همراه با حفظ کامل حریم خصوصی داخلی.",
    features: ["عبور نور طبیعی یکنواخت", "بافت بدون نیاز به اتوکشی مکرر", "سیم‌بافت براق ظریف", "ریزش مخملی سبک"],
    rating: 4.8,
    reviewsCount: 29,
    inStock: true,
    specs: {
      "عرض پارچه": "۳۰۰ سانتی‌متر ارتفاع آزاد",
      "نوع دوخت": "پلیسه ۳ چین / پانچ لوله کریستال",
      "قابلیت شستشو": "ماشین لباسشویی دور ملایم",
      "کشور مبدا": "ترکیه",
      "درصد پوشش نور": "۳۵٪ (پخش نور نرم)"
    }
  },
  {
    id: 104,
    title: "پرده کرکره‌ای چوب طبیعی راش روغن‌خورده",
    category: "کرکره ای",
    type: "کرکره ای",
    color: "قهوه‌ای گردویی سوخته",
    colorHex: "#5D4037",
    material: "چوب طبیعی راش روغن‌خورده",
    dimensions: "۲ × ۲.۲ متر",
    price: 1950000,
    oldPrice: 2250000,
    discount: "تخفیف فصلی",
    image: "./images/curtains/curtain-104.jpg",
    gallery: [
      "./images/curtains/curtain-104.jpg",
      "./images/curtains/curtain-105.jpg"
    ],
    description: "کرکره‌های لوکس ۵۰ میلی‌متری ساخته‌شده از چوب راش فرآوری‌شده ضد رطوبت. ایجاد هارمونی چشم‌نواز با مبلمان چوبی و محیط‌های کار و مطالعه با استایل مدرن.",
    features: ["چوب صددرصد طبیعی راش", "مقاوم در برابر تابش آفتاب و پیچیدگی", "طناب بالابر ابریشمی بادوام", "نوار کتان بافتنی دکوراتیو"],
    rating: 4.9,
    reviewsCount: 19,
    inStock: true,
    specs: {
      "ضخامت تیغه": "۵۰ میلی‌متر استاندارد",
      "نوع پوشش": "روغن گیاهی محافظ ضد اشعه UV",
      "مکانیزم": "تیلتر و بالابر دو کلاچه",
      "کشور مبدا": "سوئد / مونتاژ اختصاصی",
      "درصد پوشش نور": "از ۰ تا ۱۰۰ درصد سایه‌روشن"
    }
  },
  {
    id: 105,
    title: "پرده زبرا بلژیکی طرح خطی شنی مدرن",
    category: "زبرا",
    type: "زبرا",
    color: "کرم بژ شنی",
    colorHex: "#D7C4B7",
    material: "الیاف بلژیکی ضد گرد و غبار",
    dimensions: "۲.۵ × ۲.۶ متر",
    price: 1480000,
    oldPrice: 1700000,
    discount: "۱۲٪ تخفیف",
    image: "./images/curtains/curtain-105.jpg",
    gallery: [
      "./images/curtains/curtain-105.jpg",
      "./images/curtains/curtain-101.jpg"
    ],
    description: "پرده زبرا با تناژ گرم شنی و خطوط برجسته بافت بلژیک. مکمل بی‌نظیر برای دکوراسیون‌های نئوکلاسیک، بوهو و مینیمال با قاب رنگ هماهنگ.",
    features: ["رنگ خنثی هماهنگ با هر چیدمان", "پوشش نانو ضداستاتیک", "تیغه‌های تراز لیزری", "نصب آسان دیواری و سقفی"],
    rating: 4.7,
    reviewsCount: 31,
    inStock: true,
    specs: {
      "عرض پارچه": "۲۸۰ سانتی‌متر",
      "مکانیزم": "گیربکس روان با زنجیر فلزی",
      "کشور مبدا": "بلژیک",
      "گارانتی": "۲۴ ماه شرکتی"
    }
  },
  {
    id: 106,
    title: "پرده بلک‌اوت ۱۰۰٪ عایق صوتی و حرارتی",
    category: "غیره",
    type: "غیره",
    color: "دودی ذغالی مات",
    colorHex: "#2B2D2F",
    material: "بلک‌اوت ۳ لایه آکوستیک",
    dimensions: "۲ × ۲ متر",
    price: 980000,
    oldPrice: 1150000,
    discount: "ویژه اتاق خواب",
    image: "./images/curtains/curtain-106.jpg",
    gallery: [
      "./images/curtains/curtain-106.jpg",
      "./images/curtains/curtain-102.jpg"
    ],
    description: "پارچه ضخیم تخصصی برای اتاق خواب و سالن‌های سینمای خانگی. مسدودسازی کامل ۱۰۰ درصدی نور روز و کاهش محسوس ورود صدای محیط بیرونی و اتلاف حرارتی پنجره.",
    features: ["تاریکی ۱۰۰٪ مطلق (Blackout)", "لایه فوم آکوستیک داخلی", "جلوگیری از هدررفت گرما و سرما", "شستشوی آسان"],
    rating: 4.9,
    reviewsCount: 44,
    inStock: true,
    specs: {
      "عرض پارچه": "۲۸۰ سانتی‌متر",
      "تعداد لایه‌ها": "۳ لایه کامپوزیت پلیمری",
      "عایق صدا": "کاهش تا ۱۵ دسی‌بل نویز محیط",
      "کشور مبدا": "آلمان"
    }
  },
  {
    id: 107,
    title: "پرده کتان ژاکارد کج‌راه نئوکلاسیک زمردی",
    category: "پارچه ای",
    type: "پارچه ای",
    color: "سبز زمردی مات",
    colorHex: "#1B4433",
    material: "کتان ژاکارد کج‌راه نئوکلاسیک",
    dimensions: "۳ × ۲.۸ متر",
    price: 1750000,
    oldPrice: 2100000,
    discount: "پیشنهاد طراحان",
    image: "./images/curtains/curtain-107.jpg",
    gallery: [
      "./images/curtains/curtain-107.jpg",
      "./images/curtains/hero-arch.jpg",
      "./images/curtains/gallery-2.jpg"
    ],
    description: "رنگ سبز فاخر زمردی با بافت کتان طبیعی ژاکارد. الهام‌گرفته از سبک‌های معماری فاخر با دوختی اصیل که حس آرامش و طبیعت را به فضا تزریق می‌کند.",
    features: ["رنگ اختصاصی برند جاهد", "الیاف صددرصد طبیعی و ضدحساسیت", "بافت ژاکارد ضد چروک", "مناسب ترکیب با حریر شیری"],
    rating: 5.0,
    reviewsCount: 63,
    inStock: true,
    specs: {
      "عرض پارچه": "۳۰۰ سانتی‌متر",
      "گرماژ": "۴۲۰ گرم بر مترمربع",
      "کشور مبدا": "ایتالیا",
      "پوشش نور": "۸۵٪ سایه‌روشن طبیعی"
    }
  },
  {
    id: 108,
    title: "پرده لوردراپه عمودی با خطوط طلاکوب مرمری",
    category: "غیره",
    type: "غیره",
    color: "سفید مرمری طلایی",
    colorHex: "#EDE8DF",
    material: "پی‌وی‌سی منعطف آلمانی لوردراپه",
    dimensions: "۳.۵ × ۲.۵ متر",
    price: 890000,
    oldPrice: 1050000,
    discount: "اقتصادی و بادوام",
    image: "./images/curtains/curtain-108.jpg",
    gallery: [
      "./images/curtains/curtain-108.jpg",
      "./images/curtains/curtain-110.jpg"
    ],
    description: "تیغه‌های عمودی ۹ یا ۱۳ سانتی‌متری با قابلیت جمع‌شدن به طرفین یا مرکز. ایده‌آل برای پنجره‌های قدی ویلاها، دفاتر اداری و شرکت‌ها با تمیزکاری فوری.",
    features: ["مقاوم در برابر رطوبت و چربی", "قابلیت چرخش ۱۸۰ درجه تیغه‌ها", "ریل آلومینیومی دوبل آنودایز", "قیمت اقتصادی و عمر طولانی"],
    rating: 4.6,
    reviewsCount: 17,
    inStock: true,
    specs: {
      "عرض تیغه": "۹۰ و ۱۳۰ میلی‌متر",
      "جنس تیغه": "پی‌وی‌سی فشرده تقویت‌شده",
      "کشور مبدا": "آلمان"
    }
  },
  {
    id: 109,
    title: "پرده دانتل ابریشمی دست‌دوز سلطنتی فرانسوی",
    category: "پارچه ای",
    type: "پارچه ای",
    color: "سفید یخی برفی",
    colorHex: "#FFFFFF",
    material: "دانتل برجسته فرانسوی ابریشمی",
    dimensions: "۴.۵ × ۳ متر",
    price: 3400000,
    oldPrice: 4200000,
    discount: "لوکس‌ترین محصول",
    image: "./images/curtains/curtain-109.jpg",
    gallery: [
      "./images/curtains/curtain-109.jpg",
      "./images/curtains/category-under.jpg",
      "./images/curtains/gallery-4.jpg"
    ],
    description: "شاهکار هنر دوخت با گلدوزی‌های برجسته ابریشم بر روی بستر تور فرانسوی. طراحی شده برای سالن‌های پذیرایی اشرافی و پنجره‌های مجلل با ریزش فوق‌العاده زیبا.",
    features: ["گلدوزی ابریشمی متراکم", "حاشیه دالبری تاج‌دار", "دوخت سفارشی استادکاران", "شکوه و اصالت بی‌رقیب"],
    rating: 5.0,
    reviewsCount: 71,
    inStock: true,
    specs: {
      "ارتفاع مفید": "۳۲۰ سانتی‌متر",
      "نوع الیاف": "ابریشم طبیعی و نخ پلی‌استر کره‌ای",
      "کشور مبدا": "فرانسه"
    }
  },
  {
    id: 110,
    title: "پرده کرکره‌ای آلومینیومی ۱۶ میل متالیک",
    category: "کرکره ای",
    type: "کرکره ای",
    color: "نقره‌ای متالیک مات",
    colorHex: "#B0B7BD",
    material: "آلومینیوم آنودایز ۱۶ میل ایتالیایی",
    dimensions: "۱.۸ × ۲ متر",
    price: 1100000,
    oldPrice: 1300000,
    discount: "۱۰٪ تخفیف",
    image: "./images/curtains/curtain-110.jpg",
    gallery: [
      "./images/curtains/curtain-110.jpg",
      "./images/curtains/curtain-104.jpg"
    ],
    description: "کرکره‌های مینیاتوری ۱۶ میلی‌متری با تیغه‌های انعطاف‌پذیر و فنری که دچار خمیدگی نمی‌شوند. مناسب آشپزخانه‌های مدرن، فضاهای اداری و پنجره‌های دوجداره.",
    features: ["تیغه‌های فنری نشکن", "ضد زنگ و مقاوم در برابر رطوبت بالا", "کنترل دقیق سایه و نور", "وزن بسیار سبک و روان"],
    rating: 4.8,
    reviewsCount: 22,
    inStock: true,
    specs: {
      "ضخامت تیغه": "۱۶ میلی‌متر میکرو",
      "رنگ‌آمیزی": "الکترواستاتیک کوره‌ای ضد خط و خش",
      "کشور مبدا": "ایتالیا"
    }
  },
  {
    id: 111,
    title: "پرده مخمل پتینه طلاکوب سنگین رویال",
    category: "پارچه ای",
    type: "پارچه ای",
    color: "سرمه‌ای رویال",
    colorHex: "#1B2A4A",
    material: "مخمل پتینه طلاکوب سنگین",
    dimensions: "۳.۲ × ۲.۸ متر",
    price: 2450000,
    oldPrice: 2900000,
    discount: "۱۵٪ تخفیف",
    image: "./images/curtains/curtain-111.jpg",
    gallery: [
      "./images/curtains/curtain-111.jpg",
      "./images/curtains/category-over.jpg",
      "./images/curtains/gallery-3.jpg"
    ],
    description: "پارچه مخمل کالیفرنیا همراه با رگه‌های زرین پتینه طلاکوب که در برابر نورپردازی سالن درخششی چشم‌نواز ایجاد می‌کند. انتخابی بی‌نظیر برای دکوراسیون‌های اشرافی.",
    features: ["رگه‌های طلاکوب با ثبات کامل", "ایستایی سنگین و پلیسه‌های عمیق", "بدون نیاز به آستر", "لطافت مخملی بی‌نظیر"],
    rating: 4.9,
    reviewsCount: 48,
    inStock: true,
    specs: {
      "عرض پارچه": "۳۰۰ سانتی‌متر",
      "گرماژ": "۴۸۰ گرم بر مترمربع سنگین",
      "کشور مبدا": "ترکیه"
    }
  },
  {
    id: 112,
    title: "پرده سیلوئت ۳ بعدی دولایه کره‌ای شامپاینی",
    category: "زبرا",
    type: "زبرا",
    color: "شامپاینی کرم",
    colorHex: "#E5D8C3",
    material: "سیلوئت ۳ بعدی دولایه کره‌ای",
    dimensions: "۲.۸ × ۲.۵ متر",
    price: 2150000,
    oldPrice: 2550000,
    discount: "طرح جدید سال",
    image: "./images/curtains/curtain-112.jpg",
    gallery: [
      "./images/curtains/curtain-112.jpg",
      "./images/curtains/curtain-105.jpg",
      "./images/curtains/hero-arch.jpg"
    ],
    description: "تلفیقی نوین از حریر و کرکره افقی که مانند پرده‌های هتل‌های ۵ ستاره نور را به صورت مخملین در محیط پخش می‌کند و حسی رویایی و لوکس پدید می‌آورد.",
    features: ["تکنولوژی بافت ۳ بعدی کره‌ای", "پخش نور ملایم بدون خیرگی", "تیغه‌های شناور میان دو لایه حریر", "موتورخور و ریموت‌دار هوشمند"],
    rating: 5.0,
    reviewsCount: 56,
    inStock: true,
    specs: {
      "عرض تیغه": "۵۰ میلی‌متر شناور",
      "مکانیزم": "گیربکس بی‌صدا / قابلیت هوشمندسازی برقی",
      "کشور مبدا": "کره جنوبی"
    }
  }
];

// Inject server DB curtains if available
if (typeof window !== 'undefined' && window.SERVER_DB_CURTAINS && window.SERVER_DB_CURTAINS.length > 0) {
  initialCurtains.splice(0, initialCurtains.length, ...window.SERVER_DB_CURTAINS);
}

// ==================== ProductCard.jsx ====================



function ProductCard({ curtain, onSelect }) {
  return (
    <article 
      onClick={() => onSelect(curtain)}
      className="group bg-white dark:bg-brand-900/40 rounded-3xl p-4 border border-brand-200/60 dark:border-brand-800/50 hover:border-emerald-600 dark:hover:border-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Signature Arched Window Image Frame */}
        <div className="relative w-full h-64 sm:h-72 rounded-[999px_999px_16px_16px] overflow-hidden bg-brand-950 mb-4">
          <img
            src={curtain.image}
            alt={curtain.title}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badge Tag - Horizontally Centered at Apex of Arch (no clipping by border-radius!) */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-[#113123]/90 backdrop-blur-md text-[#EAF3EE] text-[11px] font-bold px-3.5 py-1 rounded-full shadow-md whitespace-nowrap">
            {curtain.type}
          </div>

          {/* Color Indicator Bubble */}
          <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-brand-950/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm text-[11px] font-semibold text-brand-950 dark:text-white">
            <span 
              className="w-3 h-3 rounded-full border border-black/20" 
              style={{ backgroundColor: curtain.colorHex }}
            />
            <span>{curtain.color}</span>
          </div>

          {/* Hover Overlay Button */}
          <div className="absolute inset-0 bg-brand-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="bg-white text-[#113123] text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <Eye className="w-3.5 h-3.5" />
              <span>مشاهده و محاسبه قیمت</span>
            </span>
          </div>
        </div>

        {/* Product Information */}
        <div className="space-y-2 text-right">
          <div className="flex items-center justify-between text-xs text-[#2F6C52] dark:text-[#C8E3D7] font-medium">
            <span>کد کالا: #{curtain.id}</span>
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-3 h-3 fill-amber-500" />
              <span className="font-bold">{curtain.rating}</span>
            </div>
          </div>

          <h3 className="text-base font-black text-brand-950 dark:text-white line-clamp-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">
            {curtain.title}
          </h3>

          <p className="text-xs text-brand-600/80 dark:text-brand-300/70 line-clamp-1 font-light">
            جنس: {curtain.material}
          </p>
        </div>
      </div>

      {/* Pricing & CTA */}
      <div className="pt-3 mt-3 border-t border-brand-100 dark:border-brand-800/60">
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-xs text-brand-500 dark:text-brand-400">قیمت هر متر مربع:</span>
          <div className="text-left" dir="ltr">
            <span className="text-lg font-black text-brand-900 dark:text-white">
              {curtain.price.toLocaleString('fa-IR')}
            </span>
            <span className="text-[11px] text-brand-500 dark:text-brand-300 mr-1">تومان</span>
          </div>
        </div>

        <button className="w-full bg-[#EAF3EE] dark:bg-white/10 group-hover:bg-[#113123] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#113123] text-[#113123] dark:text-white text-xs font-bold py-2.5 rounded-2xl transition-all flex items-center justify-center gap-1.5">
          <Ruler className="w-3.5 h-3.5" />
          <span>محاسبه متراژ و سفارش</span>
        </button>
      </div>
    </article>
  );
}

// ==================== Hero.jsx ====================



function Hero({ onExploreClick, onRequestConsultation }) {
  return (
    <section className="relative bg-[#113123] text-white pt-8 sm:pt-14 pb-20 sm:pb-28 overflow-hidden">
      {/* Decorative Radial Lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Right Column: Text & Hero Identity */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 bg-white/10 text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-inner">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span>نامی آشنا در صنعت پرده و دکوراسیون داخلی از سال ۱۳۸۹</span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                پرده‌سرای جاهد
              </h1>
              <p className="text-lg sm:text-2xl font-bold text-[#C8E3D7]">
                طراحی، دوخت صنعتی و اجرای لوکس‌ترین پرده‌های مدرن
              </p>
            </div>

            {/* Narrative Description */}
            <p className="text-sm sm:text-base text-brand-100/85 leading-relaxed max-w-xl font-light">
              پرده‌سرای جاهد با بیش از ۱۵ سال تجربه در تأمین مستقیم نفیس‌ترین پارچه‌های پرده‌ای ترک و اروپایی، شکوه، آرامش و هنر اصیل دکوراسیون را به پنجره‌های منازل و پروژه‌های معماری شما هدیه می‌دهد.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 bg-white text-[#113123] hover:bg-[#EAF3EE] font-bold text-sm px-7 py-3.5 rounded-full shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>مشاهده کاتالوگ جامع محصولات</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onRequestConsultation}
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-all hover:scale-[1.02]"
              >
                <Ruler className="w-4 h-4 text-emerald-300" />
                <span>درخواست اندازه‌گیری رایگان در محل</span>
              </button>
            </div>

            {/* Quick Trust Highlights */}
            <div className="pt-6 border-t border-brand-800/60 grid grid-cols-3 gap-3 sm:gap-6 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-brand-200">
                <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>گارانتی ۲ ساله کتبی</span>
              </div>
              <div className="flex items-center gap-2 text-brand-200">
                <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>اندازه‌گیری لیزری رایگان</span>
              </div>
              <div className="flex items-center gap-2 text-brand-200">
                <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>تحویل فوری ۳ تا ۵ روز</span>
              </div>
            </div>

          </div>

          {/* Left Column: Signature Architectural Arch Window Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              
              <div className="absolute -inset-3 bg-gradient-to-b from-white/15 via-emerald-500/10 to-transparent rounded-[170px_170px_30px_30px] blur-sm" />

              <div className="relative w-[300px] sm:w-[360px] h-[430px] sm:h-[500px] rounded-[160px_160px_24px_24px] overflow-hidden border-4 border-white/20 shadow-2xl bg-brand-950">
                <img
                  src="./images/curtains/hero-arch.jpg"
                  alt="پرده مدرن جاهد در قاب قوسی"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/20 pointer-events-none" />

                <div className="absolute bottom-4 right-4 left-4 bg-brand-950/90 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between text-xs">
                  <div>
                    <span className="block font-bold text-white text-sm">پرده سالن نئوکلاسیک</span>
                    <span className="text-[#C8E3D7] text-[11px]">مخمل ترک و حریر شاین صدفی</span>
                  </div>
                  <span className="bg-white text-[#113123] font-bold px-2.5 py-1 rounded-full text-[10px]">
                    سفارشی
                  </span>
                </div>
              </div>

              <div className="absolute -top-3 -right-3 bg-white text-[#113123] font-bold text-xs px-3.5 py-1.5 rounded-full shadow-lg">
                کالکشن ۲۰۲۶ جاهد
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ==================== CategoryBanners.jsx ====================



function CategoryBanners({ onSelectCategory }) {
  return (
    <section id="categories-section" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2F6C52] dark:bg-[#C8E3D7]"></span>
            <span>انتخاب بر اساس ساختار پرده</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
            دسته‌بندی محصولات
          </h2>
        </div>
      </div>

      {/* Two Wide Arched Banners */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* Banner 1: نمونه‌کارهای زیر (حریر، تور، دانتل، شاین) */}
        <div 
          onClick={() => onSelectCategory('under')}
          className="group relative h-56 sm:h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
        >
          {/* Background Real Curtain Photo */}
          <img
            src="./images/curtains/category-under.jpg"
            alt="انواع نمونه‌کارهای زیر"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          
          {/* Dark Emerald Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/50 to-transparent group-hover:from-brand-950/95 transition-all" />

          {/* Content inside Banner */}
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-right text-white">
            <span className="text-xs font-bold text-[#C8E3D7] mb-1 inline-flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              حریر، تور، دانتل فرانسوی و شاین
            </span>
            <h3 className="text-xl sm:text-2xl font-black mb-2">
              انواع نمونه‌کارهای زیر (زیرپرده‌ای)
            </h3>
            <p className="text-xs sm:text-sm text-brand-100/80 mb-4 line-clamp-1">
              طرح‌های لطیف با عبور ملایم نور طبیعی، حفظ حریم خصوصی و ریزش بسیار زیبا
            </p>
            <div>
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white group-hover:bg-white group-hover:text-[#113123] px-4 py-2 rounded-full text-xs font-bold transition-all">
                <span>مشاهده مدل‌ها</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>

        {/* Banner 2: نمونه‌کارهای رو (مخمل، کتان، زبرا، بلک‌اوت) */}
        <div 
          onClick={() => onSelectCategory('over')}
          className="group relative h-56 sm:h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
        >
          {/* Background Real Curtain Photo */}
          <img
            src="./images/curtains/category-over.jpg"
            alt="انواع نمونه‌کارهای رو"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
          
          {/* Dark Emerald Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/50 to-transparent group-hover:from-brand-950/95 transition-all" />

          {/* Content inside Banner */}
          <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-right text-white">
            <span className="text-xs font-bold text-[#C8E3D7] mb-1 inline-flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-emerald-300" />
              مخمل کالیفرنیا، کتان ژاکارد، زبرا و کرکره
            </span>
            <h3 className="text-xl sm:text-2xl font-black mb-2">
              انواع نمونه‌کارهای رو (روپرده‌ای و شید)
            </h3>
            <p className="text-xs sm:text-sm text-brand-100/80 mb-4 line-clamp-1">
              پارچه‌های سنگین و باوقار، ایستایی بی‌نقص با الگوهای پانچ، پلیسه و مکانیزم‌های مدرن
            </p>
            <div>
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white group-hover:bg-white group-hover:text-[#113123] px-4 py-2 rounded-full text-xs font-bold transition-all">
                <span>مشاهده مدل‌ها</span>
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// ==================== SpecialOffers.jsx ====================



function SpecialOffers({ curtains, onSelectProduct }) {
  // Live Countdown Timer
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 36,
    seconds: 40
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const offerCurtains = curtains.slice(0, 3);

  return (
    <section id="special-offers" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8">
      {/* Container with Emerald Gradient - No redundant border on colored background */}
      <div className="bg-[#113123] text-white rounded-[36px] p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden">
        
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Right Column: Title, Timer & CTA */}
          <div className="lg:col-span-4 space-y-6 text-right">
            <div className="inline-flex items-center gap-1.5 bg-red-500/20 text-red-200 px-3.5 py-1 rounded-full text-xs font-bold">
              <Flame className="w-3.5 h-3.5 text-red-400" />
              <span>فروش ویژه فصلی</span>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug">
                پیشنهادات شگفت‌انگیز
              </h2>
              <p className="text-sm text-[#C8E3D7] mt-2 font-light">
                تخفیف‌های استثنایی بر روی لوکس‌ترین پارچه‌های مخمل، زبرا و حریر وارداتی
              </p>
            </div>

            {/* Countdown Boxes - No borders on colored backgrounds */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-2 text-xs text-[#C8E3D7] font-semibold">
                <Timer className="w-4 h-4 text-emerald-300" />
                <span>زمان باقی‌مانده تا اتمام جشنواره:</span>
              </div>
              <div className="flex items-center gap-2 text-center" dir="ltr">
                <div className="bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm">
                  <span className="block text-xl font-black text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-[10px] text-brand-300">ثانیه</span>
                </div>
                <span className="text-white/60 font-bold">:</span>
                <div className="bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm">
                  <span className="block text-xl font-black text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-[10px] text-brand-300">دقیقه</span>
                </div>
                <span className="text-white/60 font-bold">:</span>
                <div className="bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm">
                  <span className="block text-xl font-black text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-[10px] text-brand-300">ساعت</span>
                </div>
                <span className="text-white/60 font-bold">:</span>
                <div className="bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm">
                  <span className="block text-xl font-black text-white">{String(timeLeft.days).padStart(2, '0')}</span>
                  <span className="text-[10px] text-brand-300">روز</span>
                </div>
              </div>
            </div>

            <a
              href="#products-section"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF3EE] text-[#113123] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-md hover:scale-[1.02]"
            >
              <span>مشاهده همه محصولات</span>
              <ArrowLeft className="w-4 h-4" />
            </a>
          </div>

          {/* Left Column: 3 Architectural Arch Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {offerCurtains.map((curtain) => (
              <div
                key={curtain.id}
                onClick={() => onSelectProduct(curtain)}
                className="group bg-white/10 hover:bg-white/15 rounded-3xl p-3.5 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl flex flex-col justify-between"
              >
                {/* Arch-Top Image Frame */}
                <div className="relative w-full h-56 sm:h-64 rounded-[999px_999px_16px_16px] overflow-hidden bg-brand-950 mb-3">
                  <img
                    src={curtain.image}
                    alt={curtain.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Discount Badge - Horizontally Centered so radius doesn't clip it! */}
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-red-600 text-white text-[10px] font-black px-3.5 py-1 rounded-full shadow-md whitespace-nowrap">
                    {curtain.discount || "ویژه"}
                  </div>

                  {/* Gradient shadow at bottom of image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Details */}
                <div className="space-y-1.5 text-right px-1">
                  <span className="text-[11px] text-[#C8E3D7] font-medium">{curtain.type} • {curtain.color}</span>
                  <h3 className="text-sm font-bold text-white line-clamp-1 group-hover:text-emerald-300 transition-colors">
                    {curtain.title}
                  </h3>
                  
                  {/* Prices */}
                  <div className="pt-2 flex items-baseline justify-between border-t border-white/15">
                    <span className="text-[11px] text-brand-300/60 line-through">
                      {curtain.oldPrice.toLocaleString('fa-IR')}
                    </span>
                    <div className="text-left" dir="ltr">
                      <span className="text-base font-black text-white">
                        {curtain.price.toLocaleString('fa-IR')}
                      </span>
                      <span className="text-[10px] text-brand-200 mr-1">تومان / متر</span>
                    </div>
                  </div>
                </div>

                {/* Quick Action Button - No border */}
                <button className="mt-3 w-full bg-white/20 hover:bg-white hover:text-[#113123] text-white text-xs font-bold py-2 rounded-xl transition-all">
                  مشاهده و سفارش
                </button>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

// ==================== FeaturedHomeProducts.jsx ====================




function FeaturedHomeProducts({ curtains, onSelectProduct, onNavigateProducts }) {
  // Select top 3 premier curtains that fit neatly in one responsive row
  const topThree = curtains.slice(0, 3);

  return (
    <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8">
      
      {/* Section Header with "مشاهده همه محصولات و موارد بیشتر" */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-right">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>منتخب لوکس‌ترین مدل‌های سال</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
            پرده‌های برگزیده پرده‌سرای جاهد
          </h2>
          <p className="text-xs sm:text-sm text-brand-600/80 dark:text-[#C8E3D7]/70 font-light">
            محبوب‌ترین مدل‌های مخمل کالیفرنیا، زبرا مدرن و کرکره در پروژه‌های برتر مسکونی
          </p>
        </div>

        {/* Prominent CTA to view all products on dedicated page */}
        <div>
          <button
            onClick={onNavigateProducts}
            className="inline-flex items-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] dark:hover:bg-[#EAF3EE] font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-105 active:scale-95"
          >
            <span>مشاهده همه محصولات (موارد بیشتر)</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 3 Featured Products in one row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {topThree.map(curtain => (
          <ProductCard
            key={curtain.id}
            curtain={curtain}
            onSelect={onSelectProduct}
          />
        ))}
      </div>

      {/* Secondary Bottom Banner to encourage visiting full catalog */}
      <div className="mt-8 bg-[#EAF3EE] dark:bg-brand-900/40 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 text-right shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold shrink-0">
            <Layers className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <span className="block text-sm font-bold text-brand-950 dark:text-white">
              بیش از ۱۰۰ مدل پرده زبرا، مخمل، کتان، کرکره و بلک‌اوت
            </span>
            <span className="text-xs text-brand-600 dark:text-[#C8E3D7]">
              کاتالوگ جامع محصولات را با فیلتر دقیق دسته‌بندی و قیمت مشاهده نمایید.
            </span>
          </div>
        </div>

        <button
          onClick={onNavigateProducts}
          className="bg-white dark:bg-brand-800 text-[#113123] dark:text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all shrink-0"
        >
          ورود به کاتالوگ کامل پرده‌ها
        </button>
      </div>

    </section>
  );
}

// ==================== WhyUs.jsx ====================



function WhyUs() {
  const points = [
    {
      icon: Award,
      title: 'ضمانت کتبی ۲۴ ماهه',
      desc: 'گارانتی تعویض مکانیزم‌ها، ریل‌ها، موتورهای برقی و ثبات رنگ پارچه در برابر شستشو و نور مستقیم آفتاب.'
    },
    {
      icon: Ruler,
      title: 'مشاوره و اندازه‌گیری رایگان',
      desc: 'اعزام کارشناس ارشد همراه با کاتالوگ کامل سمپل‌ها جهت اندازه‌گیری دقیق با متر لیزری دیجیتال در محل شما.'
    },
    {
      icon: Scissors,
      title: 'دوخت صنعتی و برش لیزری',
      desc: 'برش‌های بدون خطا با دستگاه‌های تمام اتوماتیک، پلیسه‌های یکدست و دوخت‌های نامرئی مقاوم.'
    },
    {
      icon: Sparkles,
      title: 'پارچه‌های ۱۰۰٪ وارداتی اصل',
      desc: 'واردات مستقیم از برترین کارخانجات نساجی بورسا ترکیه و میلان ایتالیا، بدون واسطه با بهترین قیمت بازار.'
    }
  ];

  return (
    <section id="why-us-section" className="py-16 sm:py-24 bg-[#EAF3EE] dark:bg-[#0D2118] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Right Column: Architectural Arch Window Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[280px] sm:w-[350px] h-[380px] sm:h-[460px] rounded-[160px_160px_24px_24px] overflow-hidden border-4 border-white/40 dark:border-white/15 shadow-2xl bg-white dark:bg-brand-950">
              <img
                src="./images/curtains/why-us-arch.jpg"
                alt="کیفیت پرده پرده‌سرای جاهد"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 bg-white/95 dark:bg-brand-950/95 backdrop-blur-md p-3.5 rounded-2xl text-center shadow-md">
                <span className="text-xs font-bold text-brand-900 dark:text-[#C8E3D7] block">استاندارد بین‌المللی ISO 9001</span>
                <span className="text-[11px] text-brand-600 dark:text-brand-300">در طراحی و اجرای منسوجات دکوراسیون</span>
              </div>
            </div>
          </div>

          {/* Left Column: Why Us Features */}
          <div className="lg:col-span-7 space-y-6 text-right">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#113123]/10 dark:bg-white/10 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2">
                <span>تعهد ما به زیبایی و اصالت</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-brand-950 dark:text-white leading-tight">
                چرا پرده‌سرای جاهد انتخاب اول طراحان و خانواده‌هاست؟
              </h2>
              <p className="text-xs sm:text-sm text-brand-700 dark:text-brand-300 font-light mt-2 max-w-xl">
                ما باور داریم پرده تنها یک پوشش پنجره نیست؛ بلکه قاب روح‌بخش خانه شماست که نور، حریم خصوصی و زیبایی فضا را شکل می‌دهد.
              </p>
            </div>

            {/* Feature cards - No borders on colored backgrounds */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {points.map((pt, idx) => {
                const Icon = pt.icon;
                return (
                  <div 
                    key={idx}
                    className="bg-white/90 dark:bg-brand-900/60 p-4 sm:p-5 rounded-3xl shadow-sm space-y-2 text-right"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-[#113123] dark:bg-white text-white dark:text-[#113123] flex items-center justify-center font-bold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-brand-950 dark:text-white">{pt.title}</h3>
                    <p className="text-xs text-brand-600 dark:text-brand-300/80 font-light leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

// ==================== ReviewsAndGallery.jsx ====================



function ReviewsAndGallery() {
  const reviews = [
    {
      name: "مهندس علیرضا سهرابی",
      role: "طراح و معمار داخلی",
      rating: 5,
      comment: "برای پروژه‌های ویلایی لواسان همیشه از پرده‌سرای جاهد استفاده می‌کنم. کیفیت پارچه‌های مخمل و دقت میلی‌متری دوخت پلیسه‌ها واقعاً بی‌نظیر و قابل مقایسه با برندهای اروپایی است.",
      project: "پروژه ویلای تریپلکس لواسان"
    },
    {
      name: "خانم دکتر مریم افشار",
      role: "مشتری مسکونی",
      rating: 5,
      comment: "اندازه‌گیری پرده‌ها کاملاً رایگان در منزل ما با متر لیزری انجام شد و سمپل‌ها رو از نزدیک دیدیم. پرده‌های زبرا و حریر سالن پذیرایی ظرف ۴ روز کاری آماده و نصب شد.",
      project: "واحد مسکونی برج مروارید"
    },
    {
      name: "حمید کاظمی",
      role: "مدیر هتل آریا",
      rating: 5,
      comment: "تجهیز ۸۰ پنجره هتل با پرده‌های بلک‌اوت و لوردراپه جاهد انجام گرفت. مسدودسازی کامل نور و عایق‌بندی صوتی عالی اتاق‌ها باعث رضایت صددرصدی مهمانان شده است.",
      project: "هتل بین‌المللی ۴ ستاره"
    }
  ];

  const galleryImages = [
    { src: "./images/curtains/gallery-1.jpg", title: "پرده زبرا و حریر مدرن", location: "سالن نشیمن زعفرانیه" },
    { src: "./images/curtains/gallery-2.jpg", title: "مخمل کتان زمردی نئوکلاسیک", location: "ویلای شهرک غرب" },
    { src: "./images/curtains/gallery-3.jpg", title: "مخمل کالیفرنیا شانل رویال", location: "پنت‌هاوس فرمانیه" },
    { src: "./images/curtains/gallery-4.jpg", title: "حریر الگانت و دانتل دست‌دوز", location: "پروژه پاسداران" }
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
      
      {/* Customer Testimonials Section */}
      <div>
        <div className="text-right mb-8">
          <div className="inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>اعتماد مشتریان سرمایه ماست</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
            رضایت خریداران و طراحان
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-brand-900/40 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all text-right flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-brand-300 dark:text-brand-700" />
                </div>

                <p className="text-xs sm:text-sm text-brand-700 dark:text-[#C8E3D7] leading-relaxed font-light">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-brand-100 dark:border-brand-800/60 flex items-center justify-between">
                <div>
                  <span className="block text-sm font-bold text-brand-950 dark:text-white">{rev.name}</span>
                  <span className="text-[11px] text-brand-500 dark:text-brand-400">{rev.role}</span>
                </div>
                <span className="text-[10px] bg-[#EAF3EE] dark:bg-brand-950 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-medium">
                  {rev.project}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Gallery Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="text-right">
            <div className="inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs font-bold mb-1">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>پروژه‌های اجرا شده</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
              گالری نمونه‌کارهای پرده‌سرا
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {galleryImages.map((g, idx) => (
            <div key={idx} className="group relative h-64 rounded-3xl overflow-hidden shadow-md">
              <img src={g.src} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-right text-white">
                <span className="text-xs font-bold text-white">{g.title}</span>
                <span className="text-[10px] text-[#C8E3D7]">{g.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}

// ==================== FaqSection.jsx ====================



function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "آیا خدمات مشاوره و اندازه‌گیری با متر لیزری واقعاً رایگان است؟",
      a: "بله، در سراسر شهر تهران و استان، کارشناس متخصص ما همراه با کالیته و آلبوم کامل پارچه‌ها در محل شما حاضر شده، اندازه‌گیری دقیق پنجره‌ها را با متر لیزری انجام داده و پیش‌فاکتور شفاف صادر می‌کند؛ بدون آنکه الزامی به ثبت نهایی سفارش باشد."
    },
    {
      q: "مدت زمان آماده‌سازی، دوخت و نصب پرده‌ها چقدر است؟",
      a: "برای پرده‌های زبرا، کرکره‌ای و شیدهای اداری بین ۳ الی ۴ روز کاری، و برای پرده‌های پارچه‌ای و مخمل سلطنتی با آستردوزی بین ۵ الی ۷ روز کاری زمان نیاز است. امکان دوخت فوری ظرف ۴۸ ساعت با هماهنگی کارگاه نیز فراهم می‌باشد."
    },
    {
      q: "شرایط ضمانت‌نامه ۲ ساله کتبی شامل چه مواردی می‌شود؟",
      a: "کلیه محصولات دارای ۲ سال ضمانت کتبی شرکتی هستند که شامل ثبات رنگ پارچه در برابر شستشو، کیفیت و عدم پارگی دوخت، سلامت کلیه گیربکس‌ها و ریل‌های آلومینیومی و موتورهای برقی است و در صورت بروز هرگونه اشکال، تعمیر یا تعویض رایگان انجام می‌پذیرد."
    },
    {
      q: "آیا امکان پرداخت اقساطی برای منازل و هتل‌ها وجود دارد؟",
      a: "بله، برای رفاه حال مشتریان گرامی، تا ۵۰ درصد مبلغ فاکتور به صورت اقساطی طی ۲ تا ۴ فقره چک صیادی بنفش بدون کارمزد قابل پرداخت است."
    }
  ];

  return (
    <section id="faq-section" className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-8 text-right">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>پاسخ به ابهامات متداول</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
          سوالات متداول مشتریان
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="bg-white dark:bg-brand-900/40 rounded-2xl overflow-hidden transition-all shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 text-right flex items-center justify-between font-bold text-sm sm:text-base text-brand-950 dark:text-white hover:text-emerald-700 dark:hover:text-[#C8E3D7] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-brand-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-600 dark:text-[#C8E3D7]' : ''}`} />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-700 dark:text-[#C8E3D7] font-light leading-relaxed border-t border-brand-100 dark:border-brand-800/60">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ==================== Navbar.jsx ====================



function Navbar({ 
  currentView, 
  setCurrentView, 
  darkMode, 
  setDarkMode, 
  isAdmin, 
  onOpenLogin,
  searchQuery,
  setSearchQuery
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNavClick = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-3 sm:top-4 z-50 px-3 sm:px-6 transition-all duration-300 pointer-events-auto">
      <div className="max-w-7xl mx-auto">
        {/* Floating Rounded Sticky Navbar */}
        <nav className="bg-[#113123]/90 backdrop-blur-md text-white rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-2xl flex items-center justify-between gap-3">
          
          {/* Right: Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white shadow-md">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                <path d="M4 8h16" />
                <path d="M4 14h16" />
                <path d="M9 3v18" />
                <path d="M15 3v18" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white">پرده‌سرای جاهد</span>
                <span className="text-[10px] bg-white/15 text-[#C8E3D7] px-2.5 py-0.5 rounded-full font-bold">تاسیس ۱۳۸۹</span>
              </div>
              <p className="text-[11px] text-[#C8E3D7] font-light hidden sm:block">طراحی و دوخت صنعتی لوکس‌ترین پرده‌های ساختمانی</p>
            </div>
          </div>

          {/* Center: Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-5 text-sm font-medium text-white/90">
            <li>
              <button 
                onClick={() => handleNavClick('home')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'home' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                صفحه اصلی
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('products')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'products' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                کاتالوگ محصولات
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('about')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'about' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                درباره ما
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('contact')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'contact' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                تماس با ما
              </button>
            </li>
          </ul>

          {/* Left: Actions (Search, Theme Toggle, Admin) */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search Bar Input (Desktop) */}
            <div className="relative hidden md:block w-40 lg:w-48">
              <input
                type="text"
                placeholder="جستجوی پرده..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentView !== 'products' && currentView !== 'home') {
                    setCurrentView('products');
                  }
                }}
                className="w-full bg-black/20 rounded-full py-1.5 pr-8 pl-3 text-xs text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-all"
              />
              <Search className="w-3.5 h-3.5 text-emerald-300 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "حالت روشن" : "حالت شب"}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all shadow-sm"
            >
              {darkMode ? <Sun className="w-4 h-4 text-emerald-300" /> : <Moon className="w-4 h-4 text-white" />}
            </button>

            {/* Admin Management Button */}
            {isAdmin ? (
              <button
                onClick={() => setCurrentView(currentView === 'admin' ? 'home' : 'admin')}
                className="flex items-center gap-1.5 bg-white text-[#113123] hover:bg-[#EAF3EE] font-bold text-xs px-4 py-2 rounded-full shadow-md transition-all"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{currentView === 'admin' ? 'مشاهده فروشگاه' : 'ورود به پنل مدیریت'}</span>
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs px-4 py-2 rounded-full transition-all"
              >
                <Lock className="w-3.5 h-3.5 text-emerald-300" />
                <span>ورود مدیریت</span>
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-4 bg-[#113123]/95 backdrop-blur-md text-white rounded-2xl shadow-xl space-y-2 text-right">
            <div className="relative mb-3">
              <input
                type="text"
                placeholder="جستجوی مدل پرده..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/20 rounded-full py-2 pr-9 pl-4 text-sm text-white focus:outline-none"
              />
              <Search className="w-4 h-4 text-emerald-300 absolute right-3 top-2.5" />
            </div>
            <ul className="space-y-1.5 text-sm font-medium">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  صفحه اصلی
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('products')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  کاتالوگ محصولات پرده
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  درباره پرده‌سرای جاهد
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  تماس با ما
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

// ==================== Footer.jsx ====================



function Footer({ onOpenLogin, isAdmin, onSwitchToAdmin, onNavigateView }) {
  return (
    <footer className="bg-[#0B1E15] text-white pt-16 pb-8 border-t border-brand-800 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-brand-800/80">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="text-xl font-black text-white">پرده‌سرای جاهد</span>
            </div>
            <p className="text-xs text-[#C8E3D7] leading-relaxed font-light">
              مرجع تخصصی طراحی، دوخت صنعتی و اجرای لوکس‌ترین پرده‌های ساختمانی، اداری و تجاری از سال ۱۳۸۹. تأمین‌کننده مستقیم مرغوب‌ترین منسوجات ترک و اروپایی.
            </p>
            <div className="text-xs text-[#C8E3D7] font-semibold pt-1">
              دارای مجوز رسمی از اتحادیه صنف تزیینات و پرده‌فروشان
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#C8E3D7]">
              <li>
                <button onClick={() => onNavigateView && onNavigateView('home')} className="hover:text-white transition-colors">
                  صفحه اصلی
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateView && onNavigateView('products')} className="hover:text-white transition-colors">
                  کاتالوگ جامع پرده‌ها
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateView && onNavigateView('about')} className="hover:text-white transition-colors">
                  درباره پرده‌سرای جاهد
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateView && onNavigateView('contact')} className="hover:text-white transition-colors">
                  تماس با ما و مشاوره حضوری
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Showroom */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">ارتباط با ما</h4>
            <ul className="space-y-2.5 text-xs text-[#C8E3D7]">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span dir="ltr">021 - 2200 3344</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span dir="ltr">0912 - 111 2233</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>info@jahed-curtains.ir</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>تهران، بلوار نیاوران، نبش خیابان یاسر، پلاک ۱۱۴</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Working Hours & Staff Portal */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">ساعات کاری و مدیریت</h4>
            <p className="text-xs text-[#C8E3D7] flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>شنبه تا پنج‌شنبه: ۹:۰۰ الی ۲۱:۰۰</span>
            </p>
            <p className="text-[11px] text-brand-300/60 font-light">
              جمعه‌ها و ایام تعطیل با هماهنگی قبلی تلفنی
            </p>
            
            <div className="pt-2">
              <span className="text-xs text-brand-300/70 block mb-2">ورود پرسنل و کارشناسان:</span>
              {isAdmin ? (
                <button
                  onClick={onSwitchToAdmin}
                  className="inline-flex items-center gap-2 bg-white text-[#113123] hover:bg-[#EAF3EE] text-xs px-4 py-2 rounded-xl transition-all font-bold shadow-md"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>ورود به پنل مدیریت پرده‌سرا</span>
                </button>
              ) : (
                <button
                  onClick={onOpenLogin}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white hover:text-[#113123] text-white text-xs px-4 py-2 rounded-xl transition-all font-bold"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-300" />
                  <span>ورود مدیریت</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Footer Bottom Copyright */}
        <div className="pt-6 text-center text-xs text-brand-400/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© ۱۴۰۴ تمامی حقوق محفوظ و متعلق به گالری تخصصی پرده‌سرای جاهد است.</p>
          <p className="text-[11px]">طراحی مدرن بر اساس استانداردهای بین‌المللی دکوراسیون و معماری</p>
        </div>

      </div>
    </footer>
  );
}

// ==================== ProductsPage.jsx ====================




function ProductsPage({ 
  curtains, 
  onSelectProduct, 
  onNavigateHome,
  initialCategory = 'all'
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // 'default' | 'price-asc' | 'price-desc' | 'rating'

  const categories = [
    { id: 'all', label: 'همه مدل‌ها' },
    { id: 'زبرا', label: 'پرده زبرا مدرن' },
    { id: 'پارچه ای', label: 'مخمل و کتان سلطنتی' },
    { id: 'کرکره ای', label: 'کرکره چوبی و فلزی' },
    { id: 'غیره', label: 'بلک‌اوت و لوردراپه' }
  ];

  // Filtering and Sorting
  const filteredAndSortedCurtains = useMemo(() => {
    let result = curtains.filter(curtain => {
      // Category match
      let matchesCategory = false;
      if (selectedCategory === 'all') {
        matchesCategory = true;
      } else if (selectedCategory === 'زبرا') {
        matchesCategory = curtain.type.includes('زبرا') || curtain.category.includes('زبرا');
      } else if (selectedCategory === 'پارچه ای') {
        matchesCategory = curtain.type.includes('پارچه') || curtain.type.includes('مخمل') || curtain.type.includes('کتان') || curtain.category.includes('پارچه');
      } else if (selectedCategory === 'کرکره ای') {
        matchesCategory = curtain.type.includes('کرکره') || curtain.category.includes('کرکره');
      } else if (selectedCategory === 'غیره') {
        matchesCategory = curtain.type.includes('بلک') || curtain.type.includes('لوردراپه') || curtain.type.includes('غیره') || (!curtain.type.includes('زبرا') && !curtain.type.includes('پارچه') && !curtain.type.includes('کرکره'));
      }

      // Search match
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = query === '' ||
        curtain.title.toLowerCase().includes(query) ||
        curtain.color.toLowerCase().includes(query) ||
        curtain.material.toLowerCase().includes(query) ||
        String(curtain.id).includes(query);

      return matchesCategory && matchesSearch;
    });

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 5) - (a.rating || 5));
    }

    return result;
  }, [curtains, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right">
      
      {/* Top Breadcrumb Navigation */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-brand-200 dark:border-brand-800">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی</span>
        </button>

        <div className="text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2">
          <span>خانه</span>
          <span>/</span>
          <span className="text-brand-950 dark:text-white font-bold">کاتالوگ جامع پرده‌های جاهد</span>
        </div>
      </div>

      {/* Header Banner */}
      <div className="text-right mb-10 space-y-2">
        <div className="inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
          <span>کاتالوگ انحصاری و بروز ۱۴۰۴</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-brand-950 dark:text-white">
          مجموعه کامل پرده‌های پرده‌سرای جاهد
        </h1>
        <p className="text-xs sm:text-sm text-brand-600/80 dark:text-[#C8E3D7]/70 font-light max-w-3xl">
          انواع پرده‌های زبرا، مخمل‌های رویال کالیفرنیا، کرکره‌های چوبی و بلک‌اوت‌های عایق صدا و نور، با دوخت صنعتی دقیق و اندازه‌گیری رایگان با متر لیزری در محل شما
        </p>
      </div>

      {/* Filter and Search Bar Controls - No borders on colored backgrounds */}
      <div className="bg-[#EAF3EE] dark:bg-brand-900/40 p-4 sm:p-5 rounded-3xl mb-8 space-y-4 shadow-sm">
        
        {/* Row 1: 5 Main Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-brand-800 dark:text-brand-200 hidden md:inline-block ml-2">
            دسته‌بندی مدل:
          </span>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#113123] text-white dark:bg-white dark:text-[#113123] shadow-md scale-105'
                  : 'bg-white/80 dark:bg-brand-800/60 text-[#113123] dark:text-[#C8E3D7] hover:bg-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Row 2: Search Input & Sort Options */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-brand-200/50 dark:border-brand-800/50">
          
          {/* Search box */}
          <div className="sm:col-span-8 relative">
            <input
              type="text"
              placeholder="جستجو در نام مدل، جنس پارچه، رنگ یا کد کالا..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-brand-950 rounded-2xl py-2.5 pr-10 pl-4 text-xs sm:text-sm text-brand-950 dark:text-white placeholder-brand-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
            />
            <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3 pointer-events-none" />
          </div>

          {/* Sort selector */}
          <div className="sm:col-span-4 relative flex items-center">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-white dark:bg-brand-950 rounded-2xl py-2.5 px-3 text-xs sm:text-sm text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm cursor-pointer"
            >
              <option value="default">مرتب‌سازی: پیش‌فرض (محبوب‌ترین)</option>
              <option value="price-asc">قیمت: از کمترین به بیشترین</option>
              <option value="price-desc">قیمت: از بیشترین به کمترین</option>
              <option value="rating">امتیاز خریداران: بالاترین رضایت</option>
            </select>
          </div>

        </div>

      </div>

      {/* Count Info */}
      <div className="flex items-center justify-between text-xs text-brand-600 dark:text-brand-400 mb-6 px-1">
        <span>نمایش <strong>{filteredAndSortedCurtains.length}</strong> مدل پرده در این دسته‌بندی</span>
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="text-emerald-700 dark:text-emerald-300 font-bold hover:underline"
          >
            پاک کردن جستجو
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredAndSortedCurtains.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {filteredAndSortedCurtains.map(curtain => (
            <ProductCard
              key={curtain.id}
              curtain={curtain}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white dark:bg-brand-900/20 rounded-3xl p-8 shadow-sm">
          <Filter className="w-12 h-12 text-brand-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-brand-950 dark:text-white mb-1">پرده‌ای با این مشخصات یافت نشد!</h3>
          <p className="text-xs text-brand-600 dark:text-brand-400 mb-4">
            لطفاً عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را روی همه مدل‌ها بگذارید.
          </p>
          <button 
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="bg-[#113123] text-white text-xs px-6 py-2.5 rounded-full font-bold hover:bg-[#1B4D36] transition-colors"
          >
            نمایش تمامی محصولات
          </button>
        </div>
      )}

    </div>
  );
}

// ==================== ProductDetail.jsx ====================



function ProductDetail({ 
  product, 
  onBack, 
  onOpenOrderModal, 
  relatedProducts, 
  onSelectProduct 
}) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.color);

  // Dimension & Pleat Calculator State
  const [windowWidth, setWindowWidth] = useState(3.0); // 3 meters default
  const [windowHeight, setWindowHeight] = useState(2.8); // 2.8 meters default
  const [pleatRatio, setPleatRatio] = useState(2.5); // 2.5x pleat default (luxury)

  // Fabric calculation
  const totalFabricMeters = (windowWidth * pleatRatio).toFixed(1);
  const rawTotalPrice = Math.round(totalFabricMeters * product.price);
  const discountedTotalPrice = Math.round(rawTotalPrice * 0.95); // 5% bundle discount

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-8">
      
      {/* Top Breadcrumb & Back Navigation */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-brand-200 dark:border-brand-800">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به کاتالوگ محصولات</span>
        </button>

        <div className="text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2">
          <span>خانه</span>
          <span>/</span>
          <span>کاتالوگ پرده</span>
          <span>/</span>
          <span className="text-brand-950 dark:text-[#C8E3D7] font-semibold">{product.title}</span>
        </div>
      </div>

      {/* Main Product Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Image Gallery with Architectural Arch Top */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative w-full h-[400px] sm:h-[500px] rounded-[140px_140px_24px_24px] overflow-hidden bg-brand-950 border-4 border-white/20 dark:border-white/10 shadow-2xl">
            <img
              src={selectedImage}
              alt={product.title}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />
            
            {/* Discount Badge - Horizontally Centered at Apex of Arch (no radius cutout clipping!) */}
            {product.discount && (
              <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 bg-red-600 text-white text-xs font-black px-5 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                {product.discount}
              </div>
            )}

            {/* Arch Silhouette Stamp */}
            <div className="absolute bottom-4 right-4 bg-brand-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-[#C8E3D7]">
              کد محصول: #{product.id}
            </div>
          </div>

          {/* Thumbnail Gallery Strip */}
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === img
                      ? 'border-emerald-500 shadow-md scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`تصویر ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Information, Pricing, & Interactive Calculator */}
        <div className="lg:col-span-6 space-y-6 text-right">
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs bg-[#EAF3EE] dark:bg-[#143527] text-brand-800 dark:text-[#C8E3D7] px-3 py-1 rounded-full font-bold">
                دسته‌بندی: {product.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-amber-500">
                <Star className="w-4 h-4 fill-amber-500" />
                <span className="font-bold text-sm">{product.rating}</span>
                <span className="text-brand-400">({product.reviewsCount} نظر ثبت شده)</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white leading-tight">
              {product.title}
            </h1>
            <p className="text-sm text-brand-600 dark:text-[#C8E3D7] mt-2 font-light leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Price Tag */}
          <div className="bg-[#EAF3EE] dark:bg-brand-900/40 p-4 rounded-2xl flex items-baseline justify-between shadow-sm">
            <div>
              <span className="text-xs text-brand-500 dark:text-brand-400 block">قیمت مبنا (هر متر مربع):</span>
              <span className="text-xs text-red-500 line-through">
                {product.oldPrice.toLocaleString('fa-IR')} تومان
              </span>
            </div>
            <div className="text-left" dir="ltr">
              <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
                {product.price.toLocaleString('fa-IR')}
              </span>
              <span className="text-xs text-brand-600 dark:text-[#C8E3D7] mr-1.5 font-bold">تومان / متر</span>
            </div>
          </div>

          {/* Color Palette Chips */}
          <div>
            <label className="text-xs font-bold text-brand-800 dark:text-brand-200 block mb-2">
              رنگ و طرح انتخابی: <span className="text-emerald-700 dark:text-[#C8E3D7]">{selectedColor}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { name: product.color, hex: product.colorHex },
                { name: 'شیری صدفی', hex: '#F5F2EB' },
                { name: 'طوسی فیلی', hex: '#9E9E9E' },
                { name: 'سبز زمردی', hex: '#1B4433' },
                { name: 'سبز پاستلی', hex: '#A7D7C5' }
              ].map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedColor === c.name
                      ? 'bg-[#113123] text-white dark:bg-white dark:text-[#113123] font-bold scale-105 shadow-sm'
                      : 'bg-[#EAF3EE] dark:bg-brand-900 text-brand-700 dark:text-[#C8E3D7]'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-black/20" style={{ backgroundColor: c.hex }} />
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Fabric & Final Price Calculator - No borders on colored backgrounds */}
          <div className="bg-white dark:bg-brand-900/60 p-5 rounded-3xl shadow-md space-y-4">
            <div className="flex items-center gap-2 text-brand-900 dark:text-[#C8E3D7] text-sm font-black border-b border-brand-100 dark:border-brand-800 pb-2">
              <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>محاسبه‌گر متراژ و برآورد قیمت نهایی پنجره شما</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-brand-700 dark:text-brand-300 block mb-1">
                  عرض پنجره (متر):
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  max="20"
                  value={windowWidth}
                  onChange={(e) => setWindowWidth(parseFloat(e.target.value) || 1)}
                  className="w-full bg-[#EAF3EE] dark:bg-[#0B2017] rounded-xl px-3 py-2 text-sm font-bold text-[#113123] dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-brand-700 dark:text-brand-300 block mb-1">
                  ارتفاع پنجره (متر):
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  max="6"
                  value={windowHeight}
                  onChange={(e) => setWindowHeight(parseFloat(e.target.value) || 1)}
                  className="w-full bg-[#EAF3EE] dark:bg-[#0B2017] rounded-xl px-3 py-2 text-sm font-bold text-[#113123] dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
            </div>

            {/* Pleat Factor Selection - No border on colored background */}
            <div>
              <label className="text-[11px] font-bold text-brand-700 dark:text-brand-300 block mb-1.5">
                تراکم و نسبت چین دوخت:
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {[
                  { ratio: 2.0, label: 'چین معمولی (۲ برابر)' },
                  { ratio: 2.5, label: 'پرچین لوکس (۲.۵ برابر)' },
                  { ratio: 3.0, label: 'سلطنتی (۳ برابر)' }
                ].map((item) => (
                  <button
                    key={item.ratio}
                    onClick={() => setPleatRatio(item.ratio)}
                    className={`py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all ${
                      pleatRatio === item.ratio
                        ? 'bg-[#113123] dark:bg-white text-white dark:text-[#113123] shadow-sm'
                        : 'bg-[#EAF3EE] dark:bg-[#0B2017] text-[#113123] dark:text-[#C8E3D7]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Calculated Output Box */}
            <div className="pt-3 border-t border-brand-200 dark:border-brand-800 flex items-center justify-between text-xs sm:text-sm">
              <span className="text-brand-600 dark:text-brand-300">
                پارچه مورد نیاز: <strong className="text-brand-950 dark:text-white font-black text-sm">{totalFabricMeters} متر</strong>
              </span>
              <div className="text-left" dir="ltr">
                <span className="text-xs text-brand-400 block line-through">
                  {rawTotalPrice.toLocaleString('fa-IR')} ت
                </span>
                <span className="text-lg font-black text-brand-900 dark:text-emerald-300">
                  {discountedTotalPrice.toLocaleString('fa-IR')}
                </span>
                <span className="text-[11px] text-brand-500 dark:text-brand-300 mr-1 font-bold">تومان</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => onOpenOrderModal({
                product,
                color: selectedColor,
                width: windowWidth,
                height: windowHeight,
                pleatRatio,
                totalMeters: totalFabricMeters,
                totalPrice: discountedTotalPrice
              })}
              className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] dark:hover:bg-[#EAF3EE] font-bold py-3.5 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Ruler className="w-4 h-4" />
              <span>ثبت سفارش و اعزام کارشناس</span>
            </button>

            <a
              href="tel:02122003344"
              className="w-full bg-[#EAF3EE] hover:bg-[#C8E3D7] text-[#113123] font-bold py-3.5 px-6 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm"
            >
              <PhoneCall className="w-4 h-4 text-emerald-700" />
              <span>مشاوره تلفنی (۰۲۱-۲۲۰۰۳۳۴۴)</span>
            </a>
          </div>

        </div>

      </div>

      {/* Specifications & Guarantees - No borders on colored backgrounds */}
      <div className="mt-16 bg-white dark:bg-brand-900/30 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h3 className="text-lg font-black text-brand-950 dark:text-white mb-4 pb-3 border-b border-brand-200 dark:border-brand-800 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>مشخصات فنی و استانداردهای کیفی پارچه</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
          {product.specs && Object.entries(product.specs).map(([key, val], idx) => (
            <div key={idx} className="bg-[#EAF3EE] dark:bg-[#0B2017] p-3.5 rounded-2xl flex items-center justify-between">
              <span className="text-brand-700 dark:text-brand-300 font-medium">{key}:</span>
              <span className="text-brand-950 dark:text-white font-bold">{val}</span>
            </div>
          ))}
          <div className="bg-[#EAF3EE] dark:bg-[#0B2017] p-3.5 rounded-2xl flex items-center justify-between">
            <span className="text-brand-700 dark:text-brand-300 font-medium">وضعیت موجودی انبار:</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <Check className="w-4 h-4" />
              موجود و آماده برش فوری
            </span>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <div className="mt-16">
          <h3 className="text-xl font-black text-brand-950 dark:text-white mb-6">
            محصولات مکمل و مشابه این مدل
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.slice(0, 3).map(item => (
              <div
                key={item.id}
                onClick={() => { onSelectProduct(item); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="group bg-white dark:bg-brand-900/40 p-4 rounded-3xl border border-brand-200/60 dark:border-brand-800/60 hover:border-emerald-600 cursor-pointer transition-all shadow-sm"
              >
                <div className="relative w-full h-48 rounded-[999px_999px_16px_16px] overflow-hidden bg-brand-950 mb-3">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h4 className="text-sm font-bold text-brand-950 dark:text-white line-clamp-1">{item.title}</h4>
                <div className="flex justify-between items-baseline mt-2 text-xs">
                  <span className="text-brand-600 dark:text-brand-300">{item.type}</span>
                  <span className="font-black text-brand-900 dark:text-white">{item.price.toLocaleString('fa-IR')} ت</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

// ==================== AboutPage.jsx ====================



function AboutPage({ onNavigateHome, onNavigateProducts, onOpenContact }) {
  const stats = [
    { value: '۱۵+', label: 'سال سابقه درخشان' },
    { value: '۵,۰۰۰+', label: 'پروژه موفق مسکونی و اداری' },
    { value: '۱۰۰٪', label: 'پارچه‌های وارداتی اصل' },
    { value: '۲۴ ماه', label: 'گارانتی کتبی تعویض و خدمات' }
  ];

  const team = [
    {
      name: 'حاج محمد جاهد',
      role: 'موسس و مدیر عامل پرده‌سرای جاهد',
      desc: 'بیش از ۳ دهه تجربه در صنعت نساجی، تامین مستقیم پارچه از ترکیه و ایتالیا و هدایت مجموعه.',
      image: './images/curtains/why-us-arch.jpg'
    },
    {
      name: 'مهندس سامان جاهد',
      role: 'مدیر طراحی و پروژه‌های معماری',
      desc: 'کارشناس ارشد معماری داخلی، متخصص در انطباق مدل‌های پرده مدرن با الگوهای نورپردازی ساختمان.',
      image: './images/curtains/hero-arch.jpg'
    },
    {
      name: 'استاد علی مرادی',
      role: 'سرپرست کارگاه دوخت صنعتی',
      desc: '۲۵ سال تجربه در الگوبرداری، دوخت‌های نامرئی، پلیسه‌های بدون خطا و مکانیزم‌های برقی.',
      image: './images/curtains/category-under.jpg'
    }
  ];

  const values = [
    {
      icon: ShieldCheck,
      title: 'کیفیت بدون مصالحه',
      desc: 'تامین دست‌اول بهترین منسوجات از برترین کارخانجات بورسا ترکیه و میلان بدون واسطه با بالاترین تراکم الیاف.'
    },
    {
      icon: HeartHandshake,
      title: 'مشاوره و اندازه‌گیری رایگان',
      desc: 'اعزام کارشناس مجهز به متر لیزری دیجیتال و آلبوم کامل سمپل‌ها به محل شما در سراسر تهران و استان.'
    },
    {
      icon: Award,
      title: 'گارانتی رسمی ۲۴ ماهه',
      desc: 'ضمانت کتبی ثبات رنگ پارچه در شستشو، سلامت گیربکس و موتورهای برقی و دوام کلیه ریل‌ها.'
    },
    {
      icon: Sparkles,
      title: 'دوخت صنعتی و برش لیزری',
      desc: 'به‌کارگیری تجهیزات تمام‌اتوماتیک جهت تولید چین‌های کامپوزیت با ایستایی باوقار و چشم‌نواز.'
    }
  ];

  return (
    <div className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right">
      
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between pb-6 mb-10 border-b border-brand-200 dark:border-brand-800">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی</span>
        </button>

        <div className="text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2">
          <span>خانه</span>
          <span>/</span>
          <span className="text-brand-950 dark:text-white font-bold">درباره پرده‌سرای جاهد</span>
        </div>
      </div>

      {/* Hero Section of About */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
        
        {/* Left Visual: Signature Arch */}
        <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
          <div className="relative">
            <div className="w-[300px] sm:w-[360px] h-[430px] sm:h-[490px] rounded-[160px_160px_24px_24px] overflow-hidden border-4 border-white/20 dark:border-white/10 shadow-2xl bg-brand-950">
              <img
                src="./images/curtains/hero-arch.jpg"
                alt="درباره پرده‌سرای جاهد"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 inset-x-5 bg-white/95 dark:bg-brand-950/95 backdrop-blur-md p-3.5 rounded-2xl text-center shadow-md">
                <span className="text-xs font-bold text-brand-950 dark:text-[#C8E3D7] block">تاسیس ۱۳۸۹ — ۱۵ سال اعتماد</span>
                <span className="text-[11px] text-brand-600 dark:text-brand-300">طراحی و اجرای لوکس‌ترین پرده‌های ساختمانی</span>
              </div>
            </div>
            <div className="absolute -top-3 -right-3 bg-[#113123] text-white font-bold text-xs px-4 py-2 rounded-full shadow-lg">
              گالری تخصصی جاهد
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold">
            <History className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>داستان تولد و پیشرفت پرده‌سرای جاهد</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-950 dark:text-white leading-tight">
            پیوند هنر اصیل ایرانی با متدهای نوین دوخت و دکوراسیون
          </h1>

          <p className="text-sm sm:text-base text-brand-700 dark:text-brand-200 leading-relaxed font-light">
            <strong>پرده‌سرای جاهد</strong> از سال ۱۳۸۹ با تیمی از متعهدترین استادکاران خیاطی و معماران دکوراسیون داخلی فعالیت خود را آغاز نمود. هدف بنیادین ما از روز نخست، پایان دادن به سردرگمی مشتریان در انتخاب پارچه و ارائه استانداردی تازه در دقت میلی‌متری اندازه‌گیری، دوخت تمیز و نصب بدون نقص بوده است.
          </p>

          <p className="text-sm sm:text-base text-brand-700 dark:text-brand-200 leading-relaxed font-light">
            امروز پس از اجرای موفق بیش از ۵,۰۰۰ پروژه مسکونی لوکس در برج‌ها و ویلاهای شاخص، و همچنین ده‌ها پروژه هتلی و سفارتخانه‌ای، پرده‌سرای جاهد با واردات مستقیم پارچه‌های کالیفرنیا، مخمل شنل، زبراهای ژاکارد ترک و کرکره‌های سوئدی، تجربه‌ای کم‌نظیر از شکوه و آرامش را به ارمغان می‌آورد.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              onClick={onNavigateProducts}
              className="bg-[#113123] hover:bg-[#1B4D36] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg transition-all"
            >
              مشاهده کاتالوگ محصولات جاهد
            </button>
            <button
              onClick={onOpenContact}
              className="bg-[#EAF3EE] hover:bg-[#C8E3D7] text-[#113123] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all"
            >
              تماس و دریافت مشاوره حضوری
            </button>
          </div>
        </div>

      </div>

      {/* Stats Counter Bar - No border on colored background */}
      <div className="bg-[#113123] text-white rounded-3xl p-6 sm:p-10 mb-20 shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s, i) => (
            <div key={i} className="space-y-1">
              <span className="block text-3xl sm:text-4xl font-black text-white" dir="ltr">{s.value}</span>
              <span className="text-xs sm:text-sm text-[#C8E3D7] font-medium">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>تعهدات ما به مشتریان گرامی</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
            ارزش‌های بنیادین در پرده‌سرای جاهد
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="bg-white dark:bg-brand-900/40 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all text-right space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold">
                  <Icon className="w-6 h-6 text-emerald-300" />
                </div>
                <h3 className="text-base font-bold text-brand-950 dark:text-white">{v.title}</h3>
                <p className="text-xs text-brand-600 dark:text-brand-300/80 font-light leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Leadership & Masters Team */}
      <div>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>نیروهای متخصص ما</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
            مدیران و استادکاران پرده‌سرای جاهد
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((m, i) => (
            <div
              key={i}
              className="bg-white dark:bg-brand-900/40 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-full h-56 rounded-[120px_120px_16px_16px] overflow-hidden mb-4 bg-brand-950">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-base font-bold text-brand-950 dark:text-white">{m.name}</h3>
                <span className="text-xs text-emerald-700 dark:text-[#C8E3D7] font-semibold block mb-2">{m.role}</span>
                <p className="text-xs text-brand-600 dark:text-brand-300/80 font-light leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

// ==================== ContactPage.jsx ====================



function ContactPage({ onNavigateHome, onOpenConsultationModal }) {
  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    subject: 'مشاوره و اندازه‌گیری رایگان',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullname || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right">
      
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between pb-6 mb-10 border-b border-brand-200 dark:border-brand-800">
        <button
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی</span>
        </button>

        <div className="text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2">
          <span>خانه</span>
          <span>/</span>
          <span className="text-brand-950 dark:text-white font-bold">تماس با پرده‌سرای جاهد</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3">
          <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>مشاوره تخصصی، پاسخگویی سریع و اندازه‌گیری رایگان در محل</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-950 dark:text-white leading-tight mb-4">
          ارتباط با کارشناسان پرده‌سرای جاهد
        </h1>
        <p className="text-sm sm:text-base text-brand-600 dark:text-brand-300 font-light leading-relaxed">
          مشتاق شنیدن صدای گرم شما هستیم. جهت اعزام رایگان کارشناس اندازه‌گیری همراه با کالیته پارچه‌ها، استعلام قیمت یا هرگونه پرسش با ما تماس بگیرید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
        
        {/* Right Column: Contact Information & Showroom */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[#113123] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <h3 className="text-xl font-black text-white border-b border-white/15 pb-4">
              اطلاعات دفتر مرکزی و شوروم
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">آدرس شوروم مرکزی:</span>
                  <p className="text-[#C8E3D7] leading-relaxed">تهران، بلوار نیاوران، نبش خیابان یاسر، پلاک ۱۱۴، گالری پرده‌سرای جاهد</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">شماره‌های تماس مستقیم:</span>
                  <p className="text-[#C8E3D7] font-mono" dir="ltr">۰۲۱ - ۲۲۰۰ ۳۳۴۴</p>
                  <p className="text-[#C8E3D7] font-mono" dir="ltr">۰۹۱۲ - ۱۱۱ ۲۲۳۳ (پشتیبانی و واتساپ)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">ساعات کاری شوروم:</span>
                  <p className="text-[#C8E3D7]">شنبه تا پنج‌شنبه: ۹:۰۰ الی ۲۱:۰۰ یکسره</p>
                  <p className="text-[11px] text-[#C8E3D7]/70 mt-0.5">جمعه‌ها و ایام تعطیل با هماهنگی تلفنی قبلی</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">پست الکترونیک:</span>
                  <p className="text-[#C8E3D7] font-mono">info@jahed-curtains.ir</p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15">
              <button
                onClick={onOpenConsultationModal}
                className="w-full bg-white hover:bg-[#EAF3EE] text-[#113123] font-bold py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <Ruler className="w-4 h-4" />
                <span>درخواست فوری اندازه‌گیری در محل</span>
              </button>
            </div>
          </div>

          {/* Quick Support Pill Card */}
          <div className="bg-[#EAF3EE] dark:bg-brand-900/50 p-5 rounded-3xl text-right">
            <span className="block font-bold text-brand-950 dark:text-white text-sm mb-1">
              آیا نیاز به مشاوره فوری تلفنی دارید؟
            </span>
            <p className="text-xs text-brand-600 dark:text-brand-300 mb-3 leading-relaxed">
              کارشناسان ما هم‌اکنون آماده پاسخگویی به سوالات شما در خصوص مدل‌ها و تخمین هزینه متراژ هستند.
            </p>
            <a
              href="tel:02122003344"
              className="inline-flex items-center gap-2 bg-[#113123] text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>تماس مستقیم: ۲۲۰۰۳۳۴۴-۰۲۱</span>
            </a>
          </div>

        </div>

        {/* Left Column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-brand-900/40 p-6 sm:p-10 rounded-3xl shadow-md text-right">
            
            <h3 className="text-xl font-black text-brand-950 dark:text-white mb-2">
              ارسال پیام یا درخواست مشاوره
            </h3>
            <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-300 mb-6 font-light">
              فرم زیر را تکمیل نمایید تا کارشناسان ما حداکثر ظرف ۲ ساعت کاری با شما تماس بگیرند.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: دکتر رضایی"
                      value={formData.fullname}
                      onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                      className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                      شماره تماس همراه *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                    موضوع درخواست
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  >
                    <option value="مشاوره و اندازه‌گیری رایگان">مشاوره و اندازه‌گیری رایگان در محل با متر لیزری</option>
                    <option value="استعلام قیمت پروژه‌ای">استعلام قیمت برای پروژه‌های ویلایی یا ساختمانی</option>
                    <option value="همکاری در دکوراسیون">همکاری با معماران و طراحان دکوراسیون داخلی</option>
                    <option value="پیگیری سفارش">پیگیری وضعیت فاکتور و دوخت</option>
                    <option value="سایر موارد">سایر پیشنهادات و سوالات</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                    متن پیام یا توضیحات پنجره‌ها و ابعاد
                  </label>
                  <textarea
                    rows="4"
                    placeholder="هرگونه جزییات از مدل پرده مورد نظر، تعداد پنجره یا محدوده سکونت خود را مرقوم فرمایید..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>ثبت و ارسال پیام به پرده‌سرای جاهد</span>
                </button>

              </form>
            ) : (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-black text-brand-950 dark:text-white">
                  پیام شما با موفقیت دریافت شد!
                </h4>
                <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-300 font-light max-w-sm mx-auto leading-relaxed">
                  با تشکر از شما جناب/سرکار <strong>{formData.fullname}</strong> گرامی. کارشناسان ما به زودی با شماره <strong>{formData.phone}</strong> جهت هماهنگی با شما تماس خواهند گرفت.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ fullname: '', phone: '', subject: 'مشاوره و اندازه‌گیری رایگان', message: '' }); }}
                  className="bg-[#EAF3EE] text-[#113123] text-xs font-bold px-6 py-2 rounded-full"
                >
                  ارسال پیام جدید
                </button>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}

// ==================== OrderModal.jsx ====================



function OrderModal({ orderData, onClose, onSubmitOrder }) {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');

  const product = orderData?.product;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullname || !phone) return;

    const code = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setTrackingCode(code);

    if (onSubmitOrder) {
      onSubmitOrder({
        trackingCode: code,
        fullname,
        phone,
        address,
        notes,
        productTitle: product?.title || 'پرده سفارشی',
        productId: product?.id,
        color: orderData?.color || product?.color,
        totalMeters: orderData?.totalMeters || '3',
        totalPrice: orderData?.totalPrice || product?.price || 0,
        date: new Date().toLocaleDateString('fa-IR')
      });
    }

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-brand-950 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative text-right">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-brand-400 hover:text-brand-900 dark:hover:text-white p-1 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-brand-100 dark:border-brand-800">
              <div className="w-9 h-9 rounded-xl bg-[#113123]/10 text-emerald-600 flex items-center justify-center">
                <Ruler className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-brand-950 dark:text-white">
                  ثبت سفارش و اعزام رایگان کارشناس
                </h3>
                <span className="text-xs text-brand-500 dark:text-brand-400">اندازه‌گیری با متر لیزری و ارائه سمپل پارچه</span>
              </div>
            </div>

            {/* Selected Product Summary Card - No borders on colored backgrounds */}
            {product && (
              <div className="bg-[#EAF3EE] dark:bg-brand-900/40 p-3.5 rounded-2xl flex items-center gap-3 mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 text-xs">
                  <span className="font-bold text-brand-950 dark:text-white block line-clamp-1">{product.title}</span>
                  <span className="text-brand-600 dark:text-brand-300 block mt-0.5">
                    رنگ: {orderData?.color || product.color} • متراژ برآوردی: {orderData?.totalMeters || '۳'} متر
                  </span>
                  <span className="text-brand-900 dark:text-emerald-300 font-black mt-1 block">
                    مبلغ تخمینی: {((orderData?.totalPrice || product.price)).toLocaleString('fa-IR')} تومان
                  </span>
                </div>
              </div>
            )}

            {/* Inquiry Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  نام و نام خانوادگی خریدار *
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندس رضوانی"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  شماره تماس همراه (جهت هماهنگی ساعت حضور کارشناس) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  آدرس و منطقه سکونت
                </label>
                <input
                  type="text"
                  placeholder="مثال: تهران، نیاوران، خیابان یاسر..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  توضیحات تکمیلی (ارتفاع سقف، تعداد پنجره یا مدل دوخت دلخواه)
                </label>
                <textarea
                  rows="2"
                  placeholder="هرگونه یادداشت یا درخواست خاصی دارید اینجا بنویسید..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>تأیید و ارسال درخواست مشاوره</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            
            <h3 className="text-xl font-black text-brand-950 dark:text-white">
              درخواست شما با موفقیت ثبت شد!
            </h3>

            <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-300 font-light max-w-sm mx-auto leading-relaxed">
              با تشکر از شما جناب/سرکار <strong>{fullname}</strong> عزیز. کارشناس ارشد پرده‌سرای جاهد ظرف حداکثر ۲ ساعت کاری جهت هماهنگی ساعت حضور در محل با شما تماس خواهد گرفت.
            </p>

            <div className="bg-[#EAF3EE] dark:bg-brand-900/80 p-3 rounded-2xl inline-block text-xs font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">
              کد پیگیری درخواست: {trackingCode}
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="bg-[#113123] dark:bg-white text-white dark:text-[#113123] text-xs font-bold px-6 py-2.5 rounded-full"
              >
                متوجه شدم و بستن
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// ==================== LoginModal.jsx ====================



function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const validPasswords = ['admin123', 'admin', '123456'];

  const handleLogin = (e) => {
    e.preventDefault();
    if (validPasswords.includes(password.trim())) {
      onLoginSuccess();
      setError('');
      setPassword('');
      onClose();
    } else {
      setError('کلمه عبور مدیریت اشتباه است. (رمز عبور پیش‌فرض: admin123)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm text-right">
      <div className="bg-white dark:bg-brand-950 w-full max-w-sm rounded-3xl p-6 sm:p-8 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-brand-400 hover:text-brand-900 dark:hover:text-white p-1 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#113123] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <Lock className="w-7 h-7 text-emerald-300" />
          </div>
          <h3 className="text-lg font-black text-brand-950 dark:text-white">
            ورود به پنل مدیریت پرده‌سرا
          </h3>
          <p className="text-xs text-brand-500 dark:text-brand-400 mt-1 font-light">
            جهت دسترسی به کاتالوگ انبار و فاکتورها کلمه عبور را وارد کنید.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 p-2.5 rounded-xl text-xs mb-4 text-center font-bold border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-brand-800 dark:text-brand-200 mb-1">
              کلمه عبور مدیر:
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoFocus
                placeholder="رمز عبور مدیر..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl py-2.5 pr-4 pl-10 text-sm text-[#113123] dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-3 text-brand-400 hover:text-brand-700"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs sm:text-sm"
          >
            تأیید و ورود به پنل
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-brand-100 dark:border-brand-800 text-center">
          <span className="text-[11px] text-brand-500 dark:text-brand-400 bg-[#EAF3EE] dark:bg-brand-900/60 px-3 py-1 rounded-full inline-block font-mono">
            رمز پیش‌فرض: <strong>admin123</strong>
          </span>
        </div>

      </div>
    </div>
  );
}

// ==================== AdminPanel.jsx ====================



function AdminPanel({ 
  curtains = [], 
  setCurtains, 
  orders = [], 
  setOrders, 
  customers = [],
  setCustomers,
  employees = [],
  setEmployees,
  payments = [],
  setPayments,
  onBackToStore, 
  onLogout 
}) {
  const [activeTab, setActiveTab] = useState('curtains'); // 'curtains' | 'orders' | 'customers' | 'employees' | 'finance'

  // ===================== CURTAINS STATE & CRUD =====================
  const [curtainSearch, setCurtainSearch] = useState('');
  const [showAddCurtainModal, setShowAddCurtainModal] = useState(false);
  const [editingCurtain, setEditingCurtain] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('زبرا');
  const [newColor, setNewColor] = useState('');
  const [newMaterial, setNewMaterial] = useState('');
  const [newDimensions, setNewDimensions] = useState('۳ × ۲.۸ متر');
  const [newPrice, setNewPrice] = useState('');
  const [newDiscount, setNewDiscount] = useState('۱۵٪ تخفیف');

  const handleAddCurtain = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;

    const newId = curtains.length > 0 ? Math.max(...curtains.map(c => c.id)) + 1 : 101;
    const item = {
      id: newId,
      title: newTitle,
      category: newType,
      type: newType,
      color: newColor || 'طوسی نقره‌ای',
      colorHex: '#9E9E9E',
      material: newMaterial || 'پارچه ترک باکیفیت',
      dimensions: newDimensions || '۳ × ۲.۸ متر',
      price: parseInt(newPrice) || 1200000,
      oldPrice: Math.round((parseInt(newPrice) || 1200000) * 1.15),
      discount: newDiscount,
      image: './images/curtains/hero-arch.jpg',
      gallery: ['./images/curtains/hero-arch.jpg'],
      description: `مدل ${newTitle} اضافه شده به انبار و کاتالوگ فروشگاه.`,
      features: ['تولید جدید ۲۰۲۶', 'ضمانت کتبی ۲ ساله', 'کیفیت عالی'],
      rating: 5.0,
      reviewsCount: 1,
      inStock: true,
      specs: { 'عرض': '۳ متر', 'کشور': 'ترکیه' }
    };

    setCurtains([item, ...curtains]);
    setShowAddCurtainModal(false);
    setNewTitle('');
    setNewColor('');
    setNewMaterial('');
    setNewPrice('');
  };

  const handleUpdateCurtain = (e) => {
    e.preventDefault();
    if (!editingCurtain || !editingCurtain.title) return;
    const priceNum = parseInt(editingCurtain.price) || 1200000;
    const updated = {
      ...editingCurtain,
      price: priceNum,
      oldPrice: Math.round(priceNum * 1.15),
      category: editingCurtain.type || editingCurtain.category
    };
    setCurtains(curtains.map(c => c.id === updated.id ? updated : c));
    setEditingCurtain(null);
  };

  const handleDeleteCurtain = (id) => {
    if (window.confirm(`آیا از حذف پرده کد #${id} از کاتالوگ و انبار اطمینان دارید؟`)) {
      setCurtains(curtains.filter(c => c.id !== id));
    }
  };

  // ===================== ORDERS STATE & CRUD =====================
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [showAddOrderModal, setShowAddOrderModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  const [orderFullname, setOrderFullname] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const [orderProductTitle, setOrderProductTitle] = useState(curtains[0]?.title || 'پرده زبرا طرح ژاکارد');
  const [orderTotalMeters, setOrderTotalMeters] = useState('5');
  const [orderTotalPrice, setOrderTotalPrice] = useState('8500000');
  const [orderStatus, setOrderStatus] = useState('در انتظار تایید');

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!orderFullname || !orderPhone) return;

    const newId = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
    const newOrder = {
      id: newId,
      trackingCode: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      fullname: orderFullname,
      phone: orderPhone,
      address: orderAddress || 'تهران',
      productTitle: orderProductTitle,
      totalMeters: orderTotalMeters || '5',
      totalPrice: parseInt(orderTotalPrice) || 8500000,
      date: new Date().toLocaleDateString('fa-IR'),
      status: orderStatus
    };

    setOrders([newOrder, ...orders]);
    setShowAddOrderModal(false);
    setOrderFullname('');
    setOrderPhone('');
    setOrderAddress('');
    setOrderTotalPrice('');
  };

  const handleUpdateOrder = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    const updated = {
      ...editingOrder,
      totalPrice: parseInt(editingOrder.totalPrice) || 0
    };
    setOrders(orders.map(o => o.id === updated.id ? updated : o));
    setEditingOrder(null);
  };

  const handleDeleteOrder = (id) => {
    if (window.confirm(`آیا از حذف فاکتور سفارش کد #${id} اطمینان دارید؟`)) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  // ===================== CUSTOMERS STATE & CRUD =====================
  const [customerSearch, setCustomerSearch] = useState('');
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custAddress, setCustAddress] = useState('');

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!custName || !custPhone) return;

    const newId = customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1;
    const newCust = {
      id: newId,
      name: custName,
      phone: custPhone,
      email: custEmail || `${custPhone}@customer.com`,
      address: custAddress || 'تهران',
      ordersCount: 1,
      joinDate: new Date().toLocaleDateString('fa-IR')
    };

    setCustomers([newCust, ...customers]);
    setShowAddCustomerModal(false);
    setCustName('');
    setCustPhone('');
    setCustEmail('');
    setCustAddress('');
  };

  const handleUpdateCustomer = (e) => {
    e.preventDefault();
    if (!editingCustomer) return;
    const updated = {
      ...editingCustomer,
      ordersCount: parseInt(editingCustomer.ordersCount) || 0
    };
    setCustomers(customers.map(c => c.id === updated.id ? updated : c));
    setEditingCustomer(null);
  };

  const handleDeleteCustomer = (id) => {
    if (window.confirm(`آیا از حذف پرونده این مشتری اطمینان دارید؟`)) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  // ===================== EMPLOYEES STATE & CRUD (مدیریت کارکنان) =====================
  const [employeeSearch, setEmployeeSearch] = useState('');
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [empName, setEmpName] = useState('');
  const [empRole, setEmpRole] = useState('طراح دکوراسیون');
  const [empSalary, setEmpSalary] = useState('');
  const [empPhone, setEmpPhone] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empStatus, setEmpStatus] = useState('فعال');

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!empName || !empPhone) return;

    const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
    const newEmp = {
      id: newId,
      name: empName,
      role: empRole,
      salary: parseInt(empSalary) || 20000000,
      phone: empPhone,
      email: empEmail || `${empPhone}@jahed.com`,
      status: empStatus,
      hireDate: new Date().toLocaleDateString('fa-IR')
    };

    setEmployees([newEmp, ...employees]);
    setShowAddEmployeeModal(false);
    setEmpName('');
    setEmpSalary('');
    setEmpPhone('');
    setEmpEmail('');
  };

  const handleUpdateEmployee = (e) => {
    e.preventDefault();
    if (!editingEmployee) return;
    const updated = {
      ...editingEmployee,
      salary: parseInt(editingEmployee.salary) || 0
    };
    setEmployees(employees.map(emp => emp.id === updated.id ? updated : emp));
    setEditingEmployee(null);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm(`آیا از حذف پرونده این کارمند اطمینان دارید؟`)) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  // ===================== PAYMENTS & FINANCE STATE & CRUD (مدیریت مالی) =====================
  const [paymentSearch, setPaymentSearch] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('all');
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);

  const [payCustomerName, setPayCustomerName] = useState('');
  const [payType, setPayType] = useState('دریافتی کارتخوان شوروم');
  const [payAmount, setPayAmount] = useState('');
  const [payStatus, setPayStatus] = useState('موفق و تسویه‌شده');
  const [payDescription, setPayDescription] = useState('');

  const handleAddPayment = (e) => {
    e.preventDefault();
    if (!payCustomerName || !payAmount) return;

    const newId = payments.length > 0 ? Math.max(...payments.map(p => p.id)) + 1 : 1;
    const newPay = {
      id: newId,
      trackingCode: 'PAY-' + Math.floor(100000 + Math.random() * 900000),
      customerName: payCustomerName,
      type: payType,
      amount: parseInt(payAmount) || 1000000,
      date: new Date().toLocaleDateString('fa-IR'),
      status: payStatus,
      description: payDescription || 'ثبت تراکنش حسابداری'
    };

    setPayments([newPay, ...payments]);
    setShowAddPaymentModal(false);
    setPayCustomerName('');
    setPayAmount('');
    setPayDescription('');
  };

  const handleUpdatePayment = (e) => {
    e.preventDefault();
    if (!editingPayment) return;
    const updated = {
      ...editingPayment,
      amount: parseInt(editingPayment.amount) || 0
    };
    setPayments(payments.map(p => p.id === updated.id ? updated : p));
    setEditingPayment(null);
  };

  const handleDeletePayment = (id) => {
    if (window.confirm(`آیا از حذف این سند مالی اطمینان دارید؟`)) {
      setPayments(payments.filter(p => p.id !== id));
    }
  };

  // Calculations
  const totalRevenue = orders.reduce((acc, o) => acc + (parseInt(o.totalPrice) || 0), 0);
  const totalSalaries = employees.reduce((acc, e) => acc + (parseInt(e.salary) || 0), 0);
  const totalIncomePayments = payments
    .filter(p => !p.type.includes('هزینه'))
    .reduce((acc, p) => acc + (parseInt(p.amount) || 0), 0);

  return (
    <div className="min-h-screen bg-brand-50/50 dark:bg-brand-950 text-brand-950 dark:text-white p-4 sm:p-8 text-right">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Bar */}
        <div className="bg-white dark:bg-brand-900/60 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold">
              <Briefcase className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-brand-950 dark:text-white">
                پنل مدیریت جامع پرده‌سرای جاهد
              </h1>
              <p className="text-xs text-brand-500 dark:text-brand-400">
                مدیریت انبار، سفارشات، مشتریان، پرسنل کارگاه و حسابداری مالی
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToStore}
              className="inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-white text-xs font-bold px-4 py-2.5 rounded-2xl hover:brightness-105 transition-all"
            >
              <ArrowRight className="w-4 h-4" />
              <span>مشاهده فروشگاه</span>
            </button>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold px-4 py-2.5 rounded-2xl transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>
        </div>

        {/* Analytics Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">انبار پرده‌ها</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{curtains.length}</span>
            <span className="text-[11px] text-emerald-600 block mt-1">مدل فعال کاتالوگ</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">سفارشات ثبت‌شده</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{orders.length}</span>
            <span className="text-[11px] text-amber-500 block mt-1">فاکتور در جریان</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">باشگاه مشتریان</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{customers.length}</span>
            <span className="text-[11px] text-emerald-600 block mt-1">خریدار حقیقی و حقوقی</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">پرسنل و خیاطان</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{employees.length}</span>
            <span className="text-[11px] text-emerald-600 block mt-1">استادکار و کارشناس</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm col-span-2 lg:col-span-1">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">مجموع گردش مالی</span>
            <span className="text-lg sm:text-xl font-black text-[#113123] dark:text-emerald-300" dir="ltr">
              {(totalIncomePayments / 1000000).toFixed(1)} M
            </span>
            <span className="text-[11px] text-brand-500 dark:text-brand-400 block mt-1">تومان دریافتی</span>
          </div>
        </div>

        {/* 5 Tab Controls */}
        <div className="flex items-center gap-2 pb-2 overflow-x-auto">
          {[
            { id: 'curtains', label: 'مدیریت انبار پرده‌ها', icon: Package, count: curtains.length },
            { id: 'orders', label: 'مدیریت سفارشات و فاکتورها', icon: ShoppingCart, count: orders.length },
            { id: 'customers', label: 'دفتر مشتریان', icon: Users, count: customers.length },
            { id: 'employees', label: 'مدیریت کارکنان و پرسنل', icon: UserCheck, count: employees.length },
            { id: 'finance', label: 'مدیریت مالی و تراکنش‌ها', icon: DollarSign, count: payments.length }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#113123] dark:bg-white text-white dark:text-[#113123] shadow-md'
                    : 'bg-[#EAF3EE] dark:bg-brand-900/40 text-brand-700 dark:text-brand-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white dark:bg-black/20 dark:text-[#113123]'
                    : 'bg-white/60 dark:bg-brand-800 text-brand-700 dark:text-white'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ==================== TAB 1: CURTAINS ==================== */}
        {activeTab === 'curtains' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در انبار (نام، رنگ، کد، جنس)..."
                  value={curtainSearch}
                  onChange={(e) => setCurtainSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddCurtainModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن پرده جدید به انبار</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">تصویر</th>
                      <th className="p-4">کد</th>
                      <th className="p-4">مدل و عنوان</th>
                      <th className="p-4">دسته‌بندی</th>
                      <th className="p-4">رنگ</th>
                      <th className="p-4">قیمت هر متر</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {curtains
                      .filter(c => {
                        const q = curtainSearch.toLowerCase();
                        return q === '' || c.title.toLowerCase().includes(q) || c.color.toLowerCase().includes(q) || String(c.id).includes(q);
                      })
                      .map(curtain => (
                        <tr key={curtain.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4">
                            <img src={curtain.image} alt={curtain.title} className="w-12 h-14 rounded-xl object-cover" />
                          </td>
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">#{curtain.id}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">{curtain.title}</td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {curtain.type}
                            </span>
                          </td>
                          <td className="p-4">{curtain.color}</td>
                          <td className="p-4 font-mono font-bold text-brand-950 dark:text-white">
                            {curtain.price.toLocaleString('fa-IR')} ت
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingCurtain(curtain)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCurtain(curtain.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: ORDERS ==================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در فاکتورها (خریدار، کد، تلفن)..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddOrderModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت فاکتور سفارش جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">شناسه پیگیری</th>
                      <th className="p-4">خریدار</th>
                      <th className="p-4">مدل پرده</th>
                      <th className="p-4">متراژ</th>
                      <th className="p-4">مبلغ کل</th>
                      <th className="p-4">وضعیت فاکتور</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {orders
                      .filter(o => {
                        const q = orderSearch.toLowerCase();
                        return q === '' || o.fullname.toLowerCase().includes(q) || o.trackingCode.toLowerCase().includes(q);
                      })
                      .map(order => (
                        <tr key={order.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">{order.trackingCode}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">
                            <div>{order.fullname}</div>
                            <span className="text-[10px] text-brand-400 font-mono">{order.phone}</span>
                          </td>
                          <td className="p-4">{order.productTitle}</td>
                          <td className="p-4 font-mono">{order.totalMeters} متر</td>
                          <td className="p-4 font-mono font-bold text-brand-950 dark:text-white">
                            {order.totalPrice.toLocaleString('fa-IR')} ت
                          </td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingOrder(order)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteOrder(order.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: CUSTOMERS ==================== */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در مشتریان (نام، تلفن، آدرس)..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddCustomerModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>ثبت پرونده مشتری جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">کد مشتری</th>
                      <th className="p-4">نام کامل</th>
                      <th className="p-4">تلفن همراه</th>
                      <th className="p-4">آدرس پروژه</th>
                      <th className="p-4">سفارشات</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {customers
                      .filter(c => {
                        const q = customerSearch.toLowerCase();
                        return q === '' || c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.address.toLowerCase().includes(q);
                      })
                      .map(cust => (
                        <tr key={cust.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">#{cust.id}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">{cust.name}</td>
                          <td className="p-4 font-mono">{cust.phone}</td>
                          <td className="p-4 text-brand-600 dark:text-brand-300 max-w-xs truncate">{cust.address}</td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {cust.ordersCount} سفارش
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingCustomer(cust)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCustomer(cust.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: EMPLOYEES (مدیریت کارکنان) ==================== */}
        {activeTab === 'employees' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در کارکنان (نام، سمت، شماره تلفن)..."
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddEmployeeModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>افزودن کارمند جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">کد پرسنلی</th>
                      <th className="p-4">نام و نام خانوادگی</th>
                      <th className="p-4">سمت شغلی</th>
                      <th className="p-4">حقوق ماهیانه</th>
                      <th className="p-4">شماره تماس</th>
                      <th className="p-4">وضعیت</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {employees
                      .filter(e => {
                        const q = employeeSearch.toLowerCase();
                        return q === '' || e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.phone.includes(q);
                      })
                      .map(emp => (
                        <tr key={emp.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">EMP-#{emp.id}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">
                            <div>{emp.name}</div>
                            <span className="text-[10px] text-brand-400">{emp.email}</span>
                          </td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {emp.role}
                            </span>
                          </td>
                          <td className="p-4 font-mono font-bold text-brand-950 dark:text-white">
                            {emp.salary.toLocaleString('fa-IR')} ت
                          </td>
                          <td className="p-4 font-mono">{emp.phone}</td>
                          <td className="p-4">
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                              <CheckCircle className="w-3.5 h-3.5" />
                              {emp.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingEmployee(emp)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteEmployee(emp.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: FINANCE & PAYMENTS (مدیریت مالی) ==================== */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در تراکنش‌ها (شناسه، طرف حساب، نوع)..."
                  value={paymentSearch}
                  onChange={(e) => setPaymentSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddPaymentModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت سند مالی / پرداخت جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">شناسه سند</th>
                      <th className="p-4">طرف حساب</th>
                      <th className="p-4">نوع تراکنش</th>
                      <th className="p-4">مبلغ</th>
                      <th className="p-4">تاریخ</th>
                      <th className="p-4">وضعیت</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {payments
                      .filter(p => {
                        const q = paymentSearch.toLowerCase();
                        return q === '' || p.customerName.toLowerCase().includes(q) || p.trackingCode.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
                      })
                      .map(pay => {
                        const isExpense = pay.type.includes('هزینه') || pay.type.includes('حقوق');
                        return (
                          <tr key={pay.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                            <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">{pay.trackingCode}</td>
                            <td className="p-4 font-bold text-brand-950 dark:text-white">
                              <div>{pay.customerName}</div>
                              <span className="text-[10px] text-brand-400">{pay.description}</span>
                            </td>
                            <td className="p-4">{pay.type}</td>
                            <td className={`p-4 font-mono font-bold text-sm ${isExpense ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
                              {isExpense ? '-' : '+'}{pay.amount.toLocaleString('fa-IR')} ت
                            </td>
                            <td className="p-4 font-mono text-brand-500 dark:text-brand-400">{pay.date}</td>
                            <td className="p-4">
                              <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                                {pay.status}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => setEditingPayment(pay)}
                                  className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                  title="ویرایش"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeletePayment(pay.id)}
                                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                  title="حذف"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ==================== MODAL: ADD EMPLOYEE ==================== */}
      {showAddEmployeeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddEmployeeModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">افزودن کارمند جدید</h3>
            <form onSubmit={handleAddEmployee} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندس رضوانی"
                  value={empName}
                  onChange={e => setEmpName(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">سمت شغلی</label>
                <select
                  value={empRole}
                  onChange={e => setEmpRole(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                >
                  <option value="طراح دکوراسیون">طراح دکوراسیون و معماری</option>
                  <option value="سرپرست کارگاه دوخت صنعتی">سرپرست کارگاه دوخت صنعتی</option>
                  <option value="کارشناس اندازه‌گیری لیزری">کارشناس اندازه‌گیری لیزری و سمپل</option>
                  <option value="نصاب ارشد پرده">نصاب ارشد پرده‌های برقی و زبرا</option>
                  <option value="مسئول شوروم و فروش">مسئول شوروم و فروش</option>
                  <option value="حسابدار">حسابدار مالی</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">حقوق ماهیانه (تومان) *</label>
                  <input
                    type="number"
                    required
                    placeholder="مثال: ۲۲۰۰۰۰۰۰"
                    value={empSalary}
                    onChange={e => setEmpSalary(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲..."
                    value={empPhone}
                    onChange={e => setEmpPhone(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">پست الکترونیک</label>
                <input
                  type="email"
                  placeholder="name@jahed.com"
                  value={empEmail}
                  onChange={e => setEmpEmail(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت کارمند
                </button>
                <button type="button" onClick={() => setShowAddEmployeeModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD PAYMENT / FINANCE ==================== */}
      {showAddPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddPaymentModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ثبت سند مالی / پرداخت جدید</h3>
            <form onSubmit={handleAddPayment} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">طرف حساب / مشتری یا تامین‌کننده *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: خانم دکتر افشار یا کارخانه بورسا"
                  value={payCustomerName}
                  onChange={e => setPayCustomerName(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">نوع تراکنش</label>
                <select
                  value={payType}
                  onChange={e => setPayType(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                >
                  <option value="دریافتی کارتخوان شوروم">دریافتی کارتخوان شوروم</option>
                  <option value="چک صیادی بنفش">چک صیادی بنفش</option>
                  <option value="حواله بانکی پایا">حواله بانکی پایا</option>
                  <option value="هزینه خرید پارچه و متریال">هزینه خرید پارچه و متریال</option>
                  <option value="پرداخت حقوق پرسنل">پرداخت حقوق پرسنل</option>
                  <option value="هزینه جاری کارگاه">هزینه جاری کارگاه</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مبلغ تراکنش (تومان) *</label>
                  <input
                    type="number"
                    required
                    placeholder="مثال: ۱۵۰۰۰۰۰۰"
                    value={payAmount}
                    onChange={e => setPayAmount(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت پرداخت</label>
                  <select
                    value={payStatus}
                    onChange={e => setPayStatus(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="موفق و تسویه‌شده">موفق و تسویه‌شده</option>
                    <option value="در انتظار وصول چک">در انتظار وصول چک</option>
                    <option value="پیش‌پرداخت">پیش‌پرداخت</option>
                    <option value="معوقه">معوقه</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">توضیحات و بابت</label>
                <textarea
                  rows="2"
                  placeholder="بابت فاکتور شماره فلان یا خرید طاقه پارچه..."
                  value={payDescription}
                  onChange={e => setPayDescription(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت سند مالی
                </button>
                <button type="button" onClick={() => setShowAddPaymentModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD CURTAIN ==================== */}
      {showAddCurtainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddCurtainModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">افزودن پرده جدید به انبار</h3>
            <form onSubmit={handleAddCurtain} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و مدل پرده *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: پرده مخمل کالیفرنیا طرح رویال"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">دسته‌بندی</label>
                  <select
                    value={newType}
                    onChange={e => setNewType(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="زبرا">پرده زبرا</option>
                    <option value="پارچه ای">پارچه‌ای و مخمل</option>
                    <option value="کرکره ای">کرکره چوبی و فلزی</option>
                    <option value="بلک اوت">بلک‌اوت و لوردراپه</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">رنگ</label>
                  <input
                    type="text"
                    placeholder="طوسی، کرم..."
                    value={newColor}
                    onChange={e => setNewColor(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">جنس پارچه</label>
                  <input
                    type="text"
                    placeholder="مخمل ترک، کتان..."
                    value={newMaterial}
                    onChange={e => setNewMaterial(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">قیمت هر متر (تومان) *</label>
                  <input
                    type="number"
                    required
                    placeholder="۱۲۰۰۰۰۰"
                    value={newPrice}
                    onChange={e => setNewPrice(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  افزودن به انبار
                </button>
                <button type="button" onClick={() => setShowAddCurtainModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD ORDER ==================== */}
      {showAddOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddOrderModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ثبت فاکتور سفارش جدید</h3>
            <form onSubmit={handleAddOrder} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام کامل خریدار *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندس رضوانی"
                  value={orderFullname}
                  onChange={e => setOrderFullname(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲..."
                    value={orderPhone}
                    onChange={e => setOrderPhone(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">متراژ پرده (متر)</label>
                  <input
                    type="text"
                    value={orderTotalMeters}
                    onChange={e => setOrderTotalMeters(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مدل پرده</label>
                  <input
                    type="text"
                    value={orderProductTitle}
                    onChange={e => setOrderProductTitle(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">مبلغ کل فاکتور (تومان)</label>
                  <input
                    type="number"
                    value={orderTotalPrice}
                    onChange={e => setOrderTotalPrice(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس پروژه</label>
                <input
                  type="text"
                  placeholder="تهران، نیاوران..."
                  value={orderAddress}
                  onChange={e => setOrderAddress(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت فاکتور
                </button>
                <button type="button" onClick={() => setShowAddOrderModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD CUSTOMER ==================== */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddCustomerModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ثبت پرونده مشتری جدید</h3>
            <form onSubmit={handleAddCustomer} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی خریدار *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: خانم مهندس صدر"
                  value={custName}
                  onChange={e => setCustName(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲..."
                    value={custPhone}
                    onChange={e => setCustPhone(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">پست الکترونیک</label>
                  <input
                    type="email"
                    placeholder="email@gmail.com"
                    value={custEmail}
                    onChange={e => setCustEmail(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس سکونت / پروژه</label>
                <textarea
                  rows="2"
                  placeholder="تهران، لواسان، بلوار باستی..."
                  value={custAddress}
                  onChange={e => setCustAddress(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت پرونده مشتری
                </button>
                <button type="button" onClick={() => setShowAddCustomerModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT CURTAIN ==================== */}
      {editingCurtain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingCurtain(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش مشخصات پرده (#{editingCurtain.id})</h3>
            <form onSubmit={handleUpdateCurtain} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و مدل پرده *</label>
                <input
                  type="text"
                  required
                  value={editingCurtain.title || ''}
                  onChange={e => setEditingCurtain({ ...editingCurtain, title: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">دسته‌بندی</label>
                  <select
                    value={editingCurtain.type || 'زبرا'}
                    onChange={e => setEditingCurtain({ ...editingCurtain, type: e.target.value, category: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="زبرا">پرده زبرا</option>
                    <option value="پارچه ای">پارچه‌ای و مخمل</option>
                    <option value="کرکره ای">کرکره چوبی و فلزی</option>
                    <option value="بلک اوت">بلک‌اوت و لوردراپه</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">رنگ</label>
                  <input
                    type="text"
                    value={editingCurtain.color || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, color: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">جنس پارچه</label>
                  <input
                    type="text"
                    value={editingCurtain.material || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, material: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">قیمت هر متر (تومان) *</label>
                  <input
                    type="number"
                    required
                    value={editingCurtain.price || 0}
                    onChange={e => setEditingCurtain({ ...editingCurtain, price: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">ابعاد استاندارد</label>
                  <input
                    type="text"
                    value={editingCurtain.dimensions || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, dimensions: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">برچسب تخفیف</label>
                  <input
                    type="text"
                    value={editingCurtain.discount || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, discount: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات پرده
                </button>
                <button type="button" onClick={() => setEditingCurtain(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT ORDER ==================== */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingOrder(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش فاکتور سفارش ({editingOrder.trackingCode})</h3>
            <form onSubmit={handleUpdateOrder} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام کامل خریدار *</label>
                <input
                  type="text"
                  required
                  value={editingOrder.fullname || ''}
                  onChange={e => setEditingOrder({ ...editingOrder, fullname: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    value={editingOrder.phone || ''}
                    onChange={e => setEditingOrder({ ...editingOrder, phone: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">متراژ (متر)</label>
                  <input
                    type="text"
                    value={editingOrder.totalMeters || ''}
                    onChange={e => setEditingOrder({ ...editingOrder, totalMeters: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">مدل پرده</label>
                <input
                  type="text"
                  value={editingOrder.productTitle || ''}
                  onChange={e => setEditingOrder({ ...editingOrder, productTitle: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مبلغ کل (تومان)</label>
                  <input
                    type="number"
                    value={editingOrder.totalPrice || 0}
                    onChange={e => setEditingOrder({ ...editingOrder, totalPrice: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت سفارش</label>
                  <select
                    value={editingOrder.status || 'در انتظار تایید'}
                    onChange={e => setEditingOrder({ ...editingOrder, status: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="در انتظار تایید">در انتظار تایید</option>
                    <option value="هماهنگ شده (اعزام کارشناس)">هماهنگ شده (اعزام کارشناس)</option>
                    <option value="در حال دوخت">در حال دوخت</option>
                    <option value="آماده نصب">آماده نصب</option>
                    <option value="تکمیل شده">تکمیل شده</option>
                    <option value="لغو شده">لغو شده</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس پروژه</label>
                <input
                  type="text"
                  value={editingOrder.address || ''}
                  onChange={e => setEditingOrder({ ...editingOrder, address: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات سفارش
                </button>
                <button type="button" onClick={() => setEditingOrder(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT CUSTOMER ==================== */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingCustomer(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش پرونده مشتری (#{editingCustomer.id})</h3>
            <form onSubmit={handleUpdateCustomer} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی خریدار *</label>
                <input
                  type="text"
                  required
                  value={editingCustomer.name || ''}
                  onChange={e => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    value={editingCustomer.phone || ''}
                    onChange={e => setEditingCustomer({ ...editingCustomer, phone: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">تعداد سفارشات</label>
                  <input
                    type="number"
                    value={editingCustomer.ordersCount || 0}
                    onChange={e => setEditingCustomer({ ...editingCustomer, ordersCount: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">پست الکترونیک</label>
                <input
                  type="email"
                  value={editingCustomer.email || ''}
                  onChange={e => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس سکونت / پروژه</label>
                <textarea
                  rows="2"
                  value={editingCustomer.address || ''}
                  onChange={e => setEditingCustomer({ ...editingCustomer, address: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات مشتری
                </button>
                <button type="button" onClick={() => setEditingCustomer(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT EMPLOYEE ==================== */}
      {editingEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingEmployee(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش اطلاعات کارمند (EMP-#{editingEmployee.id})</h3>
            <form onSubmit={handleUpdateEmployee} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی *</label>
                <input
                  type="text"
                  required
                  value={editingEmployee.name || ''}
                  onChange={e => setEditingEmployee({ ...editingEmployee, name: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">سمت شغلی</label>
                  <select
                    value={editingEmployee.role || 'طراح دکوراسیون'}
                    onChange={e => setEditingEmployee({ ...editingEmployee, role: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="طراح دکوراسیون و معماری">طراح دکوراسیون و معماری</option>
                    <option value="طراح دکوراسیون">طراح دکوراسیون</option>
                    <option value="سرپرست کارگاه دوخت صنعتی">سرپرست کارگاه دوخت صنعتی</option>
                    <option value="کارشناس اندازه‌گیری لیزری">کارشناس اندازه‌گیری لیزری</option>
                    <option value="نصاب ارشد پرده">نصاب ارشد پرده</option>
                    <option value="مسئول شوروم و فروش">مسئول شوروم و فروش</option>
                    <option value="حسابدار">حسابدار مالی</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت همکاری</label>
                  <select
                    value={editingEmployee.status || 'فعال'}
                    onChange={e => setEditingEmployee({ ...editingEmployee, status: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="فعال">فعال</option>
                    <option value="مرخصی">مرخصی</option>
                    <option value="غیرفعال">غیرفعال</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">حقوق ماهیانه (تومان) *</label>
                  <input
                    type="number"
                    required
                    value={editingEmployee.salary || 0}
                    onChange={e => setEditingEmployee({ ...editingEmployee, salary: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    value={editingEmployee.phone || ''}
                    onChange={e => setEditingEmployee({ ...editingEmployee, phone: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">پست الکترونیک</label>
                <input
                  type="email"
                  value={editingEmployee.email || ''}
                  onChange={e => setEditingEmployee({ ...editingEmployee, email: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات پرسنل
                </button>
                <button type="button" onClick={() => setEditingEmployee(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT PAYMENT / FINANCE ==================== */}
      {editingPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingPayment(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش سند مالی ({editingPayment.trackingCode})</h3>
            <form onSubmit={handleUpdatePayment} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">طرف حساب / مشتری یا تامین‌کننده *</label>
                <input
                  type="text"
                  required
                  value={editingPayment.customerName || ''}
                  onChange={e => setEditingPayment({ ...editingPayment, customerName: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">نوع تراکنش</label>
                <select
                  value={editingPayment.type || 'دریافتی کارتخوان شوروم'}
                  onChange={e => setEditingPayment({ ...editingPayment, type: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                >
                  <option value="دریافتی کارتخوان شوروم">دریافتی کارتخوان شوروم</option>
                  <option value="چک صیادی بنفش">چک صیادی بنفش</option>
                  <option value="حواله بانکی پایا">حواله بانکی پایا</option>
                  <option value="هزینه خرید پارچه و متریال">هزینه خرید پارچه و متریال</option>
                  <option value="پرداخت حقوق پرسنل">پرداخت حقوق پرسنل</option>
                  <option value="هزینه جاری کارگاه">هزینه جاری کارگاه</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مبلغ تراکنش (تومان) *</label>
                  <input
                    type="number"
                    required
                    value={editingPayment.amount || 0}
                    onChange={e => setEditingPayment({ ...editingPayment, amount: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت پرداخت</label>
                  <select
                    value={editingPayment.status || 'موفق و تسویه‌شده'}
                    onChange={e => setEditingPayment({ ...editingPayment, status: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="موفق و تسویه‌شده">موفق و تسویه‌شده</option>
                    <option value="در انتظار وصول چک">در انتظار وصول چک</option>
                    <option value="پیش‌پرداخت">پیش‌پرداخت</option>
                    <option value="معوقه">معوقه</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">توضیحات و بابت</label>
                <textarea
                  rows="2"
                  value={editingPayment.description || ''}
                  onChange={e => setEditingPayment({ ...editingPayment, description: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات سند
                </button>
                <button type="button" onClick={() => setEditingPayment(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// ==================== App.jsx ====================




















const defaultOrders = [
  {
    id: 1,
    trackingCode: 'ORD-849201',
    fullname: 'مهندس علیرضا سهرابی',
    phone: '09121112233',
    address: 'لواسان، بلوار باستی',
    productTitle: 'پرده مخمل کالیفرنیا شانل سوپرسافت رویال',
    totalMeters: '10',
    totalPrice: 28500000,
    date: '۱۴۰۴/۰۸/۲۲',
    status: 'در حال دوخت'
  },
  {
    id: 2,
    trackingCode: 'ORD-521948',
    fullname: 'خانم دکتر مریم افشار',
    phone: '09123334455',
    address: 'نیاوران، خیابان یاسر، برج مروارید',
    productTitle: 'پرده زبرا طرح ژاکارد نقره‌ای',
    totalMeters: '6.5',
    totalPrice: 10725000,
    date: '۱۴۰۴/۰۸/۲۴',
    status: 'هماهنگ شده (اعزام کارشناس)'
  },
  {
    id: 3,
    trackingCode: 'ORD-719302',
    fullname: 'حمید کاظمی',
    phone: '09128889900',
    address: 'هتل بین‌المللی آریا، فرشته',
    productTitle: 'پرده بلک‌اوت ۱۰۰٪ عایق صوتی و حرارتی',
    totalMeters: '35',
    totalPrice: 34300000,
    date: '۱۴۰۴/۰۸/۲۵',
    status: 'تکمیل شده'
  }
];

const defaultCustomers = [
  {
    id: 1,
    name: "مهندس علیرضا سهرابی",
    phone: "09121112233",
    email: "sohrabi@gmail.com",
    address: "تهران، لواسان، بلوار باستی، کوچه یاس",
    ordersCount: 4,
    joinDate: "۱۴۰۳/۰۴/۱۵"
  },
  {
    id: 2,
    name: "خانم دکتر مریم افشار",
    phone: "09123334455",
    email: "afshar@yahoo.com",
    address: "تهران، نیاوران، خیابان یاسر، برج مروارید",
    ordersCount: 2,
    joinDate: "۱۴۰۳/۰۶/۲۰"
  },
  {
    id: 3,
    name: "حمید کاظمی (هتل آریا)",
    phone: "09128889900",
    email: "kazemi@aryahotel.ir",
    address: "تهران، خیابان فرشته، هتل آریا",
    ordersCount: 1,
    joinDate: "۱۴۰۳/۰۸/۱۰"
  }
];

const loadStoredArray = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {}
  return fallback;
};

function App() {
  // Navigation View: 'home' | 'products' | 'about' | 'contact' | 'product' | 'admin'
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCatalogCategory, setActiveCatalogCategory] = useState('all');

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('jahed_curtains_dark');
      return saved ? JSON.parse(saved) : false;
    } catch (e) {
      return false;
    }
  });

  // Admin Authentication
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('jahed_admin_auth') === 'true';
  });

  // Modals
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [orderModalData, setOrderModalData] = useState(null);

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  // Persistent States (saved automatically to localStorage so edits/deletes survive refresh)
  const [curtains, setCurtains] = useState(() => loadStoredArray('jahed_curtains_v1', initialCurtains));
  const [orders, setOrders] = useState(() => loadStoredArray('jahed_orders_v1', defaultOrders));
  const [customers, setCustomers] = useState(() => loadStoredArray('jahed_customers_v1', defaultCustomers));
  const [employees, setEmployees] = useState(() => loadStoredArray('jahed_employees_v1', initialEmployees));
  const [payments, setPayments] = useState(() => loadStoredArray('jahed_payments_v1', initialPayments));

  React.useEffect(() => {
    try { localStorage.setItem('jahed_curtains_v1', JSON.stringify(curtains)); } catch (e) {}
  }, [curtains]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_orders_v1', JSON.stringify(orders)); } catch (e) {}
  }, [orders]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_customers_v1', JSON.stringify(customers)); } catch (e) {}
  }, [customers]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_employees_v1', JSON.stringify(employees)); } catch (e) {}
  }, [employees]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_payments_v1', JSON.stringify(payments)); } catch (e) {}
  }, [payments]);

  // Apply dark mode class to html document
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('jahed_curtains_dark', JSON.stringify(darkMode));
  }, [darkMode]);

  // Handle Login Success
  const handleLoginSuccess = () => {
    setIsAdmin(true);
    sessionStorage.setItem('jahed_admin_auth', 'true');
    setCurrentView('admin');
  };

  // Handle Logout
  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('jahed_admin_auth');
    setCurrentView('home');
  };

  // Select Product to view details
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Category select from banners
  const handleSelectBannerCategory = (type) => {
    if (type === 'under') {
      setActiveCatalogCategory('پارچه ای');
    } else {
      setActiveCatalogCategory('زبرا');
    }
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAF9] dark:bg-[#0B2017] text-[#18231C] dark:text-slate-100 transition-colors duration-300">
      
      {/* Fixed Luxury Glass Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onOpenLogin={() => setLoginModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main View Router */}
      <main className="flex-1">
        
        {/* VIEW 1: HOME PAGE (صفحه اصلی با ۳ محصول و دکمه موارد بیشتر) */}
        {currentView === 'home' && (
          <>
            <Hero
              onExploreClick={() => {
                setCurrentView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onRequestConsultation={() => {
                setOrderModalData({ product: curtains[0], color: 'سبز زمردی' });
              }}
            />

            <CategoryBanners onSelectCategory={handleSelectBannerCategory} />

            <SpecialOffers
              curtains={curtains}
              onSelectProduct={handleSelectProduct}
            />

            {/* Featured 3 Products Row with "مشاهده همه محصولات / موارد بیشتر" */}
            <FeaturedHomeProducts
              curtains={curtains}
              onSelectProduct={handleSelectProduct}
              onNavigateProducts={() => {
                setCurrentView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <WhyUs />

            <ReviewsAndGallery />

            <FaqSection />
          </>
        )}

        {/* VIEW 2: DEDICATED PRODUCTS CATALOG PAGE (صفحه کاتالوگ جامع محصولات) */}
        {currentView === 'products' && (
          <ProductsPage
            curtains={curtains}
            onSelectProduct={handleSelectProduct}
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            initialCategory={activeCatalogCategory}
          />
        )}

        {/* VIEW 3: ABOUT US PAGE (صفحه درباره ما) */}
        {currentView === 'about' && (
          <AboutPage
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateProducts={() => {
              setCurrentView('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenContact={() => {
              setCurrentView('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 4: CONTACT US PAGE (صفحه تماس با ما) */}
        {currentView === 'contact' && (
          <ContactPage
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenConsultationModal={() => {
              setOrderModalData({ product: curtains[0], color: 'سبز زمردی' });
            }}
          />
        )}

        {/* VIEW 5: SINGLE PRODUCT PAGE (صفحه تک محصول) */}
        {currentView === 'product' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={() => {
              setCurrentView('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenOrderModal={(data) => setOrderModalData(data)}
            relatedProducts={curtains.filter(c => c.id !== selectedProduct.id && c.category === selectedProduct.category)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {/* VIEW 6: ADMIN MANAGEMENT PANEL (پنل مدیریت پرده‌سرای جاهد) */}
        {currentView === 'admin' && isAdmin && (
          <AdminPanel
            curtains={curtains}
            setCurtains={setCurtains}
            orders={orders}
            setOrders={setOrders}
            customers={customers}
            setCustomers={setCustomers}
            employees={employees}
            setEmployees={setEmployees}
            payments={payments}
            setPayments={setPayments}
            onBackToStore={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onLogout={handleLogout}
          />
        )}

      </main>

      {/* Luxury Footer (visible on public views) */}
      {currentView !== 'admin' && (
        <Footer
          onOpenLogin={() => setLoginModalOpen(true)}
          isAdmin={isAdmin}
          onSwitchToAdmin={() => setCurrentView('admin')}
          onNavigateView={(view) => {
            setCurrentView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Order & Consultation Modal */}
      {orderModalData && (
        <OrderModal
          orderData={orderModalData}
          onClose={() => setOrderModalData(null)}
          onSubmitOrder={(newOrder) => {
            setOrders([ { id: Date.now(), ...newOrder, status: 'در انتظار تایید' }, ...orders ]);
          }}
        />
      )}

      {/* Admin Password Login Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}

// ==================== DOM Mount ====================
if (typeof document !== 'undefined') {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(React.createElement(App, null));
  }
}
