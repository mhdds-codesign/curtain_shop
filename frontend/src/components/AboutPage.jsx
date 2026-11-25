import React from 'react';
import { Award, Users, ShieldCheck, Sparkles, CheckCircle2, History, ArrowLeft, HeartHandshake, Eye } from 'lucide-react';

export default function AboutPage({ onNavigateHome, onNavigateProducts, onOpenContact }) {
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
