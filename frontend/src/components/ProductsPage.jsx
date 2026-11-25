import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { Filter, Search, ArrowLeft, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export default function ProductsPage({ 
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
