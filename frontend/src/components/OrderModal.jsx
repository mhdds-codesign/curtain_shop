import React, { useState } from 'react';
import { X, CheckCircle, Ruler, Send } from 'lucide-react';

export default function OrderModal({ orderData, onClose, onSubmitOrder }) {
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [trackingCode, setTrackingCode] = useState('');

  const product = orderData?.product;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullname || !phone) return;

    const code = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setTrackingCode(code);

    if (onSubmitOrder) {
      onSubmitOrder({
        trackingCode: code,
        fullname,
        phone,
        address,
        notes,
        productTitle: product?.title || 'پرده سفارشی',
        productId: product?.id,
        color: orderData?.color || product?.color,
        totalMeters: orderData?.totalMeters || '3',
        totalPrice: orderData?.totalPrice || product?.price || 0,
        date: new Date().toLocaleDateString('fa-IR')
      });
    }

    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-brand-950 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative text-right">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 text-brand-400 hover:text-brand-900 dark:hover:text-white p-1 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-brand-100 dark:border-brand-800">
              <div className="w-9 h-9 rounded-xl bg-[#113123]/10 text-emerald-600 flex items-center justify-center">
                <Ruler className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-brand-950 dark:text-white">
                  ثبت سفارش و اعزام رایگان کارشناس
                </h3>
                <span className="text-xs text-brand-500 dark:text-brand-400">اندازه‌گیری با متر لیزری و ارائه سمپل پارچه</span>
              </div>
            </div>

            {/* Selected Product Summary Card - No borders on colored backgrounds */}
            {product && (
              <div className="bg-[#EAF3EE] dark:bg-brand-900/40 p-3.5 rounded-2xl flex items-center gap-3 mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 text-xs">
                  <span className="font-bold text-brand-950 dark:text-white block line-clamp-1">{product.title}</span>
                  <span className="text-brand-600 dark:text-brand-300 block mt-0.5">
                    رنگ: {orderData?.color || product.color} • متراژ برآوردی: {orderData?.totalMeters || '۳'} متر
                  </span>
                  <span className="text-brand-900 dark:text-emerald-300 font-black mt-1 block">
                    مبلغ تخمینی: {((orderData?.totalPrice || product.price)).toLocaleString('fa-IR')} تومان
                  </span>
                </div>
              </div>
            )}

            {/* Inquiry Form */}
            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  نام و نام خانوادگی خریدار *
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندس رضوانی"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  شماره تماس همراه (جهت هماهنگی ساعت حضور کارشناس) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  آدرس و منطقه سکونت
                </label>
                <input
                  type="text"
                  placeholder="مثال: تهران، نیاوران، خیابان یاسر..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div>
                <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                  توضیحات تکمیلی (ارتفاع سقف، تعداد پنجره یا مدل دوخت دلخواه)
                </label>
                <textarea
                  rows="2"
                  placeholder="هرگونه یادداشت یا درخواست خاصی دارید اینجا بنویسید..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-xl px-3.5 py-2 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>تأیید و ارسال درخواست مشاوره</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            
            <h3 className="text-xl font-black text-brand-950 dark:text-white">
              درخواست شما با موفقیت ثبت شد!
            </h3>

            <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-300 font-light max-w-sm mx-auto leading-relaxed">
              با تشکر از شما جناب/سرکار <strong>{fullname}</strong> عزیز. کارشناس ارشد پرده‌سرای جاهد ظرف حداکثر ۲ ساعت کاری جهت هماهنگی ساعت حضور در محل با شما تماس خواهد گرفت.
            </p>

            <div className="bg-[#EAF3EE] dark:bg-brand-900/80 p-3 rounded-2xl inline-block text-xs font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">
              کد پیگیری درخواست: {trackingCode}
            </div>

            <div className="pt-4">
              <button
                onClick={onClose}
                className="bg-[#113123] dark:bg-white text-white dark:text-[#113123] text-xs font-bold px-6 py-2.5 rounded-full"
              >
                متوجه شدم و بستن
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
