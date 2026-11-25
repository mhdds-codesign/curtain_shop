const _jsxFileName = ""; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }
// ============================================================================
// پرده‌سرای جاهد (تاسیس ۱۳۸۹) - Bundle Standalone
// React 18 + Tailwind CSS + Architectural Arch Design System
// ============================================================================
const { useState, useEffect, useMemo, useRef } = React;


// Lucide SVG Icons Library
const createIcon = (svgContent) => (props) => {
  const { className = "w-5 h-5", size = 20, ...rest } = props;
  return (
    React.createElement('svg', {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24"   ,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      className: className,
      ...rest,
      dangerouslySetInnerHTML: { __html: svgContent }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 13}}
    )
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
    React.createElement('article', { 
      onClick: () => onSelect(curtain),
      className: "group bg-white dark:bg-brand-900/40 rounded-3xl p-4 border border-brand-200/60 dark:border-brand-800/50 hover:border-emerald-600 dark:hover:border-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 548}}

      , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 552}}
        /* Signature Arched Window Image Frame */
        , React.createElement('div', { className: "relative w-full h-64 sm:h-72 rounded-[999px_999px_16px_16px] overflow-hidden bg-brand-950 mb-4"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 554}}
          , React.createElement('img', {
            src: curtain.image,
            alt: curtain.title,
            className: "w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 555}}
          )

          /* Badge Tag - Horizontally Centered at Apex of Arch (no clipping by border-radius!) */
          , React.createElement('div', { className: "absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-[#113123]/90 backdrop-blur-md text-[#EAF3EE] text-[11px] font-bold px-3.5 py-1 rounded-full shadow-md whitespace-nowrap"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 562}}
            , curtain.type
          )

          /* Color Indicator Bubble */
          , React.createElement('div', { className: "absolute bottom-3 right-3 bg-white/90 dark:bg-brand-950/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm text-[11px] font-semibold text-brand-950 dark:text-white"                , __self: this, __source: {fileName: _jsxFileName, lineNumber: 567}}
            , React.createElement('span', { 
              className: "w-3 h-3 rounded-full border border-black/20"    , 
              style: { backgroundColor: curtain.colorHex }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 568}}
            )
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 572}}, curtain.color)
          )

          /* Hover Overlay Button */
          , React.createElement('div', { className: "absolute inset-0 bg-brand-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 576}}
            , React.createElement('span', { className: "bg-white text-[#113123] text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 577}}
              , React.createElement(Eye, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 578}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 579}}, "مشاهده و محاسبه قیمت"   )
            )
          )
        )

        /* Product Information */
        , React.createElement('div', { className: "space-y-2 text-right" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 585}}
          , React.createElement('div', { className: "flex items-center justify-between text-xs text-[#2F6C52] dark:text-[#C8E3D7] font-medium"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 586}}
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 587}}, "کد کالا: #"  , curtain.id)
            , React.createElement('div', { className: "flex items-center gap-1 text-amber-500"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 588}}
              , React.createElement(Star, { className: "w-3 h-3 fill-amber-500"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 589}} )
              , React.createElement('span', { className: "font-bold", __self: this, __source: {fileName: _jsxFileName, lineNumber: 590}}, curtain.rating)
            )
          )

          , React.createElement('h3', { className: "text-base font-black text-brand-950 dark:text-white line-clamp-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 594}}
            , curtain.title
          )

          , React.createElement('p', { className: "text-xs text-brand-600/80 dark:text-brand-300/70 line-clamp-1 font-light"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 598}}, "جنس: "
             , curtain.material
          )
        )
      )

      /* Pricing & CTA */
      , React.createElement('div', { className: "pt-3 mt-3 border-t border-brand-100 dark:border-brand-800/60"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 605}}
        , React.createElement('div', { className: "flex items-baseline justify-between mb-3"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 606}}
          , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 607}}, "قیمت هر متر مربع:"   )
          , React.createElement('div', { className: "text-left", dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 608}}
            , React.createElement('span', { className: "text-lg font-black text-brand-900 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 609}}
              , curtain.price.toLocaleString('fa-IR')
            )
            , React.createElement('span', { className: "text-[11px] text-brand-500 dark:text-brand-300 mr-1"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 612}}, "تومان")
          )
        )

        , React.createElement('button', { className: "w-full bg-[#EAF3EE] dark:bg-white/10 group-hover:bg-[#113123] group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-[#113123] text-[#113123] dark:text-white text-xs font-bold py-2.5 rounded-2xl transition-all flex items-center justify-center gap-1.5"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 616}}
          , React.createElement(Ruler, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 617}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 618}}, "محاسبه متراژ و سفارش"   )
        )
      )
    )
  );
}

// ==================== Hero.jsx ====================



function Hero({ onExploreClick, onRequestConsultation }) {
  return (
    React.createElement('section', { className: "relative bg-[#113123] text-white pt-8 sm:pt-14 pb-20 sm:pb-28 overflow-hidden"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 631}}
      /* Decorative Radial Lighting */
      , React.createElement('div', { className: "absolute top-0 right-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 633}} )
      , React.createElement('div', { className: "absolute bottom-0 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 634}} )

      , React.createElement('div', { className: "max-w-7xl mx-auto px-4 sm:px-8 relative z-10"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 636}}
        , React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 637}}

          /* Right Column: Text & Hero Identity */
          , React.createElement('div', { className: "lg:col-span-7 space-y-6 text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 640}}

            /* Pill Tag */
            , React.createElement('div', { className: "inline-flex items-center gap-2 bg-white/10 text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-inner"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 643}}
              , React.createElement(Sparkles, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 644}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 645}}, "نامی آشنا در صنعت پرده و دکوراسیون داخلی از سال ۱۳۸۹"          )
            )

            /* Main Title */
            , React.createElement('div', { className: "space-y-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 649}}
              , React.createElement('h1', { className: "text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 650}}, "پرده‌سرای جاهد"

              )
              , React.createElement('p', { className: "text-lg sm:text-2xl font-bold text-[#C8E3D7]"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 653}}, "طراحی، دوخت صنعتی و اجرای لوکس‌ترین پرده‌های مدرن"

              )
            )

            /* Narrative Description */
            , React.createElement('p', { className: "text-sm sm:text-base text-brand-100/85 leading-relaxed max-w-xl font-light"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 659}}, "پرده‌سرای جاهد با بیش از ۱۵ سال تجربه در تأمین مستقیم نفیس‌ترین پارچه‌های پرده‌ای ترک و اروپایی، شکوه، آرامش و هنر اصیل دکوراسیون را به پنجره‌های منازل و پروژه‌های معماری شما هدیه می‌دهد."

            )

            /* Call To Action Buttons */
            , React.createElement('div', { className: "flex flex-wrap items-center gap-3 pt-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 664}}
              , React.createElement('button', {
                onClick: onExploreClick,
                className: "inline-flex items-center gap-2 bg-white text-[#113123] hover:bg-[#EAF3EE] font-bold text-sm px-7 py-3.5 rounded-full shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 665}}

                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 669}}, "مشاهده کاتالوگ جامع محصولات"   )
                , React.createElement(ArrowLeft, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 670}} )
              )

              , React.createElement('button', {
                onClick: onRequestConsultation,
                className: "inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-all hover:scale-[1.02]"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 673}}

                , React.createElement(Ruler, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 677}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 678}}, "درخواست اندازه‌گیری رایگان در محل"    )
              )
            )

            /* Quick Trust Highlights */
            , React.createElement('div', { className: "pt-6 border-t border-brand-800/60 grid grid-cols-3 gap-3 sm:gap-6 text-xs sm:text-sm"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 683}}
              , React.createElement('div', { className: "flex items-center gap-2 text-brand-200"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 684}}
                , React.createElement(CheckCircle, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 685}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 686}}, "گارانتی ۲ ساله کتبی"   )
              )
              , React.createElement('div', { className: "flex items-center gap-2 text-brand-200"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 688}}
                , React.createElement(CheckCircle, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 689}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 690}}, "اندازه‌گیری لیزری رایگان"  )
              )
              , React.createElement('div', { className: "flex items-center gap-2 text-brand-200"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 692}}
                , React.createElement(CheckCircle, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 693}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 694}}, "تحویل فوری ۳ تا ۵ روز"     )
              )
            )

          )

          /* Left Column: Signature Architectural Arch Window Frame */
          , React.createElement('div', { className: "lg:col-span-5 flex justify-center lg:justify-end"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 701}}
            , React.createElement('div', { className: "relative", __self: this, __source: {fileName: _jsxFileName, lineNumber: 702}}

              , React.createElement('div', { className: "absolute -inset-3 bg-gradient-to-b from-white/15 via-emerald-500/10 to-transparent rounded-[170px_170px_30px_30px] blur-sm"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 704}} )

              , React.createElement('div', { className: "relative w-[300px] sm:w-[360px] h-[430px] sm:h-[500px] rounded-[160px_160px_24px_24px] overflow-hidden border-4 border-white/20 shadow-2xl bg-brand-950"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 706}}
                , React.createElement('img', {
                  src: "./images/curtains/hero-arch.jpg",
                  alt: "پرده مدرن جاهد در قاب قوسی"     ,
                  className: "w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 707}}
                )

                , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/20 pointer-events-none"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 713}} )

                , React.createElement('div', { className: "absolute bottom-4 right-4 left-4 bg-brand-950/90 backdrop-blur-md rounded-2xl p-3 flex items-center justify-between text-xs"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 715}}
                  , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 716}}
                    , React.createElement('span', { className: "block font-bold text-white text-sm"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 717}}, "پرده سالن نئوکلاسیک"  )
                    , React.createElement('span', { className: "text-[#C8E3D7] text-[11px]" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 718}}, "مخمل ترک و حریر شاین صدفی"     )
                  )
                  , React.createElement('span', { className: "bg-white text-[#113123] font-bold px-2.5 py-1 rounded-full text-[10px]"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 720}}, "سفارشی"

                  )
                )
              )

              , React.createElement('div', { className: "absolute -top-3 -right-3 bg-white text-[#113123] font-bold text-xs px-3.5 py-1.5 rounded-full shadow-lg"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 726}}, "کالکشن ۲۰۲۶ جاهد"

              )

            )
          )

        )
      )
    )
  );
}

// ==================== CategoryBanners.jsx ====================



function CategoryBanners({ onSelectCategory }) {
  return (
    React.createElement('section', { id: "categories-section", className: "py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 745}}
      /* Section Header */
      , React.createElement('div', { className: "flex items-center justify-between mb-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 747}}
        , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 748}}
          , React.createElement('div', { className: "flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold mb-1"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 749}}
            , React.createElement('span', { className: "w-2.5 h-2.5 rounded-full bg-[#2F6C52] dark:bg-[#C8E3D7]"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 750}})
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 751}}, "انتخاب بر اساس ساختار پرده"    )
          )
          , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 753}}, "دسته‌بندی محصولات"

          )
        )
      )

      /* Two Wide Arched Banners */
      , React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 760}}

        /* Banner 1: نمونه‌کارهای زیر (حریر، تور، دانتل، شاین) */
        , React.createElement('div', { 
          onClick: () => onSelectCategory('under'),
          className: "group relative h-56 sm:h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 763}}

          /* Background Real Curtain Photo */
          , React.createElement('img', {
            src: "./images/curtains/category-under.jpg",
            alt: "انواع نمونه‌کارهای زیر"  ,
            className: "w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 768}}
          )

          /* Dark Emerald Gradient Overlay */
          , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/50 to-transparent group-hover:from-brand-950/95 transition-all"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 775}} )

          /* Content inside Banner */
          , React.createElement('div', { className: "absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-right text-white"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 778}}
            , React.createElement('span', { className: "text-xs font-bold text-[#C8E3D7] mb-1 inline-flex items-center gap-1"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 779}}
              , React.createElement(Sparkles, { className: "w-3.5 h-3.5 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 780}} ), "حریر، تور، دانتل فرانسوی و شاین"

            )
            , React.createElement('h3', { className: "text-xl sm:text-2xl font-black mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 783}}, "انواع نمونه‌کارهای زیر (زیرپرده‌ای)"

            )
            , React.createElement('p', { className: "text-xs sm:text-sm text-brand-100/80 mb-4 line-clamp-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 786}}, "طرح‌های لطیف با عبور ملایم نور طبیعی، حفظ حریم خصوصی و ریزش بسیار زیبا"

            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 789}}
              , React.createElement('span', { className: "inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white group-hover:bg-white group-hover:text-[#113123] px-4 py-2 rounded-full text-xs font-bold transition-all"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 790}}
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 791}}, "مشاهده مدل‌ها" )
                , React.createElement(ArrowLeft, { className: "w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 792}} )
              )
            )
          )
        )

        /* Banner 2: نمونه‌کارهای رو (مخمل، کتان، زبرا، بلک‌اوت) */
        , React.createElement('div', { 
          onClick: () => onSelectCategory('over'),
          className: "group relative h-56 sm:h-64 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 799}}

          /* Background Real Curtain Photo */
          , React.createElement('img', {
            src: "./images/curtains/category-over.jpg",
            alt: "انواع نمونه‌کارهای رو"  ,
            className: "w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 804}}
          )

          /* Dark Emerald Gradient Overlay */
          , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-950/50 to-transparent group-hover:from-brand-950/95 transition-all"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 811}} )

          /* Content inside Banner */
          , React.createElement('div', { className: "absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-right text-white"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 814}}
            , React.createElement('span', { className: "text-xs font-bold text-[#C8E3D7] mb-1 inline-flex items-center gap-1"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 815}}
              , React.createElement(Layers, { className: "w-3.5 h-3.5 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 816}} ), "مخمل کالیفرنیا، کتان ژاکارد، زبرا و کرکره"

            )
            , React.createElement('h3', { className: "text-xl sm:text-2xl font-black mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 819}}, "انواع نمونه‌کارهای رو (روپرده‌ای و شید)"

            )
            , React.createElement('p', { className: "text-xs sm:text-sm text-brand-100/80 mb-4 line-clamp-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 822}}, "پارچه‌های سنگین و باوقار، ایستایی بی‌نقص با الگوهای پانچ، پلیسه و مکانیزم‌های مدرن"

            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 825}}
              , React.createElement('span', { className: "inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white group-hover:bg-white group-hover:text-[#113123] px-4 py-2 rounded-full text-xs font-bold transition-all"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 826}}
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 827}}, "مشاهده مدل‌ها" )
                , React.createElement(ArrowLeft, { className: "w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 828}} )
              )
            )
          )
        )

      )
    )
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
    React.createElement('section', { id: "special-offers", className: "py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 868}}
      /* Container with Emerald Gradient - No redundant border on colored background */
      , React.createElement('div', { className: "bg-[#113123] text-white rounded-[36px] p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 870}}

        /* Subtle Decorative Elements */
        , React.createElement('div', { className: "absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 873}} )
        , React.createElement('div', { className: "absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 874}} )

        , React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 876}}

          /* Right Column: Title, Timer & CTA */
          , React.createElement('div', { className: "lg:col-span-4 space-y-6 text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 879}}
            , React.createElement('div', { className: "inline-flex items-center gap-1.5 bg-red-500/20 text-red-200 px-3.5 py-1 rounded-full text-xs font-bold"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 880}}
              , React.createElement(Flame, { className: "w-3.5 h-3.5 text-red-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 881}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 882}}, "فروش ویژه فصلی"  )
            )

            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 885}}
              , React.createElement('h2', { className: "text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-snug"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 886}}, "پیشنهادات شگفت‌انگیز"

              )
              , React.createElement('p', { className: "text-sm text-[#C8E3D7] mt-2 font-light"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 889}}, "تخفیف‌های استثنایی بر روی لوکس‌ترین پارچه‌های مخمل، زبرا و حریر وارداتی"

              )
            )

            /* Countdown Boxes - No borders on colored backgrounds */
            , React.createElement('div', { className: "pt-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 895}}
              , React.createElement('div', { className: "flex items-center gap-2 mb-2 text-xs text-[#C8E3D7] font-semibold"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 896}}
                , React.createElement(Timer, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 897}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 898}}, "زمان باقی‌مانده تا اتمام جشنواره:"    )
              )
              , React.createElement('div', { className: "flex items-center gap-2 text-center"   , dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 900}}
                , React.createElement('div', { className: "bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 901}}
                  , React.createElement('span', { className: "block text-xl font-black text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 902}}, String(timeLeft.seconds).padStart(2, '0'))
                  , React.createElement('span', { className: "text-[10px] text-brand-300" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 903}}, "ثانیه")
                )
                , React.createElement('span', { className: "text-white/60 font-bold" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 905}}, ":")
                , React.createElement('div', { className: "bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 906}}
                  , React.createElement('span', { className: "block text-xl font-black text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 907}}, String(timeLeft.minutes).padStart(2, '0'))
                  , React.createElement('span', { className: "text-[10px] text-brand-300" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 908}}, "دقیقه")
                )
                , React.createElement('span', { className: "text-white/60 font-bold" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 910}}, ":")
                , React.createElement('div', { className: "bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 911}}
                  , React.createElement('span', { className: "block text-xl font-black text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 912}}, String(timeLeft.hours).padStart(2, '0'))
                  , React.createElement('span', { className: "text-[10px] text-brand-300" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 913}}, "ساعت")
                )
                , React.createElement('span', { className: "text-white/60 font-bold" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 915}}, ":")
                , React.createElement('div', { className: "bg-black/30 rounded-2xl p-2.5 min-w-[54px] shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 916}}
                  , React.createElement('span', { className: "block text-xl font-black text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 917}}, String(timeLeft.days).padStart(2, '0'))
                  , React.createElement('span', { className: "text-[10px] text-brand-300" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 918}}, "روز")
                )
              )
            )

            , React.createElement('a', {
              href: "#products-section",
              className: "inline-flex items-center gap-2 bg-white hover:bg-[#EAF3EE] text-[#113123] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all shadow-md hover:scale-[1.02]"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 923}}

              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 927}}, "مشاهده همه محصولات"  )
              , React.createElement(ArrowLeft, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 928}} )
            )
          )

          /* Left Column: 3 Architectural Arch Cards */
          , React.createElement('div', { className: "lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 933}}
            , offerCurtains.map((curtain) => (
              React.createElement('div', {
                key: curtain.id,
                onClick: () => onSelectProduct(curtain),
                className: "group bg-white/10 hover:bg-white/15 rounded-3xl p-3.5 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-2xl flex flex-col justify-between"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 935}}

                /* Arch-Top Image Frame */
                , React.createElement('div', { className: "relative w-full h-56 sm:h-64 rounded-[999px_999px_16px_16px] overflow-hidden bg-brand-950 mb-3"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 941}}
                  , React.createElement('img', {
                    src: curtain.image,
                    alt: curtain.title,
                    className: "w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 942}}
                  )

                  /* Discount Badge - Horizontally Centered so radius doesn't clip it! */
                  , React.createElement('div', { className: "absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-red-600 text-white text-[10px] font-black px-3.5 py-1 rounded-full shadow-md whitespace-nowrap"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 949}}
                    , curtain.discount || "ویژه"
                  )

                  /* Gradient shadow at bottom of image */
                  , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent pointer-events-none"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 954}} )
                )

                /* Details */
                , React.createElement('div', { className: "space-y-1.5 text-right px-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 958}}
                  , React.createElement('span', { className: "text-[11px] text-[#C8E3D7] font-medium"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 959}}, curtain.type, " • "  , curtain.color)
                  , React.createElement('h3', { className: "text-sm font-bold text-white line-clamp-1 group-hover:text-emerald-300 transition-colors"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 960}}
                    , curtain.title
                  )

                  /* Prices */
                  , React.createElement('div', { className: "pt-2 flex items-baseline justify-between border-t border-white/15"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 965}}
                    , React.createElement('span', { className: "text-[11px] text-brand-300/60 line-through"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 966}}
                      , curtain.oldPrice.toLocaleString('fa-IR')
                    )
                    , React.createElement('div', { className: "text-left", dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 969}}
                      , React.createElement('span', { className: "text-base font-black text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 970}}
                        , curtain.price.toLocaleString('fa-IR')
                      )
                      , React.createElement('span', { className: "text-[10px] text-brand-200 mr-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 973}}, "تومان / متر"  )
                    )
                  )
                )

                /* Quick Action Button - No border */
                , React.createElement('button', { className: "mt-3 w-full bg-white/20 hover:bg-white hover:text-[#113123] text-white text-xs font-bold py-2 rounded-xl transition-all"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 979}}, "مشاهده و سفارش"

                )
              )
            ))
          )

        )

      )
    )
  );
}

