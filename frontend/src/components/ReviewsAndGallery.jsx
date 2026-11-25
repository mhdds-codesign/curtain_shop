import React from 'react';
import { Star, Quote, Image as ImageIcon } from 'lucide-react';

export default function ReviewsAndGallery() {
  const reviews = [
    {
      name: "مهندس علیرضا سهرابی",
      role: "طراح و معمار داخلی",
      rating: 5,
      comment: "برای پروژه‌های ویلایی لواسان همیشه از پرده‌سرای جاهد استفاده می‌کنم. کیفیت پارچه‌های مخمل و دقت میلی‌متری دوخت پلیسه‌ها واقعاً بی‌نظیر و قابل مقایسه با برندهای اروپایی است.",
      project: "پروژه ویلای تریپلکس لواسان"
    },
    {
      name: "خانم دکتر مریم افشار",
      role: "مشتری مسکونی",
      rating: 5,
      comment: "اندازه‌گیری پرده‌ها کاملاً رایگان در منزل ما با متر لیزری انجام شد و سمپل‌ها رو از نزدیک دیدیم. پرده‌های زبرا و حریر سالن پذیرایی ظرف ۴ روز کاری آماده و نصب شد.",
      project: "واحد مسکونی برج مروارید"
    },
    {
      name: "حمید کاظمی",
      role: "مدیر هتل آریا",
      rating: 5,
      comment: "تجهیز ۸۰ پنجره هتل با پرده‌های بلک‌اوت و لوردراپه جاهد انجام گرفت. مسدودسازی کامل نور و عایق‌بندی صوتی عالی اتاق‌ها باعث رضایت صددرصدی مهمانان شده است.",
      project: "هتل بین‌المللی ۴ ستاره"
    }
  ];

  const galleryImages = [
    { src: "./images/curtains/gallery-1.jpg", title: "پرده زبرا و حریر مدرن", location: "سالن نشیمن زعفرانیه" },
    { src: "./images/curtains/gallery-2.jpg", title: "مخمل کتان زمردی نئوکلاسیک", location: "ویلای شهرک غرب" },
    { src: "./images/curtains/gallery-3.jpg", title: "مخمل کالیفرنیا شانل رویال", location: "پنت‌هاوس فرمانیه" },
    { src: "./images/curtains/gallery-4.jpg", title: "حریر الگانت و دانتل دست‌دوز", location: "پروژه پاسداران" }
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
      
      {/* Customer Testimonials Section */}
      <div>
        <div className="text-right mb-8">
          <div className="inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs font-bold mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>اعتماد مشتریان سرمایه ماست</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
            رضایت خریداران و طراحان
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-white dark:bg-brand-900/40 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all text-right flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-brand-300 dark:text-brand-700" />
                </div>

                <p className="text-xs sm:text-sm text-brand-700 dark:text-[#C8E3D7] leading-relaxed font-light">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-brand-100 dark:border-brand-800/60 flex items-center justify-between">
                <div>
                  <span className="block text-sm font-bold text-brand-950 dark:text-white">{rev.name}</span>
                  <span className="text-[11px] text-brand-500 dark:text-brand-400">{rev.role}</span>
                </div>
                <span className="text-[10px] bg-[#EAF3EE] dark:bg-brand-950 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-medium">
                  {rev.project}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Gallery Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="text-right">
            <div className="inline-flex items-center gap-2 text-[#2F6C52] dark:text-[#C8E3D7] text-xs font-bold mb-1">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>پروژه‌های اجرا شده</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
              گالری نمونه‌کارهای پرده‌سرا
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {galleryImages.map((g, idx) => (
            <div key={idx} className="group relative h-64 rounded-3xl overflow-hidden shadow-md">
              <img src={g.src} alt={g.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4 text-right text-white">
                <span className="text-xs font-bold text-white">{g.title}</span>
                <span className="text-[10px] text-[#C8E3D7]">{g.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
