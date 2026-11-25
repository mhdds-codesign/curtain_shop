import React from 'react';
import { Eye, Ruler, Star } from 'lucide-react';

export default function ProductCard({ curtain, onSelect }) {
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