// ==================== FeaturedHomeProducts.jsx ====================




function FeaturedHomeProducts({ curtains, onSelectProduct, onNavigateProducts }) {
  // Select top 3 premier curtains that fit neatly in one responsive row
  const topThree = curtains.slice(0, 3);

  return (
    React.createElement('section', { className: "py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-8"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1003}}

      /* Section Header with "مشاهده همه محصولات و موارد بیشتر" */
      , React.createElement('div', { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-right"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1006}}
        , React.createElement('div', { className: "space-y-1.5", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1007}}
          , React.createElement('div', { className: "flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1008}}
            , React.createElement(Sparkles, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1009}} )
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1010}}, "منتخب لوکس‌ترین مدل‌های سال"   )
          )
          , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1012}}, "پرده‌های برگزیده پرده‌سرای جاهد"

          )
          , React.createElement('p', { className: "text-xs sm:text-sm text-brand-600/80 dark:text-[#C8E3D7]/70 font-light"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1015}}, "محبوب‌ترین مدل‌های مخمل کالیفرنیا، زبرا مدرن و کرکره در پروژه‌های برتر مسکونی"

          )
        )

        /* Prominent CTA to view all products on dedicated page */
        , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1021}}
          , React.createElement('button', {
            onClick: onNavigateProducts,
            className: "inline-flex items-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] dark:hover:bg-[#EAF3EE] font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition-all hover:scale-105 active:scale-95"                  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1022}}

            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1026}}, "مشاهده همه محصولات (موارد بیشتر)"    )
            , React.createElement(ArrowLeft, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1027}} )
          )
        )
      )

      /* 3 Featured Products in one row */
      , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1033}}
        , topThree.map(curtain => (
          React.createElement(ProductCard, {
            key: curtain.id,
            curtain: curtain,
            onSelect: onSelectProduct, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1035}}
          )
        ))
      )

      /* Secondary Bottom Banner to encourage visiting full catalog */
      , React.createElement('div', { className: "mt-8 bg-[#EAF3EE] dark:bg-brand-900/40 p-5 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-4 text-right shadow-sm"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1044}}
        , React.createElement('div', { className: "flex items-center gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1045}}
          , React.createElement('div', { className: "w-10 h-10 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold shrink-0"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1046}}
            , React.createElement(Layers, { className: "w-5 h-5 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1047}} )
          )
          , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1049}}
            , React.createElement('span', { className: "block text-sm font-bold text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1050}}, "بیش از ۱۰۰ مدل پرده زبرا، مخمل، کتان، کرکره و بلک‌اوت"

            )
            , React.createElement('span', { className: "text-xs text-brand-600 dark:text-[#C8E3D7]"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1053}}, "کاتالوگ جامع محصولات را با فیلتر دقیق دسته‌بندی و قیمت مشاهده نمایید."

            )
          )
        )

        , React.createElement('button', {
          onClick: onNavigateProducts,
          className: "bg-white dark:bg-brand-800 text-[#113123] dark:text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all shrink-0"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1059}}
