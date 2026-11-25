import React, { useState, useEffect } from 'react';
import { Timer, ArrowLeft, Flame } from 'lucide-react';

export default function SpecialOffers({ curtains, onSelectProduct }) {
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
