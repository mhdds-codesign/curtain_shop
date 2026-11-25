import React from 'react';
import { ArrowLeft, Layers, Sparkles } from 'lucide-react';

export default function CategoryBanners({ onSelectCategory }) {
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