, "ورود به کاتالوگ کامل پرده‌ها"

        )
      )

    )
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
    React.createElement('section', { id: "why-us-section", className: "py-16 sm:py-24 bg-[#EAF3EE] dark:bg-[#0D2118] transition-colors"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1100}}
      , React.createElement('div', { className: "max-w-7xl mx-auto px-4 sm:px-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1101}}

        , React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1103}}

          /* Right Column: Architectural Arch Window Showcase */
          , React.createElement('div', { className: "lg:col-span-5 flex justify-center"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1106}}
            , React.createElement('div', { className: "relative w-[280px] sm:w-[350px] h-[380px] sm:h-[460px] rounded-[160px_160px_24px_24px] overflow-hidden border-4 border-white/40 dark:border-white/15 shadow-2xl bg-white dark:bg-brand-950"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1107}}
              , React.createElement('img', {
                src: "./images/curtains/why-us-arch.jpg",
                alt: "کیفیت پرده پرده‌سرای جاهد"   ,
                className: "w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1108}}
              )
              , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1113}} )
              , React.createElement('div', { className: "absolute bottom-5 inset-x-5 bg-white/95 dark:bg-brand-950/95 backdrop-blur-md p-3.5 rounded-2xl text-center shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1114}}
                , React.createElement('span', { className: "text-xs font-bold text-brand-900 dark:text-[#C8E3D7] block"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1115}}, "استاندارد بین‌المللی ISO 9001"   )
                , React.createElement('span', { className: "text-[11px] text-brand-600 dark:text-brand-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1116}}, "در طراحی و اجرای منسوجات دکوراسیون"     )
              )
            )
          )

          /* Left Column: Why Us Features */
          , React.createElement('div', { className: "lg:col-span-7 space-y-6 text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1122}}
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1123}}
              , React.createElement('div', { className: "inline-flex items-center gap-1.5 bg-[#113123]/10 dark:bg-white/10 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1124}}
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1125}}, "تعهد ما به زیبایی و اصالت"     )
              )
              , React.createElement('h2', { className: "text-2xl sm:text-4xl font-black text-brand-950 dark:text-white leading-tight"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1127}}, "چرا پرده‌سرای جاهد انتخاب اول طراحان و خانواده‌هاست؟"

              )
              , React.createElement('p', { className: "text-xs sm:text-sm text-brand-700 dark:text-brand-300 font-light mt-2 max-w-xl"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1130}}, "ما باور داریم پرده تنها یک پوشش پنجره نیست؛ بلکه قاب روح‌بخش خانه شماست که نور، حریم خصوصی و زیبایی فضا را شکل می‌دهد."

              )
            )

            /* Feature cards - No borders on colored backgrounds */
            , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1136}}
              , points.map((pt, idx) => {
                const Icon = pt.icon;
                return (
                  React.createElement('div', { 
                    key: idx,
                    className: "bg-white/90 dark:bg-brand-900/60 p-4 sm:p-5 rounded-3xl shadow-sm space-y-2 text-right"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1140}}

                    , React.createElement('div', { className: "w-10 h-10 rounded-2xl bg-[#113123] dark:bg-white text-white dark:text-[#113123] flex items-center justify-center font-bold"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1144}}
                      , React.createElement(Icon, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1145}} )
                    )
                    , React.createElement('h3', { className: "text-base font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1147}}, pt.title)
                    , React.createElement('p', { className: "text-xs text-brand-600 dark:text-brand-300/80 font-light leading-relaxed"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1148}}
                      , pt.desc
                    )
                  )
                );
              })
            )
          )

        )

      )
    )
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
    React.createElement('section', { className: "py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-8 space-y-16"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1201}}

      /* Customer Testimonials Section */
      , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1204}}
        , React.createElement('div', { className: "text-right mb-8" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1205}}
          , React.createElement('div', { className: "inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs font-bold mb-1"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1206}}
            , React.createElement('span', { className: "w-2 h-2 rounded-full bg-emerald-500"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1207}})
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1208}}, "اعتماد مشتریان سرمایه ماست"   )
          )
          , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1210}}, "رضایت خریداران و طراحان"

          )
        )

        , React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-6"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1215}}
          , reviews.map((rev, idx) => (
            React.createElement('div', { 
              key: idx,
              className: "bg-white dark:bg-brand-900/40 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all text-right flex flex-col justify-between"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1217}}

              , React.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1221}}
                , React.createElement('div', { className: "flex items-center justify-between"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1222}}
                  , React.createElement('div', { className: "flex gap-1 text-amber-500"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1223}}
                    , [...Array(rev.rating)].map((_, i) => (
                      React.createElement(Star, { key: i, className: "w-4 h-4 fill-amber-500"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1225}} )
                    ))
                  )
                  , React.createElement(Quote, { className: "w-6 h-6 text-brand-300 dark:text-brand-700"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1228}} )
                )

                , React.createElement('p', { className: "text-xs sm:text-sm text-brand-700 dark:text-[#C8E3D7] leading-relaxed font-light"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1231}}, "\""
                  , rev.comment, "\""
                )
              )

              , React.createElement('div', { className: "pt-4 mt-4 border-t border-brand-100 dark:border-brand-800/60 flex items-center justify-between"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1236}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1237}}
                  , React.createElement('span', { className: "block text-sm font-bold text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1238}}, rev.name)
                  , React.createElement('span', { className: "text-[11px] text-brand-500 dark:text-brand-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1239}}, rev.role)
                )
                , React.createElement('span', { className: "text-[10px] bg-[#EAF3EE] dark:bg-brand-950 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-medium"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1241}}
                  , rev.project
                )
              )
            )
          ))
        )
      )

      /* Portfolio Gallery Section */
      , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1251}}
        , React.createElement('div', { className: "flex items-center justify-between mb-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1252}}
          , React.createElement('div', { className: "text-right", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1253}}
            , React.createElement('div', { className: "inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs font-bold mb-1"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1254}}
              , React.createElement(ImageIcon, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1255}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1256}}, "پروژه‌های اجرا شده"  )
            )
            , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1258}}, "گالری نمونه‌کارهای پرده‌سرا"

            )
          )
        )

        , React.createElement('div', { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1264}}
          , galleryImages.map((g, idx) => (
            React.createElement('div', { key: idx, className: "group relative h-64 rounded-3xl overflow-hidden shadow-md"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1266}}
              , React.createElement('img', { src: g.src, alt: g.title, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1267}} )
              , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-right text-white"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1268}}
                , React.createElement('span', { className: "text-xs font-bold text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1269}}, g.title)
                , React.createElement('span', { className: "text-[10px] text-[#C8E3D7]" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1270}}, g.location)
              )
            )
          ))
        )
      )

    )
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
    React.createElement('section', { id: "faq-section", className: "py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-8 text-right"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1308}}
      , React.createElement('div', { className: "text-center mb-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1309}}
        , React.createElement('div', { className: "inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1310}}
          , React.createElement(HelpCircle, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1311}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1312}}, "پاسخ به ابهامات متداول"   )
        )
        , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1314}}, "سوالات متداول مشتریان"

        )
      )

      , React.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1319}}
        , faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            React.createElement('div', { 
              key: idx,
              className: "bg-white dark:bg-brand-900/40 rounded-2xl overflow-hidden transition-all shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1323}}

              , React.createElement('button', {
                onClick: () => setOpenIndex(isOpen ? null : idx),
                className: "w-full p-5 text-right flex items-center justify-between font-bold text-sm sm:text-base text-brand-950 dark:text-white hover:text-emerald-700 dark:hover:text-[#C8E3D7] transition-colors"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1327}}

                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1331}}, faq.q)
                , React.createElement(ChevronDown, { className: `w-5 h-5 text-brand-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-600 dark:text-[#C8E3D7]' : ''}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1332}} )
              )

              , isOpen && (
                React.createElement('div', { className: "px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-700 dark:text-[#C8E3D7] font-light leading-relaxed border-t border-brand-100 dark:border-brand-800/60"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1336}}
                  , faq.a
                )
              )
            )
          );
        })
      )
    )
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
    React.createElement('header', { className: "sticky top-3 sm:top-4 z-50 px-3 sm:px-6 transition-all duration-300 pointer-events-auto"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1371}}
      , React.createElement('div', { className: "max-w-7xl mx-auto" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1372}}
        /* Floating Rounded Sticky Navbar */
        , React.createElement('nav', { className: "bg-[#113123]/90 backdrop-blur-md text-white rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-2xl flex items-center justify-between gap-3"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1374}}

          /* Right: Brand Identity */
          , React.createElement('div', { className: "flex items-center gap-3 cursor-pointer"   , onClick: () => handleNavClick('home'), __self: this, __source: {fileName: _jsxFileName, lineNumber: 1377}}
            , React.createElement('div', { className: "w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white shadow-md"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1378}}
              , React.createElement('svg', { className: "w-5 h-5" , viewBox: "0 0 24 24"   , fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1379}}
                , React.createElement('path', { d: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"                     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1380}} )
                , React.createElement('path', { d: "M4 8h16" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1381}} )
                , React.createElement('path', { d: "M4 14h16" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1382}} )
                , React.createElement('path', { d: "M9 3v18" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1383}} )
                , React.createElement('path', { d: "M15 3v18" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1384}} )
              )
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1387}}
              , React.createElement('div', { className: "flex items-center gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1388}}
                , React.createElement('span', { className: "text-xl sm:text-2xl font-black tracking-tight text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1389}}, "پرده‌سرای جاهد" )
                , React.createElement('span', { className: "text-[10px] bg-white/15 text-[#C8E3D7] px-2.5 py-0.5 rounded-full font-bold"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1390}}, "تاسیس ۱۳۸۹" )
              )
              , React.createElement('p', { className: "text-[11px] text-[#C8E3D7] font-light hidden sm:block"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1392}}, "طراحی و دوخت صنعتی لوکس‌ترین پرده‌های ساختمانی"      )
            )
          )

          /* Center: Desktop Navigation Links */
          , React.createElement('ul', { className: "hidden lg:flex items-center gap-5 text-sm font-medium text-white/90"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1397}}
            , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1398}}
              , React.createElement('button', { 
                onClick: () => handleNavClick('home'), 
                className: `transition-colors hover:text-emerald-300 py-1 ${currentView === 'home' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1399}}
, "صفحه اصلی"

              )
            )
            , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1406}}
              , React.createElement('button', { 
                onClick: () => handleNavClick('products'), 
                className: `transition-colors hover:text-emerald-300 py-1 ${currentView === 'products' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1407}}
, "کاتالوگ محصولات"

              )
            )
            , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1414}}
              , React.createElement('button', { 
                onClick: () => handleNavClick('about'), 
                className: `transition-colors hover:text-emerald-300 py-1 ${currentView === 'about' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1415}}
, "درباره ما"

              )
            )
            , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1422}}
              , React.createElement('button', { 
                onClick: () => handleNavClick('contact'), 
                className: `transition-colors hover:text-emerald-300 py-1 ${currentView === 'contact' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1423}}
, "تماس با ما"

              )
            )
          )

          /* Left: Actions (Search, Theme Toggle, Admin) */
          , React.createElement('div', { className: "flex items-center gap-2 sm:gap-3"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1433}}

            /* Search Bar Input (Desktop) */
            , React.createElement('div', { className: "relative hidden md:block w-40 lg:w-48"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1436}}
              , React.createElement('input', {
                type: "text",
                placeholder: "جستجوی پرده..." ,
                value: searchQuery,
                onChange: (e) => {
                  setSearchQuery(e.target.value);
                  if (currentView !== 'products' && currentView !== 'home') {
                    setCurrentView('products');
                  }
                },
                className: "w-full bg-black/20 rounded-full py-1.5 pr-8 pl-3 text-xs text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-all"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1437}}
              )
              , React.createElement(Search, { className: "w-3.5 h-3.5 text-emerald-300 absolute right-2.5 top-2.5 pointer-events-none"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1449}} )
            )

            /* Dark / Light Mode Switcher */
            , React.createElement('button', {
              onClick: () => setDarkMode(!darkMode),
              title: darkMode ? "حالت روشن" : "حالت شب",
              className: "w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all shadow-sm"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1453}}

              , darkMode ? React.createElement(Sun, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1458}} ) : React.createElement(Moon, { className: "w-4 h-4 text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1458}} )
            )

            /* Admin Management Button */
            , isAdmin ? (
              React.createElement('button', {
                onClick: () => setCurrentView(currentView === 'admin' ? 'home' : 'admin'),
                className: "flex items-center gap-1.5 bg-white text-[#113123] hover:bg-[#EAF3EE] font-bold text-xs px-4 py-2 rounded-full shadow-md transition-all"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1463}}

                , React.createElement(Lock, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1467}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1468}}, currentView === 'admin' ? 'مشاهده فروشگاه' : 'ورود به پنل مدیریت')
              )
            ) : (
              React.createElement('button', {
                onClick: onOpenLogin,
                className: "flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs px-4 py-2 rounded-full transition-all"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1471}}

                , React.createElement(Lock, { className: "w-3.5 h-3.5 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1475}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1476}}, "ورود مدیریت" )
              )
            )

            /* Mobile Menu Toggle Button */
            , React.createElement('button', {
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              className: "lg:hidden w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1481}}

              , mobileMenuOpen ? React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1485}} ) : React.createElement(Menu, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1485}} )
            )
          )
        )

        /* Mobile Dropdown Menu */
        , mobileMenuOpen && (
          React.createElement('div', { className: "lg:hidden mt-2 p-4 bg-[#113123]/95 backdrop-blur-md text-white rounded-2xl shadow-xl space-y-2 text-right"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1492}}
            , React.createElement('div', { className: "relative mb-3" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1493}}
              , React.createElement('input', {
                type: "text",
                placeholder: "جستجوی مدل پرده..."  ,
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value),
                className: "w-full bg-black/20 rounded-full py-2 pr-9 pl-4 text-sm text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1494}}
              )
              , React.createElement(Search, { className: "w-4 h-4 text-emerald-300 absolute right-3 top-2.5"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1501}} )
            )
            , React.createElement('ul', { className: "space-y-1.5 text-sm font-medium"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1503}}
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1504}}
                , React.createElement('button', {
                  onClick: () => handleNavClick('home'),
                  className: "w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1505}}
, "صفحه اصلی"

                )
              )
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1512}}
                , React.createElement('button', {
                  onClick: () => handleNavClick('products'),
                  className: "w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1513}}
, "کاتالوگ محصولات پرده"

                )
              )
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1520}}
                , React.createElement('button', {
                  onClick: () => handleNavClick('about'),
                  className: "w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1521}}
, "درباره پرده‌سرای جاهد"

                )
              )
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1528}}
                , React.createElement('button', {
                  onClick: () => handleNavClick('contact'),
                  className: "w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1529}}
, "تماس با ما"

                )
              )
            )
          )
        )
      )
    )
  );
}

// ==================== Footer.jsx ====================



function Footer({ onOpenLogin, isAdmin, onSwitchToAdmin, onNavigateView }) {
  return (
    React.createElement('footer', { className: "bg-[#0B1E15] text-white pt-16 pb-8 border-t border-brand-800 text-right"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1550}}
      , React.createElement('div', { className: "max-w-7xl mx-auto px-4 sm:px-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1551}}

        , React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-brand-800/80"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1553}}

          /* Col 1: Brand Info */
          , React.createElement('div', { className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1556}}
            , React.createElement('div', { className: "flex items-center gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1557}}
              , React.createElement('div', { className: "w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1558}}
                , React.createElement(ShieldCheck, { className: "w-5 h-5 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1559}} )
              )
              , React.createElement('span', { className: "text-xl font-black text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1561}}, "پرده‌سرای جاهد" )
            )
            , React.createElement('p', { className: "text-xs text-[#C8E3D7] leading-relaxed font-light"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1563}}, "مرجع تخصصی طراحی، دوخت صنعتی و اجرای لوکس‌ترین پرده‌های ساختمانی، اداری و تجاری از سال ۱۳۸۹. تأمین‌کننده مستقیم مرغوب‌ترین منسوجات ترک و اروپایی."

            )
            , React.createElement('div', { className: "text-xs text-[#C8E3D7] font-semibold pt-1"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1566}}, "دارای مجوز رسمی از اتحادیه صنف تزیینات و پرده‌فروشان"

            )
          )

          /* Col 2: Quick Links */
          , React.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1572}}
            , React.createElement('h4', { className: "text-sm font-bold text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1573}}, "دسترسی سریع" )
            , React.createElement('ul', { className: "space-y-2 text-xs text-[#C8E3D7]"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1574}}
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1575}}
                , React.createElement('button', { onClick: () => onNavigateView && onNavigateView('home'), className: "hover:text-white transition-colors" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1576}}, "صفحه اصلی"

                )
              )
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1580}}
                , React.createElement('button', { onClick: () => onNavigateView && onNavigateView('products'), className: "hover:text-white transition-colors" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1581}}, "کاتالوگ جامع پرده‌ها"

                )
              )
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1585}}
                , React.createElement('button', { onClick: () => onNavigateView && onNavigateView('about'), className: "hover:text-white transition-colors" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1586}}, "درباره پرده‌سرای جاهد"

                )
              )
              , React.createElement('li', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1590}}
                , React.createElement('button', { onClick: () => onNavigateView && onNavigateView('contact'), className: "hover:text-white transition-colors" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1591}}, "تماس با ما و مشاوره حضوری"

                )
              )
            )
          )

          /* Col 3: Contact & Showroom */
          , React.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1599}}
            , React.createElement('h4', { className: "text-sm font-bold text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1600}}, "ارتباط با ما"  )
            , React.createElement('ul', { className: "space-y-2.5 text-xs text-[#C8E3D7]"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1601}}
              , React.createElement('li', { className: "flex items-center gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1602}}
                , React.createElement(Phone, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1603}} )
                , React.createElement('span', { dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1604}}, "021 - 2200 3344"   )
              )
              , React.createElement('li', { className: "flex items-center gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1606}}
                , React.createElement(Phone, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1607}} )
                , React.createElement('span', { dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1608}}, "0912 - 111 2233"   )
              )
              , React.createElement('li', { className: "flex items-center gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1610}}
                , React.createElement(Mail, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1611}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1612}}, "info@jahed-curtains.ir")
              )
              , React.createElement('li', { className: "flex items-start gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1614}}
                , React.createElement(MapPin, { className: "w-4 h-4 text-emerald-300 shrink-0 mt-0.5"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1615}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1616}}, "تهران، بلوار نیاوران، نبش خیابان یاسر، پلاک ۱۱۴"       )
              )
            )
          )

          /* Col 4: Working Hours & Staff Portal */
          , React.createElement('div', { className: "space-y-3", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1622}}
            , React.createElement('h4', { className: "text-sm font-bold text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1623}}, "ساعات کاری و مدیریت"   )
            , React.createElement('p', { className: "text-xs text-[#C8E3D7] flex items-center gap-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1624}}
              , React.createElement(Clock, { className: "w-4 h-4 text-emerald-300 shrink-0"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1625}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1626}}, "شنبه تا پنج‌شنبه: ۹:۰۰ الی ۲۱:۰۰"     )
            )
            , React.createElement('p', { className: "text-[11px] text-brand-300/60 font-light"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1628}}, "جمعه‌ها و ایام تعطیل با هماهنگی قبلی تلفنی"

            )

            , React.createElement('div', { className: "pt-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1632}}
              , React.createElement('span', { className: "text-xs text-brand-300/70 block mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1633}}, "ورود پرسنل و کارشناسان:"   )
              , isAdmin ? (
                React.createElement('button', {
                  onClick: onSwitchToAdmin,
                  className: "inline-flex items-center gap-2 bg-white text-[#113123] hover:bg-[#EAF3EE] text-xs px-4 py-2 rounded-xl transition-all font-bold shadow-md"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1635}}

                  , React.createElement(Lock, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1639}} )
                  , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1640}}, "ورود به پنل مدیریت پرده‌سرا"    )
                )
              ) : (
                React.createElement('button', {
                  onClick: onOpenLogin,
                  className: "inline-flex items-center gap-2 bg-white/10 hover:bg-white hover:text-[#113123] text-white text-xs px-4 py-2 rounded-xl transition-all font-bold"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1643}}

                  , React.createElement(Lock, { className: "w-3.5 h-3.5 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1647}} )
                  , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1648}}, "ورود مدیریت" )
                )
              )
            )
          )

        )

        /* Footer Bottom Copyright */
        , React.createElement('div', { className: "pt-6 text-center text-xs text-brand-400/60 flex flex-col sm:flex-row items-center justify-between gap-2"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1657}}
          , React.createElement('p', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1658}}, "© ۱۴۰۴ تمامی حقوق محفوظ و متعلق به گالری تخصصی پرده‌سرای جاهد است."            )
          , React.createElement('p', { className: "text-[11px]", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1659}}, "طراحی مدرن بر اساس استانداردهای بین‌المللی دکوراسیون و معماری"        )
        )

      )
    )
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
    React.createElement('div', { className: "py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1731}}

      /* Top Breadcrumb Navigation */
      , React.createElement('div', { className: "flex items-center justify-between pb-6 mb-8 border-b border-brand-200 dark:border-brand-800"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1734}}
        , React.createElement('button', {
          onClick: onNavigateHome,
          className: "inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1735}}

          , React.createElement(ArrowLeft, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1739}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1740}}, "بازگشت به صفحه اصلی"   )
        )

        , React.createElement('div', { className: "text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1743}}
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1744}}, "خانه")
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1745}}, "/")
          , React.createElement('span', { className: "text-brand-950 dark:text-white font-bold"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1746}}, "کاتالوگ جامع پرده‌های جاهد"   )
        )
      )

      /* Header Banner */
      , React.createElement('div', { className: "text-right mb-10 space-y-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1751}}
        , React.createElement('div', { className: "inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1752}}
          , React.createElement('span', { className: "w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-emerald-400"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1753}})
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1754}}, "کاتالوگ انحصاری و بروز ۱۴۰۴"    )
        )
        , React.createElement('h1', { className: "text-2xl sm:text-4xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1756}}, "مجموعه کامل پرده‌های پرده‌سرای جاهد"

        )
        , React.createElement('p', { className: "text-xs sm:text-sm text-brand-600/80 dark:text-[#C8E3D7]/70 font-light max-w-3xl"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1759}}, "انواع پرده‌های زبرا، مخمل‌های رویال کالیفرنیا، کرکره‌های چوبی و بلک‌اوت‌های عایق صدا و نور، با دوخت صنعتی دقیق و اندازه‌گیری رایگان با متر لیزری در محل شما"

        )
      )

      /* Filter and Search Bar Controls - No borders on colored backgrounds */
      , React.createElement('div', { className: "bg-[#EAF3EE] dark:bg-brand-900/40 p-4 sm:p-5 rounded-3xl mb-8 space-y-4 shadow-sm"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1765}}

        /* Row 1: 5 Main Category Pills */
        , React.createElement('div', { className: "flex flex-wrap items-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1768}}
          , React.createElement('span', { className: "text-xs font-bold text-brand-800 dark:text-brand-200 hidden md:inline-block ml-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1769}}, "دسته‌بندی مدل:"

          )
          , categories.map(cat => (
            React.createElement('button', {
              key: cat.id,
              onClick: () => setSelectedCategory(cat.id),
              className: `px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#113123] text-white dark:bg-white dark:text-[#113123] shadow-md scale-105'
                  : 'bg-white/80 dark:bg-brand-800/60 text-[#113123] dark:text-[#C8E3D7] hover:bg-white'
              }`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1773}}

              , cat.label
            )
          ))
        )

        /* Row 2: Search Input & Sort Options */
        , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-brand-200/50 dark:border-brand-800/50"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1788}}

          /* Search box */
          , React.createElement('div', { className: "sm:col-span-8 relative" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1791}}
            , React.createElement('input', {
              type: "text",
              placeholder: "جستجو در نام مدل، جنس پارچه، رنگ یا کد کالا..."         ,
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value),
              className: "w-full bg-white dark:bg-brand-950 rounded-2xl py-2.5 pr-10 pl-4 text-xs sm:text-sm text-brand-950 dark:text-white placeholder-brand-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"               , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1792}}
            )
            , React.createElement(Search, { className: "w-4 h-4 text-brand-400 absolute right-3.5 top-3 pointer-events-none"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1799}} )
          )

          /* Sort selector */
          , React.createElement('div', { className: "sm:col-span-4 relative flex items-center"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1803}}
            , React.createElement('select', {
              value: sortBy,
              onChange: (e) => setSortBy(e.target.value),
              className: "w-full bg-white dark:bg-brand-950 rounded-2xl py-2.5 px-3 text-xs sm:text-sm text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm cursor-pointer"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1804}}

              , React.createElement('option', { value: "default", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1809}}, "مرتب‌سازی: پیش‌فرض (محبوب‌ترین)"  )
              , React.createElement('option', { value: "price-asc", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1810}}, "قیمت: از کمترین به بیشترین"    )
              , React.createElement('option', { value: "price-desc", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1811}}, "قیمت: از بیشترین به کمترین"    )
              , React.createElement('option', { value: "rating", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1812}}, "امتیاز خریداران: بالاترین رضایت"   )
            )
          )

        )

      )

      /* Count Info */
      , React.createElement('div', { className: "flex items-center justify-between text-xs text-brand-600 dark:text-brand-400 mb-6 px-1"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1821}}
        , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1822}}, "نمایش " , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1822}}, filteredAndSortedCurtains.length), " مدل پرده در این دسته‌بندی"     )
        , searchQuery && (
          React.createElement('button', { 
            onClick: () => setSearchQuery(''),
            className: "text-emerald-700 dark:text-emerald-300 font-bold hover:underline"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1824}}
, "پاک کردن جستجو"

          )
        )
      )

      /* Products Grid */
      , filteredAndSortedCurtains.length > 0 ? (
        React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1835}}
          , filteredAndSortedCurtains.map(curtain => (
            React.createElement(ProductCard, {
              key: curtain.id,
              curtain: curtain,
              onSelect: onSelectProduct, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1837}}
            )
          ))
        )
      ) : (
        React.createElement('div', { className: "text-center py-20 bg-white dark:bg-brand-900/20 rounded-3xl p-8 shadow-sm"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1845}}
          , React.createElement(Filter, { className: "w-12 h-12 text-brand-400 mx-auto mb-3"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1846}} )
          , React.createElement('h3', { className: "text-lg font-bold text-brand-950 dark:text-white mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1847}}, "پرده‌ای با این مشخصات یافت نشد!"     )
          , React.createElement('p', { className: "text-xs text-brand-600 dark:text-brand-400 mb-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1848}}, "لطفاً عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را روی همه مدل‌ها بگذارید."

          )
          , React.createElement('button', { 
            onClick: () => { setSelectedCategory('all'); setSearchQuery(''); },
            className: "bg-[#113123] text-white text-xs px-6 py-2.5 rounded-full font-bold hover:bg-[#1B4D36] transition-colors"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1851}}
, "نمایش تمامی محصولات"

          )
        )
      )

    )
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
    React.createElement('div', { className: "py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-8"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1889}}

      /* Top Breadcrumb & Back Navigation */
      , React.createElement('div', { className: "flex items-center justify-between pb-6 mb-8 border-b border-brand-200 dark:border-brand-800"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1892}}
        , React.createElement('button', {
          onClick: onBack,
          className: "inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1893}}

          , React.createElement(ArrowRight, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1897}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1898}}, "بازگشت به کاتالوگ محصولات"   )
        )

        , React.createElement('div', { className: "text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1901}}
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1902}}, "خانه")
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1903}}, "/")
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1904}}, "کاتالوگ پرده" )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1905}}, "/")
          , React.createElement('span', { className: "text-brand-950 dark:text-[#C8E3D7] font-semibold"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1906}}, product.title)
        )
      )

      /* Main Product Showcase Section */
      , React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1911}}

        /* Left Column: Image Gallery with Architectural Arch Top */
        , React.createElement('div', { className: "lg:col-span-6 space-y-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1914}}
          , React.createElement('div', { className: "relative w-full h-[400px] sm:h-[500px] rounded-[140px_140px_24px_24px] overflow-hidden bg-brand-950 border-4 border-white/20 dark:border-white/10 shadow-2xl"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1915}}
            , React.createElement('img', {
              src: selectedImage,
              alt: product.title,
              className: "w-full h-full object-cover object-center transition-all duration-500"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1916}}
            )

            /* Discount Badge - Horizontally Centered at Apex of Arch (no radius cutout clipping!) */
            , product.discount && (
              React.createElement('div', { className: "absolute top-6 left-1/2 -translate-x-1/2 z-20 bg-red-600 text-white text-xs font-black px-5 py-1.5 rounded-full shadow-lg whitespace-nowrap"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1924}}
                , product.discount
              )
            )

            /* Arch Silhouette Stamp */
            , React.createElement('div', { className: "absolute bottom-4 right-4 bg-brand-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-[#C8E3D7]"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1930}}, "کد محصول: #"
                , product.id
            )
          )

          /* Thumbnail Gallery Strip */
          , product.gallery && product.gallery.length > 1 && (
            React.createElement('div', { className: "flex items-center gap-3 overflow-x-auto pb-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1937}}
              , product.gallery.map((img, idx) => (
                React.createElement('button', {
                  key: idx,
                  onClick: () => setSelectedImage(img),
                  className: `relative w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === img
                      ? 'border-emerald-500 shadow-md scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 1939}}

                  , React.createElement('img', { src: img, alt: `تصویر ${idx + 1}`, className: "w-full h-full object-cover"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1948}} )
                )
              ))
            )
          )
        )

        /* Right Column: Information, Pricing, & Interactive Calculator */
        , React.createElement('div', { className: "lg:col-span-6 space-y-6 text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1956}}

          , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1958}}
            , React.createElement('div', { className: "flex items-center justify-between mb-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1959}}
              , React.createElement('span', { className: "text-xs bg-[#EAF3EE] dark:bg-[#143527] text-brand-800 dark:text-[#C8E3D7] px-3 py-1 rounded-full font-bold"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1960}}, "دسته‌بندی: "
                 , product.category
              )
              , React.createElement('div', { className: "flex items-center gap-1.5 text-xs text-amber-500"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1963}}
                , React.createElement(Star, { className: "w-4 h-4 fill-amber-500"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1964}} )
                , React.createElement('span', { className: "font-bold text-sm" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1965}}, product.rating)
                , React.createElement('span', { className: "text-brand-400", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1966}}, "(", product.reviewsCount, " نظر ثبت شده)"   )
              )
            )

            , React.createElement('h1', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white leading-tight"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1970}}
              , product.title
            )
            , React.createElement('p', { className: "text-sm text-brand-600 dark:text-[#C8E3D7] mt-2 font-light leading-relaxed"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1973}}
              , product.description
            )
          )

          /* Price Tag */
          , React.createElement('div', { className: "bg-[#EAF3EE] dark:bg-brand-900/40 p-4 rounded-2xl flex items-baseline justify-between shadow-sm"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1979}}
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1980}}
              , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400 block"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1981}}, "قیمت مبنا (هر متر مربع):"    )
              , React.createElement('span', { className: "text-xs text-red-500 line-through"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1982}}
                , product.oldPrice.toLocaleString('fa-IR'), " تومان"
              )
            )
            , React.createElement('div', { className: "text-left", dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 1986}}
              , React.createElement('span', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1987}}
                , product.price.toLocaleString('fa-IR')
              )
              , React.createElement('span', { className: "text-xs text-brand-600 dark:text-[#C8E3D7] mr-1.5 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1990}}, "تومان / متر"  )
            )
          )

          /* Color Palette Chips */
          , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 1995}}
            , React.createElement('label', { className: "text-xs font-bold text-brand-800 dark:text-brand-200 block mb-2"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1996}}, "رنگ و طرح انتخابی: "
                  , React.createElement('span', { className: "text-emerald-700 dark:text-[#C8E3D7]" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1997}}, selectedColor)
            )
            , React.createElement('div', { className: "flex flex-wrap gap-2"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 1999}}
              , [
                { name: product.color, hex: product.colorHex },
                { name: 'شیری صدفی', hex: '#F5F2EB' },
                { name: 'طوسی فیلی', hex: '#9E9E9E' },
                { name: 'سبز زمردی', hex: '#1B4433' },
                { name: 'سبز پاستلی', hex: '#A7D7C5' }
              ].map((c, i) => (
                React.createElement('button', {
                  key: i,
                  onClick: () => setSelectedColor(c.name),
                  className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedColor === c.name
                      ? 'bg-[#113123] text-white dark:bg-white dark:text-[#113123] font-bold scale-105 shadow-sm'
                      : 'bg-[#EAF3EE] dark:bg-brand-900 text-brand-700 dark:text-[#C8E3D7]'
                  }`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2007}}

                  , React.createElement('span', { className: "w-3.5 h-3.5 rounded-full border border-black/20"    , style: { backgroundColor: c.hex }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2016}} )
                  , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2017}}, c.name)
                )
              ))
            )
          )

          /* Interactive Fabric & Final Price Calculator - No borders on colored backgrounds */
          , React.createElement('div', { className: "bg-white dark:bg-brand-900/60 p-5 rounded-3xl shadow-md space-y-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2024}}
            , React.createElement('div', { className: "flex items-center gap-2 text-brand-900 dark:text-[#C8E3D7] text-sm font-black border-b border-brand-100 dark:border-brand-800 pb-2"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2025}}
              , React.createElement(Calculator, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2026}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2027}}, "محاسبه‌گر متراژ و برآورد قیمت نهایی پنجره شما"       )
            )

            , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2030}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2031}}
                , React.createElement('label', { className: "text-[11px] font-bold text-brand-700 dark:text-brand-300 block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2032}}, "عرض پنجره (متر):"

                )
                , React.createElement('input', {
                  type: "number",
                  step: "0.1",
                  min: "0.5",
                  max: "20",
                  value: windowWidth,
                  onChange: (e) => setWindowWidth(parseFloat(e.target.value) || 1),
                  className: "w-full bg-[#EAF3EE] dark:bg-[#0B2017] rounded-xl px-3 py-2 text-sm font-bold text-[#113123] dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2035}}
                )
              )

              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2046}}
                , React.createElement('label', { className: "text-[11px] font-bold text-brand-700 dark:text-brand-300 block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2047}}, "ارتفاع پنجره (متر):"

                )
                , React.createElement('input', {
                  type: "number",
                  step: "0.1",
                  min: "1",
                  max: "6",
                  value: windowHeight,
                  onChange: (e) => setWindowHeight(parseFloat(e.target.value) || 1),
                  className: "w-full bg-[#EAF3EE] dark:bg-[#0B2017] rounded-xl px-3 py-2 text-sm font-bold text-[#113123] dark:text-white text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2050}}
                )
              )
            )

            /* Pleat Factor Selection - No border on colored background */
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2063}}
              , React.createElement('label', { className: "text-[11px] font-bold text-brand-700 dark:text-brand-300 block mb-1.5"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2064}}, "تراکم و نسبت چین دوخت:"

              )
              , React.createElement('div', { className: "grid grid-cols-3 gap-2 text-xs"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2067}}
                , [
                  { ratio: 2.0, label: 'چین معمولی (۲ برابر)' },
                  { ratio: 2.5, label: 'پرچین لوکس (۲.۵ برابر)' },
                  { ratio: 3.0, label: 'سلطنتی (۳ برابر)' }
                ].map((item) => (
                  React.createElement('button', {
                    key: item.ratio,
                    onClick: () => setPleatRatio(item.ratio),
                    className: `py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all ${
                      pleatRatio === item.ratio
                        ? 'bg-[#113123] dark:bg-white text-white dark:text-[#113123] shadow-sm'
                        : 'bg-[#EAF3EE] dark:bg-[#0B2017] text-[#113123] dark:text-[#C8E3D7]'
                    }`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 2073}}

                    , item.label
                  )
                ))
              )
            )

            /* Calculated Output Box */
            , React.createElement('div', { className: "pt-3 border-t border-brand-200 dark:border-brand-800 flex items-center justify-between text-xs sm:text-sm"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2089}}
              , React.createElement('span', { className: "text-brand-600 dark:text-brand-300" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2090}}, "پارچه مورد نیاز: "
                   , React.createElement('strong', { className: "text-brand-950 dark:text-white font-black text-sm"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2091}}, totalFabricMeters, " متر" )
              )
              , React.createElement('div', { className: "text-left", dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2093}}
                , React.createElement('span', { className: "text-xs text-brand-400 block line-through"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2094}}
                  , rawTotalPrice.toLocaleString('fa-IR'), " ت"
                )
                , React.createElement('span', { className: "text-lg font-black text-brand-900 dark:text-emerald-300"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2097}}
                  , discountedTotalPrice.toLocaleString('fa-IR')
                )
                , React.createElement('span', { className: "text-[11px] text-brand-500 dark:text-brand-300 mr-1 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2100}}, "تومان")
              )
            )
          )

          /* Action CTAs */
          , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2106}}
            , React.createElement('button', {
              onClick: () => onOpenOrderModal({
                product,
                color: selectedColor,
                width: windowWidth,
                height: windowHeight,
                pleatRatio,
                totalMeters: totalFabricMeters,
                totalPrice: discountedTotalPrice
              }),
              className: "w-full bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] dark:hover:bg-[#EAF3EE] font-bold py-3.5 px-6 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"                , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2107}}

              , React.createElement(Ruler, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2119}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2120}}, "ثبت سفارش و اعزام کارشناس"    )
            )

            , React.createElement('a', {
              href: "tel:02122003344",
              className: "w-full bg-[#EAF3EE] hover:bg-[#C8E3D7] text-[#113123] font-bold py-3.5 px-6 rounded-2xl transition-all flex items-center justify-center gap-2 text-sm"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2123}}

              , React.createElement(PhoneCall, { className: "w-4 h-4 text-emerald-700"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2127}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2128}}, "مشاوره تلفنی (۰۲۱-۲۲۰۰۳۳۴۴)"  )
            )
          )

        )

      )

      /* Specifications & Guarantees - No borders on colored backgrounds */
      , React.createElement('div', { className: "mt-16 bg-white dark:bg-brand-900/30 rounded-3xl p-6 sm:p-8 shadow-sm"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2137}}
        , React.createElement('h3', { className: "text-lg font-black text-brand-950 dark:text-white mb-4 pb-3 border-b border-brand-200 dark:border-brand-800 flex items-center gap-2"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2138}}
          , React.createElement(Sparkles, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2139}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2140}}, "مشخصات فنی و استانداردهای کیفی پارچه"     )
        )

        , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2143}}
          , product.specs && Object.entries(product.specs).map(([key, val], idx) => (
            React.createElement('div', { key: idx, className: "bg-[#EAF3EE] dark:bg-[#0B2017] p-3.5 rounded-2xl flex items-center justify-between"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2145}}
              , React.createElement('span', { className: "text-brand-700 dark:text-brand-300 font-medium"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2146}}, key, ":")
              , React.createElement('span', { className: "text-brand-950 dark:text-white font-bold"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2147}}, val)
            )
          ))
          , React.createElement('div', { className: "bg-[#EAF3EE] dark:bg-[#0B2017] p-3.5 rounded-2xl flex items-center justify-between"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2150}}
            , React.createElement('span', { className: "text-brand-700 dark:text-brand-300 font-medium"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2151}}, "وضعیت موجودی انبار:"  )
            , React.createElement('span', { className: "text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2152}}
              , React.createElement(Check, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2153}} ), "موجود و آماده برش فوری"

            )
          )
        )
      )

      /* Related Products */
      , relatedProducts && relatedProducts.length > 0 && (
        React.createElement('div', { className: "mt-16", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2162}}
          , React.createElement('h3', { className: "text-xl font-black text-brand-950 dark:text-white mb-6"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2163}}, "محصولات مکمل و مشابه این مدل"

          )
          , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-3 gap-6"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2166}}
            , relatedProducts.slice(0, 3).map(item => (
              React.createElement('div', {
                key: item.id,
                onClick: () => { onSelectProduct(item); window.scrollTo({ top: 0, behavior: 'smooth' }); },
                className: "group bg-white dark:bg-brand-900/40 p-4 rounded-3xl border border-brand-200/60 dark:border-brand-800/60 hover:border-emerald-600 cursor-pointer transition-all shadow-sm"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2168}}

                , React.createElement('div', { className: "relative w-full h-48 rounded-[999px_999px_16px_16px] overflow-hidden bg-brand-950 mb-3"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2173}}
                  , React.createElement('img', { src: item.image, alt: item.title, className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2174}} )
                )
                , React.createElement('h4', { className: "text-sm font-bold text-brand-950 dark:text-white line-clamp-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2176}}, item.title)
                , React.createElement('div', { className: "flex justify-between items-baseline mt-2 text-xs"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2177}}
                  , React.createElement('span', { className: "text-brand-600 dark:text-brand-300" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2178}}, item.type)
                  , React.createElement('span', { className: "font-black text-brand-900 dark:text-white"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2179}}, item.price.toLocaleString('fa-IR'), " ت" )
                )
              )
            ))
          )
        )
      )

    )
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
    React.createElement('div', { className: "py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2248}}

      /* Top Breadcrumb */
      , React.createElement('div', { className: "flex items-center justify-between pb-6 mb-10 border-b border-brand-200 dark:border-brand-800"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2251}}
        , React.createElement('button', {
          onClick: onNavigateHome,
          className: "inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2252}}

          , React.createElement(ArrowLeft, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2256}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2257}}, "بازگشت به صفحه اصلی"   )
        )

        , React.createElement('div', { className: "text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2260}}
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2261}}, "خانه")
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2262}}, "/")
          , React.createElement('span', { className: "text-brand-950 dark:text-white font-bold"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2263}}, "درباره پرده‌سرای جاهد"  )
        )
      )

      /* Hero Section of About */
      , React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2268}}

        /* Left Visual: Signature Arch */
        , React.createElement('div', { className: "lg:col-span-5 flex justify-center order-2 lg:order-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2271}}
          , React.createElement('div', { className: "relative", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2272}}
            , React.createElement('div', { className: "w-[300px] sm:w-[360px] h-[430px] sm:h-[490px] rounded-[160px_160px_24px_24px] overflow-hidden border-4 border-white/20 dark:border-white/10 shadow-2xl bg-brand-950"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2273}}
              , React.createElement('img', {
                src: "./images/curtains/hero-arch.jpg",
                alt: "درباره پرده‌سرای جاهد"  ,
                className: "w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2274}}
              )
              , React.createElement('div', { className: "absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-transparent pointer-events-none"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2279}} )
              , React.createElement('div', { className: "absolute bottom-5 inset-x-5 bg-white/95 dark:bg-brand-950/95 backdrop-blur-md p-3.5 rounded-2xl text-center shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2280}}
                , React.createElement('span', { className: "text-xs font-bold text-brand-950 dark:text-[#C8E3D7] block"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2281}}, "تاسیس ۱۳۸۹ — ۱۵ سال اعتماد"     )
                , React.createElement('span', { className: "text-[11px] text-brand-600 dark:text-brand-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2282}}, "طراحی و اجرای لوکس‌ترین پرده‌های ساختمانی"     )
              )
            )
            , React.createElement('div', { className: "absolute -top-3 -right-3 bg-[#113123] text-white font-bold text-xs px-4 py-2 rounded-full shadow-lg"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2285}}, "گالری تخصصی جاهد"

            )
          )
        )

        /* Right Content */
        , React.createElement('div', { className: "lg:col-span-7 space-y-6 order-1 lg:order-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2292}}
          , React.createElement('div', { className: "inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2293}}
            , React.createElement(History, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2294}} )
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2295}}, "داستان تولد و پیشرفت پرده‌سرای جاهد"     )
          )

          , React.createElement('h1', { className: "text-3xl sm:text-4xl lg:text-5xl font-black text-brand-950 dark:text-white leading-tight"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2298}}, "پیوند هنر اصیل ایرانی با متدهای نوین دوخت و دکوراسیون"

          )

          , React.createElement('p', { className: "text-sm sm:text-base text-brand-700 dark:text-brand-200 leading-relaxed font-light"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2302}}
            , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2303}}, "پرده‌سرای جاهد" ), " از سال ۱۳۸۹ با تیمی از متعهدترین استادکاران خیاطی و معماران دکوراسیون داخلی فعالیت خود را آغاز نمود. هدف بنیادین ما از روز نخست، پایان دادن به سردرگمی مشتریان در انتخاب پارچه و ارائه استانداردی تازه در دقت میلی‌متری اندازه‌گیری، دوخت تمیز و نصب بدون نقص بوده است."
          )

          , React.createElement('p', { className: "text-sm sm:text-base text-brand-700 dark:text-brand-200 leading-relaxed font-light"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2306}}, "امروز پس از اجرای موفق بیش از ۵,۰۰۰ پروژه مسکونی لوکس در برج‌ها و ویلاهای شاخص، و همچنین ده‌ها پروژه هتلی و سفارتخانه‌ای، پرده‌سرای جاهد با واردات مستقیم پارچه‌های کالیفرنیا، مخمل شنل، زبراهای ژاکارد ترک و کرکره‌های سوئدی، تجربه‌ای کم‌نظیر از شکوه و آرامش را به ارمغان می‌آورد."

          )

          , React.createElement('div', { className: "flex flex-wrap items-center gap-3 pt-3"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2310}}
            , React.createElement('button', {
              onClick: onNavigateProducts,
              className: "bg-[#113123] hover:bg-[#1B4D36] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full shadow-lg transition-all"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2311}}
, "مشاهده کاتالوگ محصولات جاهد"

            )
            , React.createElement('button', {
              onClick: onOpenContact,
              className: "bg-[#EAF3EE] hover:bg-[#C8E3D7] text-[#113123] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2317}}
, "تماس و دریافت مشاوره حضوری"

            )
          )
        )

      )

      /* Stats Counter Bar - No border on colored background */
      , React.createElement('div', { className: "bg-[#113123] text-white rounded-3xl p-6 sm:p-10 mb-20 shadow-xl"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2329}}
        , React.createElement('div', { className: "grid grid-cols-2 md:grid-cols-4 gap-6 text-center"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2330}}
          , stats.map((s, i) => (
            React.createElement('div', { key: i, className: "space-y-1", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2332}}
              , React.createElement('span', { className: "block text-3xl sm:text-4xl font-black text-white"    , dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2333}}, s.value)
              , React.createElement('span', { className: "text-xs sm:text-sm text-[#C8E3D7] font-medium"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2334}}, s.label)
            )
          ))
        )
      )

      /* Core Values */
      , React.createElement('div', { className: "mb-20", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2341}}
        , React.createElement('div', { className: "text-center max-w-2xl mx-auto mb-12"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2342}}
          , React.createElement('div', { className: "inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2343}}
            , React.createElement(Sparkles, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2344}} )
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2345}}, "تعهدات ما به مشتریان گرامی"    )
          )
          , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2347}}, "ارزش‌های بنیادین در پرده‌سرای جاهد"

          )
        )

        , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2352}}
          , values.map((v, i) => {
            const Icon = v.icon;
            return (
              React.createElement('div', {
                key: i,
                className: "bg-white dark:bg-brand-900/40 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all text-right space-y-3"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2356}}

                , React.createElement('div', { className: "w-12 h-12 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2360}}
                  , React.createElement(Icon, { className: "w-6 h-6 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2361}} )
                )
                , React.createElement('h3', { className: "text-base font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2363}}, v.title)
                , React.createElement('p', { className: "text-xs text-brand-600 dark:text-brand-300/80 font-light leading-relaxed"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2364}}
                  , v.desc
                )
              )
            );
          })
        )
      )

      /* Leadership & Masters Team */
      , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2374}}
        , React.createElement('div', { className: "text-center max-w-2xl mx-auto mb-12"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2375}}
          , React.createElement('div', { className: "inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2376}}
            , React.createElement(Users, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2377}} )
            , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2378}}, "نیروهای متخصص ما"  )
          )
          , React.createElement('h2', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2380}}, "مدیران و استادکاران پرده‌سرای جاهد"

          )
        )

        , React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-8"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2385}}
          , team.map((m, i) => (
            React.createElement('div', {
              key: i,
              className: "bg-white dark:bg-brand-900/40 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2387}}

              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2391}}
                , React.createElement('div', { className: "w-full h-56 rounded-[120px_120px_16px_16px] overflow-hidden mb-4 bg-brand-950"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2392}}
                  , React.createElement('img', { src: m.image, alt: m.name, className: "w-full h-full object-cover"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2393}} )
                )
                , React.createElement('h3', { className: "text-base font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2395}}, m.name)
                , React.createElement('span', { className: "text-xs text-emerald-700 dark:text-[#C8E3D7] font-semibold block mb-2"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2396}}, m.role)
                , React.createElement('p', { className: "text-xs text-brand-600 dark:text-brand-300/80 font-light leading-relaxed"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2397}}
                  , m.desc
                )
              )
            )
          ))
        )
      )

    )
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
    React.createElement('div', { className: "py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2430}}

      /* Top Breadcrumb */
      , React.createElement('div', { className: "flex items-center justify-between pb-6 mb-10 border-b border-brand-200 dark:border-brand-800"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2433}}
        , React.createElement('button', {
          onClick: onNavigateHome,
          className: "inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-700 dark:text-[#C8E3D7] hover:text-brand-950 dark:hover:text-white transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2434}}

          , React.createElement(ArrowLeft, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2438}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2439}}, "بازگشت به صفحه اصلی"   )
        )

        , React.createElement('div', { className: "text-xs text-brand-500 dark:text-brand-400 hidden sm:flex items-center gap-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2442}}
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2443}}, "خانه")
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2444}}, "/")
          , React.createElement('span', { className: "text-brand-950 dark:text-white font-bold"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2445}}, "تماس با پرده‌سرای جاهد"   )
        )
      )

      /* Header */
      , React.createElement('div', { className: "text-center max-w-3xl mx-auto mb-14"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2450}}
        , React.createElement('div', { className: "inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2451}}
          , React.createElement(MessageSquare, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2452}} )
          , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2453}}, "مشاوره تخصصی، پاسخگویی سریع و اندازه‌گیری رایگان در محل"        )
        )
        , React.createElement('h1', { className: "text-3xl sm:text-4xl lg:text-5xl font-black text-brand-950 dark:text-white leading-tight mb-4"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2455}}, "ارتباط با کارشناسان پرده‌سرای جاهد"

        )
        , React.createElement('p', { className: "text-sm sm:text-base text-brand-600 dark:text-brand-300 font-light leading-relaxed"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2458}}, "مشتاق شنیدن صدای گرم شما هستیم. جهت اعزام رایگان کارشناس اندازه‌گیری همراه با کالیته پارچه‌ها، استعلام قیمت یا هرگونه پرسش با ما تماس بگیرید."

        )
      )

      , React.createElement('div', { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2463}}

        /* Right Column: Contact Information & Showroom */
        , React.createElement('div', { className: "lg:col-span-5 space-y-6" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2466}}

          , React.createElement('div', { className: "bg-[#113123] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2468}}
            , React.createElement('h3', { className: "text-xl font-black text-white border-b border-white/15 pb-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2469}}, "اطلاعات دفتر مرکزی و شوروم"

            )

            , React.createElement('div', { className: "space-y-4 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2473}}
              , React.createElement('div', { className: "flex items-start gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2474}}
                , React.createElement('div', { className: "w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2475}}
                  , React.createElement(MapPin, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2476}} )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2478}}
                  , React.createElement('span', { className: "block font-bold text-white mb-0.5"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2479}}, "آدرس شوروم مرکزی:"  )
                  , React.createElement('p', { className: "text-[#C8E3D7] leading-relaxed" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2480}}, "تهران، بلوار نیاوران، نبش خیابان یاسر، پلاک ۱۱۴، گالری پرده‌سرای جاهد"          )
                )
              )

              , React.createElement('div', { className: "flex items-start gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2484}}
                , React.createElement('div', { className: "w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2485}}
                  , React.createElement(Phone, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2486}} )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2488}}
                  , React.createElement('span', { className: "block font-bold text-white mb-0.5"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2489}}, "شماره‌های تماس مستقیم:"  )
                  , React.createElement('p', { className: "text-[#C8E3D7] font-mono" , dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2490}}, "۰۲۱ - ۲۲۰۰ ۳۳۴۴"   )
                  , React.createElement('p', { className: "text-[#C8E3D7] font-mono" , dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2491}}, "۰۹۱۲ - ۱۱۱ ۲۲۳۳ (پشتیبانی و واتساپ)"      )
                )
              )

              , React.createElement('div', { className: "flex items-start gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2495}}
                , React.createElement('div', { className: "w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2496}}
                  , React.createElement(Clock, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2497}} )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2499}}
                  , React.createElement('span', { className: "block font-bold text-white mb-0.5"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2500}}, "ساعات کاری شوروم:"  )
                  , React.createElement('p', { className: "text-[#C8E3D7]", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2501}}, "شنبه تا پنج‌شنبه: ۹:۰۰ الی ۲۱:۰۰ یکسره"      )
                  , React.createElement('p', { className: "text-[11px] text-[#C8E3D7]/70 mt-0.5"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2502}}, "جمعه‌ها و ایام تعطیل با هماهنگی تلفنی قبلی"       )
                )
              )

              , React.createElement('div', { className: "flex items-start gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2506}}
                , React.createElement('div', { className: "w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2507}}
                  , React.createElement(Mail, { className: "w-4 h-4 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2508}} )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2510}}
                  , React.createElement('span', { className: "block font-bold text-white mb-0.5"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2511}}, "پست الکترونیک:" )
                  , React.createElement('p', { className: "text-[#C8E3D7] font-mono" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2512}}, "info@jahed-curtains.ir")
                )
              )
            )

            , React.createElement('div', { className: "pt-2 border-t border-white/15"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2517}}
              , React.createElement('button', {
                onClick: onOpenConsultationModal,
                className: "w-full bg-white hover:bg-[#EAF3EE] text-[#113123] font-bold py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"              , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2518}}

                , React.createElement(Ruler, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2522}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2523}}, "درخواست فوری اندازه‌گیری در محل"    )
              )
            )
          )

          /* Quick Support Pill Card */
          , React.createElement('div', { className: "bg-[#EAF3EE] dark:bg-brand-900/50 p-5 rounded-3xl text-right"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2529}}
            , React.createElement('span', { className: "block font-bold text-brand-950 dark:text-white text-sm mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2530}}, "آیا نیاز به مشاوره فوری تلفنی دارید؟"

            )
            , React.createElement('p', { className: "text-xs text-brand-600 dark:text-brand-300 mb-3 leading-relaxed"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2533}}, "کارشناسان ما هم‌اکنون آماده پاسخگویی به سوالات شما در خصوص مدل‌ها و تخمین هزینه متراژ هستند."

            )
            , React.createElement('a', {
              href: "tel:02122003344",
              className: "inline-flex items-center gap-2 bg-[#113123] text-white text-xs font-bold px-4 py-2 rounded-xl"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2536}}

              , React.createElement(Phone, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2540}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2541}}, "تماس مستقیم: ۲۲۰۰۳۳۴۴-۰۲۱"  )
            )
          )

        )

        /* Left Column: Interactive Contact Form */
        , React.createElement('div', { className: "lg:col-span-7", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2548}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-900/40 p-6 sm:p-10 rounded-3xl shadow-md text-right"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2549}}

            , React.createElement('h3', { className: "text-xl font-black text-brand-950 dark:text-white mb-2"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2551}}, "ارسال پیام یا درخواست مشاوره"

            )
            , React.createElement('p', { className: "text-xs sm:text-sm text-brand-600 dark:text-brand-300 mb-6 font-light"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2554}}, "فرم زیر را تکمیل نمایید تا کارشناسان ما حداکثر ظرف ۲ ساعت کاری با شما تماس بگیرند."

            )

            , !submitted ? (
              React.createElement('form', { onSubmit: handleSubmit, className: "space-y-4 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2559}}

                , React.createElement('div', { className: "grid grid-cols-1 sm:grid-cols-2 gap-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2561}}
                  , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2562}}
                    , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2563}}, "نام و نام خانوادگی *"

                    )
                    , React.createElement('input', {
                      type: "text",
                      required: true,
                      placeholder: "مثال: دکتر رضایی"  ,
                      value: formData.fullname,
                      onChange: (e) => setFormData({ ...formData, fullname: e.target.value }),
                      className: "w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2566}}
                    )
                  )

                  , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2576}}
                    , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2577}}, "شماره تماس همراه *"

                    )
                    , React.createElement('input', {
                      type: "tel",
                      required: true,
                      placeholder: "مثال: ۰۹۱۲۳۴۵۶۷۸۹" ,
                      value: formData.phone,
                      onChange: (e) => setFormData({ ...formData, phone: e.target.value }),
                      className: "w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2580}}
                    )
                  )
                )

                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2591}}
                  , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2592}}, "موضوع درخواست"

                  )
                  , React.createElement('select', {
                    value: formData.subject,
                    onChange: (e) => setFormData({ ...formData, subject: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2595}}

                    , React.createElement('option', { value: "مشاوره و اندازه‌گیری رایگان"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2600}}, "مشاوره و اندازه‌گیری رایگان در محل با متر لیزری"        )
                    , React.createElement('option', { value: "استعلام قیمت پروژه‌ای"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2601}}, "استعلام قیمت برای پروژه‌های ویلایی یا ساختمانی"      )
                    , React.createElement('option', { value: "همکاری در دکوراسیون"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2602}}, "همکاری با معماران و طراحان دکوراسیون داخلی"      )
                    , React.createElement('option', { value: "پیگیری سفارش" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2603}}, "پیگیری وضعیت فاکتور و دوخت"    )
                    , React.createElement('option', { value: "سایر موارد" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2604}}, "سایر پیشنهادات و سوالات"   )
                  )
                )

                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2608}}
                  , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2609}}, "متن پیام یا توضیحات پنجره‌ها و ابعاد"

                  )
                  , React.createElement('textarea', {
                    rows: "4",
                    placeholder: "هرگونه جزییات از مدل پرده مورد نظر، تعداد پنجره یا محدوده سکونت خود را مرقوم فرمایید..."               ,
                    value: formData.message,
                    onChange: (e) => setFormData({ ...formData, message: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2612}}
                  )
                )

                , React.createElement('button', {
                  type: "submit",
                  className: "w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2621}}

                  , React.createElement(Send, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2625}} )
                  , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2626}}, "ثبت و ارسال پیام به پرده‌سرای جاهد"      )
                )

              )
            ) : (
              React.createElement('div', { className: "text-center py-10 space-y-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2631}}
                , React.createElement('div', { className: "w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2632}}
                  , React.createElement(CheckCircle2, { className: "w-10 h-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2633}} )
                )
                , React.createElement('h4', { className: "text-xl font-black text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2635}}, "پیام شما با موفقیت دریافت شد!"

                )
                , React.createElement('p', { className: "text-xs sm:text-sm text-brand-600 dark:text-brand-300 font-light max-w-sm mx-auto leading-relaxed"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2638}}, "با تشکر از شما جناب/سرکار "
                       , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2639}}, formData.fullname), " گرامی. کارشناسان ما به زودی با شماره "        , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2639}}, formData.phone), " جهت هماهنگی با شما تماس خواهند گرفت."
                )
                , React.createElement('button', {
                  onClick: () => { setSubmitted(false); setFormData({ fullname: '', phone: '', subject: 'مشاوره و اندازه‌گیری رایگان', message: '' }); },
                  className: "bg-[#EAF3EE] text-[#113123] text-xs font-bold px-6 py-2 rounded-full"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2641}}
, "ارسال پیام جدید"

                )
              )
            )

          )
        )

      )

    )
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

  const product = _optionalChain([orderData, 'optionalAccess', _2 => _2.product]);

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
        productTitle: _optionalChain([product, 'optionalAccess', _3 => _3.title]) || 'پرده سفارشی',
        productId: _optionalChain([product, 'optionalAccess', _4 => _4.id]),
        color: _optionalChain([orderData, 'optionalAccess', _5 => _5.color]) || _optionalChain([product, 'optionalAccess', _6 => _6.color]),
        totalMeters: _optionalChain([orderData, 'optionalAccess', _7 => _7.totalMeters]) || '3',
        totalPrice: _optionalChain([orderData, 'optionalAccess', _8 => _8.totalPrice]) || _optionalChain([product, 'optionalAccess', _9 => _9.price]) || 0,
        date: new Date().toLocaleDateString('fa-IR')
      });
    }

    setSubmitted(true);
  };

  return (
    React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2700}}
      , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative text-right"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2701}}

        /* Close Button */
        , React.createElement('button', {
          onClick: onClose,
          className: "absolute top-5 left-5 text-brand-400 hover:text-brand-900 dark:hover:text-white p-1 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2704}}

          , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2708}} )
        )

        , !submitted ? (
          React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2712}}
            , React.createElement('div', { className: "flex items-center gap-2 mb-4 pb-3 border-b border-brand-100 dark:border-brand-800"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2713}}
              , React.createElement('div', { className: "w-9 h-9 rounded-xl bg-[#113123]/10 text-emerald-600 flex items-center justify-center"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2714}}
                , React.createElement(Ruler, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2715}} )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2717}}
                , React.createElement('h3', { className: "text-base sm:text-lg font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2718}}, "ثبت سفارش و اعزام رایگان کارشناس"

                )
                , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2721}}, "اندازه‌گیری با متر لیزری و ارائه سمپل پارچه"       )
              )
            )

            /* Selected Product Summary Card - No borders on colored backgrounds */
            , product && (
              React.createElement('div', { className: "bg-[#EAF3EE] dark:bg-brand-900/40 p-3.5 rounded-2xl flex items-center gap-3 mb-4"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2727}}
                , React.createElement('img', {
                  src: product.image,
                  alt: product.title,
                  className: "w-16 h-16 rounded-xl object-cover shrink-0"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2728}}
                )
                , React.createElement('div', { className: "flex-1 text-xs" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2733}}
                  , React.createElement('span', { className: "font-bold text-brand-950 dark:text-white block line-clamp-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2734}}, product.title)
                  , React.createElement('span', { className: "text-brand-600 dark:text-brand-300 block mt-0.5"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2735}}, "رنگ: "
                     , _optionalChain([orderData, 'optionalAccess', _10 => _10.color]) || product.color, " • متراژ برآوردی: "    , _optionalChain([orderData, 'optionalAccess', _11 => _11.totalMeters]) || '۳', " متر"
                  )
                  , React.createElement('span', { className: "text-brand-900 dark:text-emerald-300 font-black mt-1 block"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2738}}, "مبلغ تخمینی: "
                      , ((_optionalChain([orderData, 'optionalAccess', _12 => _12.totalPrice]) || product.price)).toLocaleString('fa-IR'), " تومان"
                  )
                )
              )
            )

            /* Inquiry Form */
            , React.createElement('form', { onSubmit: handleSubmit, className: "space-y-3.5 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2746}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2747}}
                , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2748}}, "نام و نام خانوادگی خریدار *"

                )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  placeholder: "مثال: مهندس رضوانی"  ,
                  value: fullname,
                  onChange: (e) => setFullname(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2751}}
                )
              )

              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2761}}
                , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2762}}, "شماره تماس همراه (جهت هماهنگی ساعت حضور کارشناس) *"

                )
                , React.createElement('input', {
                  type: "tel",
                  required: true,
                  placeholder: "مثال: ۰۹۱۲۳۴۵۶۷۸۹" ,
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2765}}
                )
              )

              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2775}}
                , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2776}}, "آدرس و منطقه سکونت"

                )
                , React.createElement('input', {
                  type: "text",
                  placeholder: "مثال: تهران، نیاوران، خیابان یاسر..."    ,
                  value: address,
                  onChange: (e) => setAddress(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2779}}
                )
              )

              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2788}}
                , React.createElement('label', { className: "block font-bold text-brand-800 dark:text-brand-200 mb-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2789}}, "توضیحات تکمیلی (ارتفاع سقف، تعداد پنجره یا مدل دوخت دلخواه)"

                )
                , React.createElement('textarea', {
                  rows: "2",
                  placeholder: "هرگونه یادداشت یا درخواست خاصی دارید اینجا بنویسید..."       ,
                  value: notes,
                  onChange: (e) => setNotes(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"           , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2792}}
                )
              )

              , React.createElement('div', { className: "pt-2", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2801}}
                , React.createElement('button', {
                  type: "submit",
                  className: "w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2802}}

                  , React.createElement(Send, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2806}} )
                  , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2807}}, "تأیید و ارسال درخواست مشاوره"    )
                )
              )
            )
          )
        ) : (
          React.createElement('div', { className: "text-center py-6 space-y-4"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2813}}
            , React.createElement('div', { className: "w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2814}}
              , React.createElement(CheckCircle, { className: "w-10 h-10" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2815}} )
            )

            , React.createElement('h3', { className: "text-xl font-black text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2818}}, "درخواست شما با موفقیت ثبت شد!"

            )

            , React.createElement('p', { className: "text-xs sm:text-sm text-brand-600 dark:text-brand-300 font-light max-w-sm mx-auto leading-relaxed"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2822}}, "با تشکر از شما جناب/سرکار "
                   , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2823}}, fullname), " عزیز. کارشناس ارشد پرده‌سرای جاهد ظرف حداکثر ۲ ساعت کاری جهت هماهنگی ساعت حضور در محل با شما تماس خواهد گرفت."
            )

            , React.createElement('div', { className: "bg-[#EAF3EE] dark:bg-brand-900/80 p-3 rounded-2xl inline-block text-xs font-mono font-bold text-[#113123] dark:text-[#C8E3D7]"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2826}}, "کد پیگیری درخواست: "
                 , trackingCode
            )

            , React.createElement('div', { className: "pt-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2830}}
              , React.createElement('button', {
                onClick: onClose,
                className: "bg-[#113123] dark:bg-white text-white dark:text-[#113123] text-xs font-bold px-6 py-2.5 rounded-full"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2831}}
, "متوجه شدم و بستن"

              )
            )
          )
        )

      )
    )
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
    React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm text-right"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2872}}
      , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-sm rounded-3xl p-6 sm:p-8 shadow-2xl relative"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2873}}

        /* Close Button */
        , React.createElement('button', {
          onClick: onClose,
          className: "absolute top-4 left-4 text-brand-400 hover:text-brand-900 dark:hover:text-white p-1 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2876}}

          , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2880}} )
        )

        , React.createElement('div', { className: "text-center mb-6" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2883}}
          , React.createElement('div', { className: "w-14 h-14 rounded-2xl bg-[#113123] text-white flex items-center justify-center mx-auto mb-3 shadow-md"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2884}}
            , React.createElement(Lock, { className: "w-7 h-7 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2885}} )
          )
          , React.createElement('h3', { className: "text-lg font-black text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2887}}, "ورود به پنل مدیریت پرده‌سرا"

          )
          , React.createElement('p', { className: "text-xs text-brand-500 dark:text-brand-400 mt-1 font-light"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2890}}, "جهت دسترسی به کاتالوگ انبار و فاکتورها کلمه عبور را وارد کنید."

          )
        )

        , error && (
          React.createElement('div', { className: "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 p-2.5 rounded-xl text-xs mb-4 text-center font-bold border border-red-200 dark:border-red-800"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2896}}
            , error
          )
        )

        , React.createElement('form', { onSubmit: handleLogin, className: "space-y-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2901}}
          , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2902}}
            , React.createElement('label', { className: "block text-xs font-bold text-brand-800 dark:text-brand-200 mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2903}}, "کلمه عبور مدیر:"

            )
            , React.createElement('div', { className: "relative", __self: this, __source: {fileName: _jsxFileName, lineNumber: 2906}}
              , React.createElement('input', {
                type: showPassword ? 'text' : 'password',
                required: true,
                autoFocus: true,
                placeholder: "رمز عبور مدیر..."  ,
                value: password,
                onChange: (e) => setPassword(e.target.value),
                className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl py-2.5 pr-4 pl-10 text-sm text-[#113123] dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2907}}
              )
              , React.createElement('button', {
                type: "button",
                onClick: () => setShowPassword(!showPassword),
                className: "absolute left-3 top-3 text-brand-400 hover:text-brand-700"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2916}}

                , showPassword ? React.createElement(EyeOff, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2921}} ) : React.createElement(Eye, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2921}} )
              )
            )
          )

          , React.createElement('button', {
            type: "submit",
            className: "w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs sm:text-sm"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2926}}
, "تأیید و ورود به پنل"

          )
        )

        , React.createElement('div', { className: "mt-4 pt-4 border-t border-brand-100 dark:border-brand-800 text-center"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2934}}
          , React.createElement('span', { className: "text-[11px] text-brand-500 dark:text-brand-400 bg-[#EAF3EE] dark:bg-brand-900/60 px-3 py-1 rounded-full inline-block font-mono"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 2935}}, "رمز پیش‌فرض: "
              , React.createElement('strong', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 2936}}, "admin123")
          )
        )

      )
    )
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
  const [orderProductTitle, setOrderProductTitle] = useState(_optionalChain([curtains, 'access', _13 => _13[0], 'optionalAccess', _14 => _14.title]) || 'پرده زبرا طرح ژاکارد');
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
    React.createElement('div', { className: "min-h-screen bg-brand-50/50 dark:bg-brand-950 text-brand-950 dark:text-white p-4 sm:p-8 text-right"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3253}}
      , React.createElement('div', { className: "max-w-7xl mx-auto space-y-8"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3254}}

        /* Header Bar */
        , React.createElement('div', { className: "bg-white dark:bg-brand-900/60 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3257}}
          , React.createElement('div', { className: "flex items-center gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3258}}
            , React.createElement('div', { className: "w-12 h-12 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3259}}
              , React.createElement(Briefcase, { className: "w-6 h-6 text-emerald-300"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3260}} )
            )
            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3262}}
              , React.createElement('h1', { className: "text-xl sm:text-2xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3263}}, "پنل مدیریت جامع پرده‌سرای جاهد"

              )
              , React.createElement('p', { className: "text-xs text-brand-500 dark:text-brand-400"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3266}}, "مدیریت انبار، سفارشات، مشتریان، پرسنل کارگاه و حسابداری مالی"

              )
            )
          )

          , React.createElement('div', { className: "flex items-center gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3272}}
            , React.createElement('button', {
              onClick: onBackToStore,
              className: "inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-white text-xs font-bold px-4 py-2.5 rounded-2xl hover:brightness-105 transition-all"             , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3273}}

              , React.createElement(ArrowRight, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3277}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3278}}, "مشاهده فروشگاه" )
            )
            , React.createElement('button', {
              onClick: onLogout,
              className: "inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold px-4 py-2.5 rounded-2xl transition-all"            , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3280}}

              , React.createElement(LogOut, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3284}} )
              , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3285}}, "خروج")
            )
          )
        )

        /* Analytics Stats Overview */
        , React.createElement('div', { className: "grid grid-cols-2 lg:grid-cols-5 gap-4"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3291}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3292}}
            , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3293}}, "انبار پرده‌ها" )
            , React.createElement('span', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3294}}, curtains.length)
            , React.createElement('span', { className: "text-[11px] text-emerald-600 block mt-1"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3295}}, "مدل فعال کاتالوگ"  )
          )

          , React.createElement('div', { className: "bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3298}}
            , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3299}}, "سفارشات ثبت‌شده" )
            , React.createElement('span', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3300}}, orders.length)
            , React.createElement('span', { className: "text-[11px] text-amber-500 block mt-1"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3301}}, "فاکتور در جریان"  )
          )

          , React.createElement('div', { className: "bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3304}}
            , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3305}}, "باشگاه مشتریان" )
            , React.createElement('span', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3306}}, customers.length)
            , React.createElement('span', { className: "text-[11px] text-emerald-600 block mt-1"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3307}}, "خریدار حقیقی و حقوقی"   )
          )

          , React.createElement('div', { className: "bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3310}}
            , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3311}}, "پرسنل و خیاطان"  )
            , React.createElement('span', { className: "text-2xl sm:text-3xl font-black text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3312}}, employees.length)
            , React.createElement('span', { className: "text-[11px] text-emerald-600 block mt-1"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3313}}, "استادکار و کارشناس"  )
          )

          , React.createElement('div', { className: "bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm col-span-2 lg:col-span-1"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3316}}
            , React.createElement('span', { className: "text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3317}}, "مجموع گردش مالی"  )
            , React.createElement('span', { className: "text-lg sm:text-xl font-black text-[#113123] dark:text-emerald-300"    , dir: "ltr", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3318}}
              , (totalIncomePayments / 1000000).toFixed(1), " M"
            )
            , React.createElement('span', { className: "text-[11px] text-brand-500 dark:text-brand-400 block mt-1"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3321}}, "تومان دریافتی" )
          )
        )

        /* 5 Tab Controls */
        , React.createElement('div', { className: "flex items-center gap-2 pb-2 overflow-x-auto"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3326}}
          , [
            { id: 'curtains', label: 'مدیریت انبار پرده‌ها', icon: Package, count: curtains.length },
            { id: 'orders', label: 'مدیریت سفارشات و فاکتورها', icon: ShoppingCart, count: orders.length },
            { id: 'customers', label: 'دفتر مشتریان', icon: Users, count: customers.length },
            { id: 'employees', label: 'مدیریت کارکنان و پرسنل', icon: UserCheck, count: employees.length },
            { id: 'finance', label: 'مدیریت مالی و تراکنش‌ها', icon: DollarSign, count: payments.length }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              React.createElement('button', {
                key: tab.id,
                onClick: () => setActiveTab(tab.id),
                className: `flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#113123] dark:bg-white text-white dark:text-[#113123] shadow-md'
                    : 'bg-[#EAF3EE] dark:bg-brand-900/40 text-brand-700 dark:text-brand-300'
                }`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3336}}

                , React.createElement(Icon, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3345}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3346}}, tab.label)
                , React.createElement('span', { className: `text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white dark:bg-black/20 dark:text-[#113123]'
                    : 'bg-white/60 dark:bg-brand-800 text-brand-700 dark:text-white'
                }`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3347}}
                  , tab.count
                )
              )
            );
          })
        )

        /* ==================== TAB 1: CURTAINS ==================== */
        , activeTab === 'curtains' && (
          React.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3361}}
            , React.createElement('div', { className: "flex flex-col sm:flex-row items-center justify-between gap-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3362}}
              , React.createElement('div', { className: "relative w-full sm:w-80"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3363}}
                , React.createElement('input', {
                  type: "text",
                  placeholder: "جستجو در انبار (نام، رنگ، کد، جنس)..."      ,
                  value: curtainSearch,
                  onChange: (e) => setCurtainSearch(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3364}}
                )
                , React.createElement(Search, { className: "w-4 h-4 text-brand-400 absolute right-3.5 top-3"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3371}} )
              )

              , React.createElement('button', {
                onClick: () => setShowAddCurtainModal(true),
                className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3374}}

                , React.createElement(Plus, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3378}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3379}}, "افزودن پرده جدید به انبار"    )
              )
            )

            , React.createElement('div', { className: "bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3383}}
              , React.createElement('div', { className: "overflow-x-auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3384}}
                , React.createElement('table', { className: "w-full text-xs text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3385}}
                  , React.createElement('thead', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3386}}
                    , React.createElement('tr', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3387}}
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3388}}, "تصویر")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3389}}, "کد")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3390}}, "مدل و عنوان"  )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3391}}, "دسته‌بندی")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3392}}, "رنگ")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3393}}, "قیمت هر متر"  )
                      , React.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3394}}, "عملیات")
                    )
                  )
                  , React.createElement('tbody', { className: "divide-y divide-brand-100 dark:divide-brand-800"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3397}}
                    , curtains
                      .filter(c => {
                        const q = curtainSearch.toLowerCase();
                        return q === '' || c.title.toLowerCase().includes(q) || c.color.toLowerCase().includes(q) || String(c.id).includes(q);
                      })
                      .map(curtain => (
                        React.createElement('tr', { key: curtain.id, className: "hover:bg-brand-50/50 dark:hover:bg-brand-800/30" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3404}}
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3405}}
                            , React.createElement('img', { src: curtain.image, alt: curtain.title, className: "w-12 h-14 rounded-xl object-cover"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3406}} )
                          )
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3408}}, "#", curtain.id)
                          , React.createElement('td', { className: "p-4 font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3409}}, curtain.title)
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3410}}
                            , React.createElement('span', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3411}}
                              , curtain.type
                            )
                          )
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3415}}, curtain.color)
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3416}}
                            , curtain.price.toLocaleString('fa-IR'), " ت"
                          )
                          , React.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3419}}
                            , React.createElement('div', { className: "flex items-center justify-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3420}}
                              , React.createElement('button', {
                                onClick: () => setEditingCurtain(curtain),
                                className: "p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"      ,
                                title: "ویرایش", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3421}}

                                , React.createElement(Edit3, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3426}} )
                              )
                              , React.createElement('button', {
                                onClick: () => handleDeleteCurtain(curtain.id),
                                className: "p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"      ,
                                title: "حذف", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3428}}

                                , React.createElement(Trash2, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3433}} )
                              )
                            )
                          )
                        )
                      ))
                  )
                )
              )
            )
          )
        )

        /* ==================== TAB 2: ORDERS ==================== */
        , activeTab === 'orders' && (
          React.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3448}}
            , React.createElement('div', { className: "flex flex-col sm:flex-row items-center justify-between gap-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3449}}
              , React.createElement('div', { className: "relative w-full sm:w-80"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3450}}
                , React.createElement('input', {
                  type: "text",
                  placeholder: "جستجو در فاکتورها (خریدار، کد، تلفن)..."     ,
                  value: orderSearch,
                  onChange: (e) => setOrderSearch(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3451}}
                )
                , React.createElement(Search, { className: "w-4 h-4 text-brand-400 absolute right-3.5 top-3"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3458}} )
              )

              , React.createElement('button', {
                onClick: () => setShowAddOrderModal(true),
                className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3461}}

                , React.createElement(Plus, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3465}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3466}}, "ثبت فاکتور سفارش جدید"   )
              )
            )

            , React.createElement('div', { className: "bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3470}}
              , React.createElement('div', { className: "overflow-x-auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3471}}
                , React.createElement('table', { className: "w-full text-xs text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3472}}
                  , React.createElement('thead', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3473}}
                    , React.createElement('tr', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3474}}
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3475}}, "شناسه پیگیری" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3476}}, "خریدار")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3477}}, "مدل پرده" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3478}}, "متراژ")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3479}}, "مبلغ کل" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3480}}, "وضعیت فاکتور" )
                      , React.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3481}}, "عملیات")
                    )
                  )
                  , React.createElement('tbody', { className: "divide-y divide-brand-100 dark:divide-brand-800"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3484}}
                    , orders
                      .filter(o => {
                        const q = orderSearch.toLowerCase();
                        return q === '' || o.fullname.toLowerCase().includes(q) || o.trackingCode.toLowerCase().includes(q);
                      })
                      .map(order => (
                        React.createElement('tr', { key: order.id, className: "hover:bg-brand-50/50 dark:hover:bg-brand-800/30" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3491}}
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3492}}, order.trackingCode)
                          , React.createElement('td', { className: "p-4 font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3493}}
                            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3494}}, order.fullname)
                            , React.createElement('span', { className: "text-[10px] text-brand-400 font-mono"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3495}}, order.phone)
                          )
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3497}}, order.productTitle)
                          , React.createElement('td', { className: "p-4 font-mono" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3498}}, order.totalMeters, " متر" )
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3499}}
                            , order.totalPrice.toLocaleString('fa-IR'), " ت"
                          )
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3502}}
                            , React.createElement('span', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3503}}
                              , order.status
                            )
                          )
                          , React.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3507}}
                            , React.createElement('div', { className: "flex items-center justify-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3508}}
                              , React.createElement('button', {
                                onClick: () => setEditingOrder(order),
                                className: "p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"      ,
                                title: "ویرایش", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3509}}

                                , React.createElement(Edit3, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3514}} )
                              )
                              , React.createElement('button', {
                                onClick: () => handleDeleteOrder(order.id),
                                className: "p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"      ,
                                title: "حذف", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3516}}

                                , React.createElement(Trash2, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3521}} )
                              )
                            )
                          )
                        )
                      ))
                  )
                )
              )
            )
          )
        )

        /* ==================== TAB 3: CUSTOMERS ==================== */
        , activeTab === 'customers' && (
          React.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3536}}
            , React.createElement('div', { className: "flex flex-col sm:flex-row items-center justify-between gap-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3537}}
              , React.createElement('div', { className: "relative w-full sm:w-80"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3538}}
                , React.createElement('input', {
                  type: "text",
                  placeholder: "جستجو در مشتریان (نام، تلفن، آدرس)..."     ,
                  value: customerSearch,
                  onChange: (e) => setCustomerSearch(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3539}}
                )
                , React.createElement(Search, { className: "w-4 h-4 text-brand-400 absolute right-3.5 top-3"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3546}} )
              )

              , React.createElement('button', {
                onClick: () => setShowAddCustomerModal(true),
                className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3549}}

                , React.createElement(UserPlus, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3553}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3554}}, "ثبت پرونده مشتری جدید"   )
              )
            )

            , React.createElement('div', { className: "bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3558}}
              , React.createElement('div', { className: "overflow-x-auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3559}}
                , React.createElement('table', { className: "w-full text-xs text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3560}}
                  , React.createElement('thead', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3561}}
                    , React.createElement('tr', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3562}}
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3563}}, "کد مشتری" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3564}}, "نام کامل" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3565}}, "تلفن همراه" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3566}}, "آدرس پروژه" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3567}}, "سفارشات")
                      , React.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3568}}, "عملیات")
                    )
                  )
                  , React.createElement('tbody', { className: "divide-y divide-brand-100 dark:divide-brand-800"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3571}}
                    , customers
                      .filter(c => {
                        const q = customerSearch.toLowerCase();
                        return q === '' || c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.address.toLowerCase().includes(q);
                      })
                      .map(cust => (
                        React.createElement('tr', { key: cust.id, className: "hover:bg-brand-50/50 dark:hover:bg-brand-800/30" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3578}}
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3579}}, "#", cust.id)
                          , React.createElement('td', { className: "p-4 font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3580}}, cust.name)
                          , React.createElement('td', { className: "p-4 font-mono" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3581}}, cust.phone)
                          , React.createElement('td', { className: "p-4 text-brand-600 dark:text-brand-300 max-w-xs truncate"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3582}}, cust.address)
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3583}}
                            , React.createElement('span', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3584}}
                              , cust.ordersCount, " سفارش"
                            )
                          )
                          , React.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3588}}
                            , React.createElement('div', { className: "flex items-center justify-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3589}}
                              , React.createElement('button', {
                                onClick: () => setEditingCustomer(cust),
                                className: "p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"      ,
                                title: "ویرایش", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3590}}

                                , React.createElement(Edit3, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3595}} )
                              )
                              , React.createElement('button', {
                                onClick: () => handleDeleteCustomer(cust.id),
                                className: "p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"      ,
                                title: "حذف", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3597}}

                                , React.createElement(Trash2, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3602}} )
                              )
                            )
                          )
                        )
                      ))
                  )
                )
              )
            )
          )
        )

        /* ==================== TAB 4: EMPLOYEES (مدیریت کارکنان) ==================== */
        , activeTab === 'employees' && (
          React.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3617}}
            , React.createElement('div', { className: "flex flex-col sm:flex-row items-center justify-between gap-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3618}}
              , React.createElement('div', { className: "relative w-full sm:w-80"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3619}}
                , React.createElement('input', {
                  type: "text",
                  placeholder: "جستجو در کارکنان (نام، سمت، شماره تلفن)..."      ,
                  value: employeeSearch,
                  onChange: (e) => setEmployeeSearch(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3620}}
                )
                , React.createElement(Search, { className: "w-4 h-4 text-brand-400 absolute right-3.5 top-3"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3627}} )
              )

              , React.createElement('button', {
                onClick: () => setShowAddEmployeeModal(true),
                className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3630}}

                , React.createElement(UserPlus, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3634}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3635}}, "افزودن کارمند جدید"  )
              )
            )

            , React.createElement('div', { className: "bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3639}}
              , React.createElement('div', { className: "overflow-x-auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3640}}
                , React.createElement('table', { className: "w-full text-xs text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3641}}
                  , React.createElement('thead', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3642}}
                    , React.createElement('tr', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3643}}
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3644}}, "کد پرسنلی" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3645}}, "نام و نام خانوادگی"   )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3646}}, "سمت شغلی" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3647}}, "حقوق ماهیانه" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3648}}, "شماره تماس" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3649}}, "وضعیت")
                      , React.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3650}}, "عملیات")
                    )
                  )
                  , React.createElement('tbody', { className: "divide-y divide-brand-100 dark:divide-brand-800"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3653}}
                    , employees
                      .filter(e => {
                        const q = employeeSearch.toLowerCase();
                        return q === '' || e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.phone.includes(q);
                      })
                      .map(emp => (
                        React.createElement('tr', { key: emp.id, className: "hover:bg-brand-50/50 dark:hover:bg-brand-800/30" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3660}}
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3661}}, "EMP-#", emp.id)
                          , React.createElement('td', { className: "p-4 font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3662}}
                            , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3663}}, emp.name)
                            , React.createElement('span', { className: "text-[10px] text-brand-400" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3664}}, emp.email)
                          )
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3666}}
                            , React.createElement('span', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3667}}
                              , emp.role
                            )
                          )
                          , React.createElement('td', { className: "p-4 font-mono font-bold text-brand-950 dark:text-white"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3671}}
                            , emp.salary.toLocaleString('fa-IR'), " ت"
                          )
                          , React.createElement('td', { className: "p-4 font-mono" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3674}}, emp.phone)
                          , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3675}}
                            , React.createElement('span', { className: "inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3676}}
                              , React.createElement(CheckCircle, { className: "w-3.5 h-3.5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3677}} )
                              , emp.status
                            )
                          )
                          , React.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3681}}
                            , React.createElement('div', { className: "flex items-center justify-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3682}}
                              , React.createElement('button', {
                                onClick: () => setEditingEmployee(emp),
                                className: "p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"      ,
                                title: "ویرایش", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3683}}

                                , React.createElement(Edit3, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3688}} )
                              )
                              , React.createElement('button', {
                                onClick: () => handleDeleteEmployee(emp.id),
                                className: "p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"      ,
                                title: "حذف", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3690}}

                                , React.createElement(Trash2, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3695}} )
                              )
                            )
                          )
                        )
                      ))
                  )
                )
              )
            )
          )
        )

        /* ==================== TAB 5: FINANCE & PAYMENTS (مدیریت مالی) ==================== */
        , activeTab === 'finance' && (
          React.createElement('div', { className: "space-y-6", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3710}}
            , React.createElement('div', { className: "flex flex-col sm:flex-row items-center justify-between gap-4"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3711}}
              , React.createElement('div', { className: "relative w-full sm:w-80"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3712}}
                , React.createElement('input', {
                  type: "text",
                  placeholder: "جستجو در تراکنش‌ها (شناسه، طرف حساب، نوع)..."      ,
                  value: paymentSearch,
                  onChange: (e) => setPaymentSearch(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"          , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3713}}
                )
                , React.createElement(Search, { className: "w-4 h-4 text-brand-400 absolute right-3.5 top-3"     , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3720}} )
              )

              , React.createElement('button', {
                onClick: () => setShowAddPaymentModal(true),
                className: "w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"                 , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3723}}

                , React.createElement(Plus, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3727}} )
                , React.createElement('span', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3728}}, "ثبت سند مالی / پرداخت جدید"     )
              )
            )

            , React.createElement('div', { className: "bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3732}}
              , React.createElement('div', { className: "overflow-x-auto", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3733}}
                , React.createElement('table', { className: "w-full text-xs text-right"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3734}}
                  , React.createElement('thead', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3735}}
                    , React.createElement('tr', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3736}}
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3737}}, "شناسه سند" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3738}}, "طرف حساب" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3739}}, "نوع تراکنش" )
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3740}}, "مبلغ")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3741}}, "تاریخ")
                      , React.createElement('th', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3742}}, "وضعیت")
                      , React.createElement('th', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3743}}, "عملیات")
                    )
                  )
                  , React.createElement('tbody', { className: "divide-y divide-brand-100 dark:divide-brand-800"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3746}}
                    , payments
                      .filter(p => {
                        const q = paymentSearch.toLowerCase();
                        return q === '' || p.customerName.toLowerCase().includes(q) || p.trackingCode.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
                      })
                      .map(pay => {
                        const isExpense = pay.type.includes('هزینه') || pay.type.includes('حقوق');
                        return (
                          React.createElement('tr', { key: pay.id, className: "hover:bg-brand-50/50 dark:hover:bg-brand-800/30" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3755}}
                            , React.createElement('td', { className: "p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3756}}, pay.trackingCode)
                            , React.createElement('td', { className: "p-4 font-bold text-brand-950 dark:text-white"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3757}}
                              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3758}}, pay.customerName)
                              , React.createElement('span', { className: "text-[10px] text-brand-400" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3759}}, pay.description)
                            )
                            , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3761}}, pay.type)
                            , React.createElement('td', { className: `p-4 font-mono font-bold text-sm ${isExpense ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`, __self: this, __source: {fileName: _jsxFileName, lineNumber: 3762}}
                              , isExpense ? '-' : '+', pay.amount.toLocaleString('fa-IR'), " ت"
                            )
                            , React.createElement('td', { className: "p-4 font-mono text-brand-500 dark:text-brand-400"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3765}}, pay.date)
                            , React.createElement('td', { className: "p-4", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3766}}
                              , React.createElement('span', { className: "bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3767}}
                                , pay.status
                              )
                            )
                            , React.createElement('td', { className: "p-4 text-center" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3771}}
                              , React.createElement('div', { className: "flex items-center justify-center gap-2"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3772}}
                                , React.createElement('button', {
                                  onClick: () => setEditingPayment(pay),
                                  className: "p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"      ,
                                  title: "ویرایش", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3773}}

                                  , React.createElement(Edit3, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3778}} )
                                )
                                , React.createElement('button', {
                                  onClick: () => handleDeletePayment(pay.id),
                                  className: "p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"      ,
                                  title: "حذف", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3780}}

                                  , React.createElement(Trash2, { className: "w-4 h-4" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3785}} )
                                )
                              )
                            )
                          )
                        );
                      })
                  )
                )
              )
            )
          )
        )

      )

      /* ==================== MODAL: ADD EMPLOYEE ==================== */
      , showAddEmployeeModal && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3803}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3804}}
            , React.createElement('button', { onClick: () => setShowAddEmployeeModal(false), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3805}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3806}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3808}}, "افزودن کارمند جدید"  )
            , React.createElement('form', { onSubmit: handleAddEmployee, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3809}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3810}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3811}}, "نام و نام خانوادگی *"    )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  placeholder: "مثال: مهندس رضوانی"  ,
                  value: empName,
                  onChange: e => setEmpName(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3812}}
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3821}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3822}}, "سمت شغلی" )
                , React.createElement('select', {
                  value: empRole,
                  onChange: e => setEmpRole(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3823}}

                  , React.createElement('option', { value: "طراح دکوراسیون" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3828}}, "طراح دکوراسیون و معماری"   )
                  , React.createElement('option', { value: "سرپرست کارگاه دوخت صنعتی"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3829}}, "سرپرست کارگاه دوخت صنعتی"   )
                  , React.createElement('option', { value: "کارشناس اندازه‌گیری لیزری"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3830}}, "کارشناس اندازه‌گیری لیزری و سمپل"    )
                  , React.createElement('option', { value: "نصاب ارشد پرده"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3831}}, "نصاب ارشد پرده‌های برقی و زبرا"     )
                  , React.createElement('option', { value: "مسئول شوروم و فروش"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3832}}, "مسئول شوروم و فروش"   )
                  , React.createElement('option', { value: "حسابدار", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3833}}, "حسابدار مالی" )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3836}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3837}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3838}}, "حقوق ماهیانه (تومان) *"   )
                  , React.createElement('input', {
                    type: "number",
                    required: true,
                    placeholder: "مثال: ۲۲۰۰۰۰۰۰" ,
                    value: empSalary,
                    onChange: e => setEmpSalary(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3839}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3848}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3849}}, "شماره تماس *"  )
                  , React.createElement('input', {
                    type: "tel",
                    required: true,
                    placeholder: "۰۹۱۲...",
                    value: empPhone,
                    onChange: e => setEmpPhone(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3850}}
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3860}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3861}}, "پست الکترونیک" )
                , React.createElement('input', {
                  type: "email",
                  placeholder: "name@jahed.com",
                  value: empEmail,
                  onChange: e => setEmpEmail(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3862}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3870}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3871}}, "ثبت کارمند"

                )
                , React.createElement('button', { type: "button", onClick: () => setShowAddEmployeeModal(false), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3874}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: ADD PAYMENT / FINANCE ==================== */
      , showAddPaymentModal && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3885}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3886}}
            , React.createElement('button', { onClick: () => setShowAddPaymentModal(false), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3887}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3888}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3890}}, "ثبت سند مالی / پرداخت جدید"     )
            , React.createElement('form', { onSubmit: handleAddPayment, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3891}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3892}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3893}}, "طرف حساب / مشتری یا تامین‌کننده *"      )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  placeholder: "مثال: خانم دکتر افشار یا کارخانه بورسا"      ,
                  value: payCustomerName,
                  onChange: e => setPayCustomerName(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3894}}
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3903}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3904}}, "نوع تراکنش" )
                , React.createElement('select', {
                  value: payType,
                  onChange: e => setPayType(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3905}}

                  , React.createElement('option', { value: "دریافتی کارتخوان شوروم"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3910}}, "دریافتی کارتخوان شوروم"  )
                  , React.createElement('option', { value: "چک صیادی بنفش"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3911}}, "چک صیادی بنفش"  )
                  , React.createElement('option', { value: "حواله بانکی پایا"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3912}}, "حواله بانکی پایا"  )
                  , React.createElement('option', { value: "هزینه خرید پارچه و متریال"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3913}}, "هزینه خرید پارچه و متریال"    )
                  , React.createElement('option', { value: "پرداخت حقوق پرسنل"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3914}}, "پرداخت حقوق پرسنل"  )
                  , React.createElement('option', { value: "هزینه جاری کارگاه"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3915}}, "هزینه جاری کارگاه"  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3918}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3919}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3920}}, "مبلغ تراکنش (تومان) *"   )
                  , React.createElement('input', {
                    type: "number",
                    required: true,
                    placeholder: "مثال: ۱۵۰۰۰۰۰۰" ,
                    value: payAmount,
                    onChange: e => setPayAmount(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3921}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3930}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3931}}, "وضعیت پرداخت" )
                  , React.createElement('select', {
                    value: payStatus,
                    onChange: e => setPayStatus(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3932}}

                    , React.createElement('option', { value: "موفق و تسویه‌شده"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3937}}, "موفق و تسویه‌شده"  )
                    , React.createElement('option', { value: "در انتظار وصول چک"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3938}}, "در انتظار وصول چک"   )
                    , React.createElement('option', { value: "پیش‌پرداخت", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3939}}, "پیش‌پرداخت")
                    , React.createElement('option', { value: "معوقه", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3940}}, "معوقه")
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3944}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3945}}, "توضیحات و بابت"  )
                , React.createElement('textarea', {
                  rows: "2",
                  placeholder: "بابت فاکتور شماره فلان یا خرید طاقه پارچه..."       ,
                  value: payDescription,
                  onChange: e => setPayDescription(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3946}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3954}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3955}}, "ثبت سند مالی"

                )
                , React.createElement('button', { type: "button", onClick: () => setShowAddPaymentModal(false), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3958}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: ADD CURTAIN ==================== */
      , showAddCurtainModal && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3969}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3970}}
            , React.createElement('button', { onClick: () => setShowAddCurtainModal(false), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3971}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3972}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3974}}, "افزودن پرده جدید به انبار"    )
            , React.createElement('form', { onSubmit: handleAddCurtain, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3975}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3976}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3977}}, "نام و مدل پرده *"    )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  placeholder: "مثال: پرده مخمل کالیفرنیا طرح رویال"     ,
                  value: newTitle,
                  onChange: e => setNewTitle(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3978}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3987}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 3988}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3989}}, "دسته‌بندی")
                  , React.createElement('select', {
                    value: newType,
                    onChange: e => setNewType(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3990}}

                    , React.createElement('option', { value: "زبرا", __self: this, __source: {fileName: _jsxFileName, lineNumber: 3995}}, "پرده زبرا" )
                    , React.createElement('option', { value: "پارچه ای" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3996}}, "پارچه‌ای و مخمل"  )
                    , React.createElement('option', { value: "کرکره ای" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3997}}, "کرکره چوبی و فلزی"   )
                    , React.createElement('option', { value: "بلک اوت" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 3998}}, "بلک‌اوت و لوردراپه"  )
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4001}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4002}}, "رنگ")
                  , React.createElement('input', {
                    type: "text",
                    placeholder: "طوسی، کرم..." ,
                    value: newColor,
                    onChange: e => setNewColor(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4003}}
                  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4012}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4013}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4014}}, "جنس پارچه" )
                  , React.createElement('input', {
                    type: "text",
                    placeholder: "مخمل ترک، کتان..."  ,
                    value: newMaterial,
                    onChange: e => setNewMaterial(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4015}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4023}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4024}}, "قیمت هر متر (تومان) *"    )
                  , React.createElement('input', {
                    type: "number",
                    required: true,
                    placeholder: "۱۲۰۰۰۰۰",
                    value: newPrice,
                    onChange: e => setNewPrice(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4025}}
                  )
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4035}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4036}}, "افزودن به انبار"

                )
                , React.createElement('button', { type: "button", onClick: () => setShowAddCurtainModal(false), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4039}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: ADD ORDER ==================== */
      , showAddOrderModal && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4050}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4051}}
            , React.createElement('button', { onClick: () => setShowAddOrderModal(false), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4052}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4053}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4055}}, "ثبت فاکتور سفارش جدید"   )
            , React.createElement('form', { onSubmit: handleAddOrder, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4056}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4057}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4058}}, "نام کامل خریدار *"   )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  placeholder: "مثال: مهندس رضوانی"  ,
                  value: orderFullname,
                  onChange: e => setOrderFullname(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4059}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4068}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4069}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4070}}, "شماره تماس *"  )
                  , React.createElement('input', {
                    type: "tel",
                    required: true,
                    placeholder: "۰۹۱۲...",
                    value: orderPhone,
                    onChange: e => setOrderPhone(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4071}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4080}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4081}}, "متراژ پرده (متر)"  )
                  , React.createElement('input', {
                    type: "text",
                    value: orderTotalMeters,
                    onChange: e => setOrderTotalMeters(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4082}}
                  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4090}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4091}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4092}}, "مدل پرده" )
                  , React.createElement('input', {
                    type: "text",
                    value: orderProductTitle,
                    onChange: e => setOrderProductTitle(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4093}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4100}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4101}}, "مبلغ کل فاکتور (تومان)"   )
                  , React.createElement('input', {
                    type: "number",
                    value: orderTotalPrice,
                    onChange: e => setOrderTotalPrice(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4102}}
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4110}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4111}}, "آدرس پروژه" )
                , React.createElement('input', {
                  type: "text",
                  placeholder: "تهران، نیاوران..." ,
                  value: orderAddress,
                  onChange: e => setOrderAddress(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4112}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4120}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4121}}, "ثبت فاکتور"

                )
                , React.createElement('button', { type: "button", onClick: () => setShowAddOrderModal(false), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4124}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: ADD CUSTOMER ==================== */
      , showAddCustomerModal && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4135}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4136}}
            , React.createElement('button', { onClick: () => setShowAddCustomerModal(false), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4137}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4138}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4140}}, "ثبت پرونده مشتری جدید"   )
            , React.createElement('form', { onSubmit: handleAddCustomer, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4141}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4142}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4143}}, "نام و نام خانوادگی خریدار *"     )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  placeholder: "مثال: خانم مهندس صدر"   ,
                  value: custName,
                  onChange: e => setCustName(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4144}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4153}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4154}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4155}}, "شماره تماس *"  )
                  , React.createElement('input', {
                    type: "tel",
                    required: true,
                    placeholder: "۰۹۱۲...",
                    value: custPhone,
                    onChange: e => setCustPhone(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4156}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4165}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4166}}, "پست الکترونیک" )
                  , React.createElement('input', {
                    type: "email",
                    placeholder: "email@gmail.com",
                    value: custEmail,
                    onChange: e => setCustEmail(e.target.value),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4167}}
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4176}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4177}}, "آدرس سکونت / پروژه"   )
                , React.createElement('textarea', {
                  rows: "2",
                  placeholder: "تهران، لواسان، بلوار باستی..."   ,
                  value: custAddress,
                  onChange: e => setCustAddress(e.target.value),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4178}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4186}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4187}}, "ثبت پرونده مشتری"

                )
                , React.createElement('button', { type: "button", onClick: () => setShowAddCustomerModal(false), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4190}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: EDIT CURTAIN ==================== */
      , editingCurtain && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4201}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4202}}
            , React.createElement('button', { onClick: () => setEditingCurtain(null), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4203}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4204}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4206}}, "ویرایش مشخصات پرده (#"   , editingCurtain.id, ")")
            , React.createElement('form', { onSubmit: handleUpdateCurtain, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4207}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4208}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4209}}, "نام و مدل پرده *"    )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  value: editingCurtain.title || '',
                  onChange: e => setEditingCurtain({ ...editingCurtain, title: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4210}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4218}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4219}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4220}}, "دسته‌بندی")
                  , React.createElement('select', {
                    value: editingCurtain.type || 'زبرا',
                    onChange: e => setEditingCurtain({ ...editingCurtain, type: e.target.value, category: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4221}}

                    , React.createElement('option', { value: "زبرا", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4226}}, "پرده زبرا" )
                    , React.createElement('option', { value: "پارچه ای" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4227}}, "پارچه‌ای و مخمل"  )
                    , React.createElement('option', { value: "کرکره ای" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4228}}, "کرکره چوبی و فلزی"   )
                    , React.createElement('option', { value: "بلک اوت" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4229}}, "بلک‌اوت و لوردراپه"  )
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4232}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4233}}, "رنگ")
                  , React.createElement('input', {
                    type: "text",
                    value: editingCurtain.color || '',
                    onChange: e => setEditingCurtain({ ...editingCurtain, color: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4234}}
                  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4242}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4243}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4244}}, "جنس پارچه" )
                  , React.createElement('input', {
                    type: "text",
                    value: editingCurtain.material || '',
                    onChange: e => setEditingCurtain({ ...editingCurtain, material: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4245}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4252}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4253}}, "قیمت هر متر (تومان) *"    )
                  , React.createElement('input', {
                    type: "number",
                    required: true,
                    value: editingCurtain.price || 0,
                    onChange: e => setEditingCurtain({ ...editingCurtain, price: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4254}}
                  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4263}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4264}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4265}}, "ابعاد استاندارد" )
                  , React.createElement('input', {
                    type: "text",
                    value: editingCurtain.dimensions || '',
                    onChange: e => setEditingCurtain({ ...editingCurtain, dimensions: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4266}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4273}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4274}}, "برچسب تخفیف" )
                  , React.createElement('input', {
                    type: "text",
                    value: editingCurtain.discount || '',
                    onChange: e => setEditingCurtain({ ...editingCurtain, discount: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4275}}
                  )
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4283}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4284}}, "ذخیره تغییرات پرده"

                )
                , React.createElement('button', { type: "button", onClick: () => setEditingCurtain(null), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4287}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: EDIT ORDER ==================== */
      , editingOrder && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4298}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4299}}
            , React.createElement('button', { onClick: () => setEditingOrder(null), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4300}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4301}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4303}}, "ویرایش فاکتور سفارش ("   , editingOrder.trackingCode, ")")
            , React.createElement('form', { onSubmit: handleUpdateOrder, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4304}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4305}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4306}}, "نام کامل خریدار *"   )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  value: editingOrder.fullname || '',
                  onChange: e => setEditingOrder({ ...editingOrder, fullname: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4307}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4315}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4316}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4317}}, "شماره تماس *"  )
                  , React.createElement('input', {
                    type: "tel",
                    required: true,
                    value: editingOrder.phone || '',
                    onChange: e => setEditingOrder({ ...editingOrder, phone: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4318}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4326}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4327}}, "متراژ (متر)" )
                  , React.createElement('input', {
                    type: "text",
                    value: editingOrder.totalMeters || '',
                    onChange: e => setEditingOrder({ ...editingOrder, totalMeters: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4328}}
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4336}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4337}}, "مدل پرده" )
                , React.createElement('input', {
                  type: "text",
                  value: editingOrder.productTitle || '',
                  onChange: e => setEditingOrder({ ...editingOrder, productTitle: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4338}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4345}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4346}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4347}}, "مبلغ کل (تومان)"  )
                  , React.createElement('input', {
                    type: "number",
                    value: editingOrder.totalPrice || 0,
                    onChange: e => setEditingOrder({ ...editingOrder, totalPrice: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4348}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4355}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4356}}, "وضعیت سفارش" )
                  , React.createElement('select', {
                    value: editingOrder.status || 'در انتظار تایید',
                    onChange: e => setEditingOrder({ ...editingOrder, status: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4357}}

                    , React.createElement('option', { value: "در انتظار تایید"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4362}}, "در انتظار تایید"  )
                    , React.createElement('option', { value: "هماهنگ شده (اعزام کارشناس)"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4363}}, "هماهنگ شده (اعزام کارشناس)"   )
                    , React.createElement('option', { value: "در حال دوخت"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4364}}, "در حال دوخت"  )
                    , React.createElement('option', { value: "آماده نصب" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4365}}, "آماده نصب" )
                    , React.createElement('option', { value: "تکمیل شده" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4366}}, "تکمیل شده" )
                    , React.createElement('option', { value: "لغو شده" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4367}}, "لغو شده" )
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4371}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4372}}, "آدرس پروژه" )
                , React.createElement('input', {
                  type: "text",
                  value: editingOrder.address || '',
                  onChange: e => setEditingOrder({ ...editingOrder, address: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4373}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4380}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4381}}, "ذخیره تغییرات سفارش"

                )
                , React.createElement('button', { type: "button", onClick: () => setEditingOrder(null), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4384}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: EDIT CUSTOMER ==================== */
      , editingCustomer && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4395}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4396}}
            , React.createElement('button', { onClick: () => setEditingCustomer(null), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4397}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4398}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4400}}, "ویرایش پرونده مشتری (#"   , editingCustomer.id, ")")
            , React.createElement('form', { onSubmit: handleUpdateCustomer, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4401}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4402}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4403}}, "نام و نام خانوادگی خریدار *"     )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  value: editingCustomer.name || '',
                  onChange: e => setEditingCustomer({ ...editingCustomer, name: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4404}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4412}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4413}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4414}}, "شماره تماس *"  )
                  , React.createElement('input', {
                    type: "tel",
                    required: true,
                    value: editingCustomer.phone || '',
                    onChange: e => setEditingCustomer({ ...editingCustomer, phone: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4415}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4423}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4424}}, "تعداد سفارشات" )
                  , React.createElement('input', {
                    type: "number",
                    value: editingCustomer.ordersCount || 0,
                    onChange: e => setEditingCustomer({ ...editingCustomer, ordersCount: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4425}}
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4433}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4434}}, "پست الکترونیک" )
                , React.createElement('input', {
                  type: "email",
                  value: editingCustomer.email || '',
                  onChange: e => setEditingCustomer({ ...editingCustomer, email: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4435}}
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4442}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4443}}, "آدرس سکونت / پروژه"   )
                , React.createElement('textarea', {
                  rows: "2",
                  value: editingCustomer.address || '',
                  onChange: e => setEditingCustomer({ ...editingCustomer, address: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4444}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4451}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4452}}, "ذخیره تغییرات مشتری"

                )
                , React.createElement('button', { type: "button", onClick: () => setEditingCustomer(null), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4455}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: EDIT EMPLOYEE ==================== */
      , editingEmployee && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4466}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4467}}
            , React.createElement('button', { onClick: () => setEditingEmployee(null), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4468}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4469}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4471}}, "ویرایش اطلاعات کارمند (EMP-#"   , editingEmployee.id, ")")
            , React.createElement('form', { onSubmit: handleUpdateEmployee, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4472}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4473}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4474}}, "نام و نام خانوادگی *"    )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  value: editingEmployee.name || '',
                  onChange: e => setEditingEmployee({ ...editingEmployee, name: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4475}}
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4483}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4484}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4485}}, "سمت شغلی" )
                  , React.createElement('select', {
                    value: editingEmployee.role || 'طراح دکوراسیون',
                    onChange: e => setEditingEmployee({ ...editingEmployee, role: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4486}}

                    , React.createElement('option', { value: "طراح دکوراسیون و معماری"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4491}}, "طراح دکوراسیون و معماری"   )
                    , React.createElement('option', { value: "طراح دکوراسیون" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4492}}, "طراح دکوراسیون" )
                    , React.createElement('option', { value: "سرپرست کارگاه دوخت صنعتی"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4493}}, "سرپرست کارگاه دوخت صنعتی"   )
                    , React.createElement('option', { value: "کارشناس اندازه‌گیری لیزری"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4494}}, "کارشناس اندازه‌گیری لیزری"  )
                    , React.createElement('option', { value: "نصاب ارشد پرده"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4495}}, "نصاب ارشد پرده"  )
                    , React.createElement('option', { value: "مسئول شوروم و فروش"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4496}}, "مسئول شوروم و فروش"   )
                    , React.createElement('option', { value: "حسابدار", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4497}}, "حسابدار مالی" )
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4500}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4501}}, "وضعیت همکاری" )
                  , React.createElement('select', {
                    value: editingEmployee.status || 'فعال',
                    onChange: e => setEditingEmployee({ ...editingEmployee, status: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4502}}

                    , React.createElement('option', { value: "فعال", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4507}}, "فعال")
                    , React.createElement('option', { value: "مرخصی", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4508}}, "مرخصی")
                    , React.createElement('option', { value: "غیرفعال", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4509}}, "غیرفعال")
                  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4513}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4514}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4515}}, "حقوق ماهیانه (تومان) *"   )
                  , React.createElement('input', {
                    type: "number",
                    required: true,
                    value: editingEmployee.salary || 0,
                    onChange: e => setEditingEmployee({ ...editingEmployee, salary: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4516}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4524}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4525}}, "شماره تماس *"  )
                  , React.createElement('input', {
                    type: "tel",
                    required: true,
                    value: editingEmployee.phone || '',
                    onChange: e => setEditingEmployee({ ...editingEmployee, phone: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4526}}
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4535}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4536}}, "پست الکترونیک" )
                , React.createElement('input', {
                  type: "email",
                  value: editingEmployee.email || '',
                  onChange: e => setEditingEmployee({ ...editingEmployee, email: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4537}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4544}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4545}}, "ذخیره تغییرات پرسنل"

                )
                , React.createElement('button', { type: "button", onClick: () => setEditingEmployee(null), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4548}}, "انصراف"

                )
              )
            )
          )
        )
      )

      /* ==================== MODAL: EDIT PAYMENT / FINANCE ==================== */
      , editingPayment && (
        React.createElement('div', { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4559}}
          , React.createElement('div', { className: "bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4560}}
            , React.createElement('button', { onClick: () => setEditingPayment(null), className: "absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white"       , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4561}}
              , React.createElement(X, { className: "w-5 h-5" , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4562}} )
            )
            , React.createElement('h3', { className: "text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4564}}, "ویرایش سند مالی ("   , editingPayment.trackingCode, ")")
            , React.createElement('form', { onSubmit: handleUpdatePayment, className: "space-y-3 text-xs sm:text-sm"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4565}}
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4566}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4567}}, "طرف حساب / مشتری یا تامین‌کننده *"      )
                , React.createElement('input', {
                  type: "text",
                  required: true,
                  value: editingPayment.customerName || '',
                  onChange: e => setEditingPayment({ ...editingPayment, customerName: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4568}}
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4576}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4577}}, "نوع تراکنش" )
                , React.createElement('select', {
                  value: editingPayment.type || 'دریافتی کارتخوان شوروم',
                  onChange: e => setEditingPayment({ ...editingPayment, type: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4578}}

                  , React.createElement('option', { value: "دریافتی کارتخوان شوروم"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4583}}, "دریافتی کارتخوان شوروم"  )
                  , React.createElement('option', { value: "چک صیادی بنفش"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4584}}, "چک صیادی بنفش"  )
                  , React.createElement('option', { value: "حواله بانکی پایا"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4585}}, "حواله بانکی پایا"  )
                  , React.createElement('option', { value: "هزینه خرید پارچه و متریال"    , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4586}}, "هزینه خرید پارچه و متریال"    )
                  , React.createElement('option', { value: "پرداخت حقوق پرسنل"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4587}}, "پرداخت حقوق پرسنل"  )
                  , React.createElement('option', { value: "هزینه جاری کارگاه"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4588}}, "هزینه جاری کارگاه"  )
                )
              )
              , React.createElement('div', { className: "grid grid-cols-2 gap-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4591}}
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4592}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4593}}, "مبلغ تراکنش (تومان) *"   )
                  , React.createElement('input', {
                    type: "number",
                    required: true,
                    value: editingPayment.amount || 0,
                    onChange: e => setEditingPayment({ ...editingPayment, amount: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4594}}
                  )
                )
                , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4602}}
                  , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4603}}, "وضعیت پرداخت" )
                  , React.createElement('select', {
                    value: editingPayment.status || 'موفق و تسویه‌شده',
                    onChange: e => setEditingPayment({ ...editingPayment, status: e.target.value }),
                    className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4604}}

                    , React.createElement('option', { value: "موفق و تسویه‌شده"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4609}}, "موفق و تسویه‌شده"  )
                    , React.createElement('option', { value: "در انتظار وصول چک"   , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4610}}, "در انتظار وصول چک"   )
                    , React.createElement('option', { value: "پیش‌پرداخت", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4611}}, "پیش‌پرداخت")
                    , React.createElement('option', { value: "معوقه", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4612}}, "معوقه")
                  )
                )
              )
              , React.createElement('div', {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4616}}
                , React.createElement('label', { className: "block font-bold mb-1"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4617}}, "توضیحات و بابت"  )
                , React.createElement('textarea', {
                  rows: "2",
                  value: editingPayment.description || '',
                  onChange: e => setEditingPayment({ ...editingPayment, description: e.target.value }),
                  className: "w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"        , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4618}}
                )
              )
              , React.createElement('div', { className: "flex gap-2 pt-3"  , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4625}}
                , React.createElement('button', { type: "submit", className: "flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4626}}, "ذخیره تغییرات سند"

                )
                , React.createElement('button', { type: "button", onClick: () => setEditingPayment(null), className: "px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white"      , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4629}}, "انصراف"

                )
              )
            )
          )
        )
      )

    )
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
    React.createElement('div', { className: "min-h-screen flex flex-col font-sans bg-[#F8FAF9] dark:bg-[#0B2017] text-[#18231C] dark:text-slate-100 transition-colors duration-300"         , __self: this, __source: {fileName: _jsxFileName, lineNumber: 4841}}

      /* Fixed Luxury Glass Navigation */
      , React.createElement(Navbar, {
        currentView: currentView,
        setCurrentView: (view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        darkMode: darkMode,
        setDarkMode: setDarkMode,
        isAdmin: isAdmin,
        setIsAdmin: setIsAdmin,
        onOpenLogin: () => setLoginModalOpen(true),
        searchQuery: searchQuery,
        setSearchQuery: setSearchQuery, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4844}}
      )

      /* Main View Router */
      , React.createElement('main', { className: "flex-1", __self: this, __source: {fileName: _jsxFileName, lineNumber: 4860}}

        /* VIEW 1: HOME PAGE (صفحه اصلی با ۳ محصول و دکمه موارد بیشتر) */
        , currentView === 'home' && (
          React.createElement(React.Fragment, null
            , React.createElement(Hero, {
              onExploreClick: () => {
                setCurrentView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              },
              onRequestConsultation: () => {
                setOrderModalData({ product: curtains[0], color: 'سبز زمردی' });
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4865}}
            )

            , React.createElement(CategoryBanners, { onSelectCategory: handleSelectBannerCategory, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4875}} )

            , React.createElement(SpecialOffers, {
              curtains: curtains,
              onSelectProduct: handleSelectProduct, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4877}}
            )

            /* Featured 3 Products Row with "مشاهده همه محصولات / موارد بیشتر" */
            , React.createElement(FeaturedHomeProducts, {
              curtains: curtains,
              onSelectProduct: handleSelectProduct,
              onNavigateProducts: () => {
                setCurrentView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4883}}
            )

            , React.createElement(WhyUs, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4892}} )

            , React.createElement(ReviewsAndGallery, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4894}} )

            , React.createElement(FaqSection, {__self: this, __source: {fileName: _jsxFileName, lineNumber: 4896}} )
          )
        )

        /* VIEW 2: DEDICATED PRODUCTS CATALOG PAGE (صفحه کاتالوگ جامع محصولات) */
        , currentView === 'products' && (
          React.createElement(ProductsPage, {
            curtains: curtains,
            onSelectProduct: handleSelectProduct,
            onNavigateHome: () => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            initialCategory: activeCatalogCategory, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4902}}
          )
        )

        /* VIEW 3: ABOUT US PAGE (صفحه درباره ما) */
        , currentView === 'about' && (
          React.createElement(AboutPage, {
            onNavigateHome: () => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            onNavigateProducts: () => {
              setCurrentView('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            onOpenContact: () => {
              setCurrentView('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4915}}
          )
        )

        /* VIEW 4: CONTACT US PAGE (صفحه تماس با ما) */
        , currentView === 'contact' && (
          React.createElement(ContactPage, {
            onNavigateHome: () => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            onOpenConsultationModal: () => {
              setOrderModalData({ product: curtains[0], color: 'سبز زمردی' });
            }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4933}}
          )
        )

        /* VIEW 5: SINGLE PRODUCT PAGE (صفحه تک محصول) */
        , currentView === 'product' && selectedProduct && (
          React.createElement(ProductDetail, {
            product: selectedProduct,
            onBack: () => {
              setCurrentView('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            onOpenOrderModal: (data) => setOrderModalData(data),
            relatedProducts: curtains.filter(c => c.id !== selectedProduct.id && c.category === selectedProduct.category),
            onSelectProduct: handleSelectProduct, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4946}}
          )
        )

        /* VIEW 6: ADMIN MANAGEMENT PANEL (پنل مدیریت پرده‌سرای جاهد) */
        , currentView === 'admin' && isAdmin && (
          React.createElement(AdminPanel, {
            curtains: curtains,
            setCurtains: setCurtains,
            orders: orders,
            setOrders: setOrders,
            customers: customers,
            setCustomers: setCustomers,
            employees: employees,
            setEmployees: setEmployees,
            payments: payments,
            setPayments: setPayments,
            onBackToStore: () => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            },
            onLogout: handleLogout, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4960}}
          )
        )

      )

      /* Luxury Footer (visible on public views) */
      , currentView !== 'admin' && (
        React.createElement(Footer, {
          onOpenLogin: () => setLoginModalOpen(true),
          isAdmin: isAdmin,
          onSwitchToAdmin: () => setCurrentView('admin'),
          onNavigateView: (view) => {
            setCurrentView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4983}}
        )
      )

      /* Order & Consultation Modal */
      , orderModalData && (
        React.createElement(OrderModal, {
          orderData: orderModalData,
          onClose: () => setOrderModalData(null),
          onSubmitOrder: (newOrder) => {
            setOrders([ { id: Date.now(), ...newOrder, status: 'در انتظار تایید' }, ...orders ]);
          }, __self: this, __source: {fileName: _jsxFileName, lineNumber: 4996}}
        )
      )

      /* Admin Password Login Modal */
      , React.createElement(LoginModal, {
        isOpen: loginModalOpen,
        onClose: () => setLoginModalOpen(false),
        onLoginSuccess: handleLoginSuccess, __self: this, __source: {fileName: _jsxFileName, lineNumber: 5006}}
      )

    )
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
