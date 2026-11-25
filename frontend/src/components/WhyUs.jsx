import React from 'react';
import { Award, Ruler, Scissors, Sparkles } from 'lucide-react';

export default function WhyUs() {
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
