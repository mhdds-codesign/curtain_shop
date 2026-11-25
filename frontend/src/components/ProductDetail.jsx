import React, { useState } from 'react';
import { ArrowRight, Star, Ruler, Calculator, ShieldCheck, Truck, RefreshCw, Sparkles, Check, PhoneCall, Share2 } from 'lucide-react';

export default function ProductDetail({ 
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
