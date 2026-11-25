import React from 'react';
import ProductCard from './ProductCard';
import { ArrowLeft, Sparkles, Layers } from 'lucide-react';

export default function FeaturedHomeProducts({ curtains, onSelectProduct, onNavigateProducts }) {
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
