import React from 'react';
import ProductCard from './ProductCard';
import { Filter } from 'lucide-react';

export default function ProductGrid({ 
  curtains, 
  onSelectProduct, 
  searchQuery, 
  setSearchQuery,
  selectedCategory,
  setSelectedCategory
}) {
  const categories = [
    { id: 'all', label: 'همه مدل‌ها' },
    { id: 'زبرا', label: 'پرده زبرا مدرن' },
    { id: 'پارچه ای', label: 'مخمل و کتان سلطنتی' },
    { id: 'کرکره ای', label: 'کرکره چوبی و فلزی' },
    { id: 'غیره', label: 'بلک‌اوت و لوردراپه' }
  ];

  // Filtering
  const filteredCurtains = curtains.filter(curtain => {
    const matchesCat = selectedCategory === 'all' || curtain.type.includes(selectedCategory) || curtain.category.includes(selectedCategory);
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = query === '' || 
      curtain.title.toLowerCase().includes(query) ||
      curtain.color.toLowerCase().includes(query) ||
      curtain.material.toLowerCase().includes(query) ||
      String(curtain.id).includes(query);
    return matchesCat && matchesSearch;
  });

  return (
    <section id="products-section" className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-8">
      
      {/* Section Heading & Category Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-1.5 text-right">
          <div className="flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs sm:text-sm font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2F6C52] dark:bg-[#C8E3D7]"></span>
            <span>کاتالوگ انحصاری و بروز</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-brand-950 dark:text-white">
            مجموعه لوکس پرده‌های جاهد
          </h2>
          <p className="text-xs sm:text-sm text-brand-600/80 dark:text-[#C8E3D7]/70 font-light">
            طراحی شده با استانداردهای مدرن، دوخت دقیق صنعتی و بهترین پارچه‌های ترک و ایتالیایی
          </p>
        </div>

        {/* Category Pills - No border on colored background */}
        <div className="flex flex-wrap items-center gap-2 bg-[#EAF3EE] dark:bg-[#113123]/80 p-1.5 rounded-full shadow-sm self-start md:self-auto">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#113123] text-white dark:bg-white dark:text-[#113123] shadow-md scale-105'
                  : 'text-[#113123] dark:text-[#C8E3D7] hover:text-black dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Arched Window Cards */}
      {filteredCurtains.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {filteredCurtains.map(curtain => (
            <ProductCard
              key={curtain.id}
              curtain={curtain}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-brand-900/20 rounded-3xl p-8 shadow-sm">
          <Filter className="w-12 h-12 text-brand-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-brand-950 dark:text-white mb-1">محصولی با این مشخصات یافت نشد!</h3>
          <p className="text-xs text-brand-600 dark:text-brand-400 mb-4">لطفاً عبارت جستجو را تغییر دهید یا فیلتر دسته‌بندی را روی همه مدل‌ها بگذارید.</p>
          <button 
            onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
            className="bg-[#113123] text-white text-xs px-5 py-2.5 rounded-full font-bold hover:bg-[#1B4D36] transition-colors"
          >
            نمایش تمامی محصولات
          </button>
        </div>
      )}

    </section>
  );
}
