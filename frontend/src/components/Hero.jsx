import React from 'react';
import { ArrowLeft, Sparkles, Ruler, CheckCircle } from 'lucide-react';

export default function Hero({ onExploreClick, onRequestConsultation }) {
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
