import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, MessageSquare, ArrowLeft, Ruler } from 'lucide-react';

export default function ContactPage({ onNavigateHome, onOpenConsultationModal }) {
  const [formData, setFormData] = useState({
    fullname: '',
    phone: '',
    subject: 'مشاوره و اندازه‌گیری رایگان',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullname || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <div className="py-8 sm:py-14 max-w-7xl mx-auto px-4 sm:px-8 text-right">
      
      {/* Top Breadcrumb */}
      <div className="flex items-center justify-between pb-6 mb-10 border-b border-brand-200 dark:border-brand-800">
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
          <span className="text-brand-950 dark:text-white font-bold">تماس با پرده‌سرای جاهد</span>
        </div>
      </div>

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-900/60 text-[#113123] dark:text-[#C8E3D7] px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3">
          <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>مشاوره تخصصی، پاسخگویی سریع و اندازه‌گیری رایگان در محل</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-950 dark:text-white leading-tight mb-4">
          ارتباط با کارشناسان پرده‌سرای جاهد
        </h1>
        <p className="text-sm sm:text-base text-brand-600 dark:text-brand-300 font-light leading-relaxed">
          مشتاق شنیدن صدای گرم شما هستیم. جهت اعزام رایگان کارشناس اندازه‌گیری همراه با کالیته پارچه‌ها، استعلام قیمت یا هرگونه پرسش با ما تماس بگیرید.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
        
        {/* Right Column: Contact Information & Showroom */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-[#113123] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            <h3 className="text-xl font-black text-white border-b border-white/15 pb-4">
              اطلاعات دفتر مرکزی و شوروم
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">آدرس شوروم مرکزی:</span>
                  <p className="text-[#C8E3D7] leading-relaxed">تهران، بلوار نیاوران، نبش خیابان یاسر، پلاک ۱۱۴، گالری پرده‌سرای جاهد</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">شماره‌های تماس مستقیم:</span>
                  <p className="text-[#C8E3D7] font-mono" dir="ltr">۰۲۱ - ۲۲۰۰ ۳۳۴۴</p>
                  <p className="text-[#C8E3D7] font-mono" dir="ltr">۰۹۱۲ - ۱۱۱ ۲۲۳۳ (پشتیبانی و واتساپ)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">ساعات کاری شوروم:</span>
                  <p className="text-[#C8E3D7]">شنبه تا پنج‌شنبه: ۹:۰۰ الی ۲۱:۰۰ یکسره</p>
                  <p className="text-[11px] text-[#C8E3D7]/70 mt-0.5">جمعه‌ها و ایام تعطیل با هماهنگی تلفنی قبلی</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <span className="block font-bold text-white mb-0.5">پست الکترونیک:</span>
                  <p className="text-[#C8E3D7] font-mono">info@jahed-curtains.ir</p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15">
              <button
                onClick={onOpenConsultationModal}
                className="w-full bg-white hover:bg-[#EAF3EE] text-[#113123] font-bold py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <Ruler className="w-4 h-4" />
                <span>درخواست فوری اندازه‌گیری در محل</span>
              </button>
            </div>
          </div>

          {/* Quick Support Pill Card */}
          <div className="bg-[#EAF3EE] dark:bg-brand-900/50 p-5 rounded-3xl text-right">
            <span className="block font-bold text-brand-950 dark:text-white text-sm mb-1">
              آیا نیاز به مشاوره فوری تلفنی دارید؟
            </span>
            <p className="text-xs text-brand-600 dark:text-brand-300 mb-3 leading-relaxed">
              کارشناسان ما هم‌اکنون آماده پاسخگویی به سوالات شما در خصوص مدل‌ها و تخمین هزینه متراژ هستند.
            </p>
            <a
              href="tel:02122003344"
              className="inline-flex items-center gap-2 bg-[#113123] text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>تماس مستقیم: ۲۲۰۰۳۳۴۴-۰۲۱</span>
            </a>
          </div>

        </div>

        {/* Left Column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="bg-white dark:bg-brand-900/40 p-6 sm:p-10 rounded-3xl shadow-md text-right">
            
            <h3 className="text-xl font-black text-brand-950 dark:text-white mb-2">
              ارسال پیام یا درخواست مشاوره
            </h3>
            <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-300 mb-6 font-light">
              فرم زیر را تکمیل نمایید تا کارشناسان ما حداکثر ظرف ۲ ساعت کاری با شما تماس بگیرند.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: دکتر رضایی"
                      value={formData.fullname}
                      onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                      className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                      شماره تماس همراه *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                    موضوع درخواست
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  >
                    <option value="مشاوره و اندازه‌گیری رایگان">مشاوره و اندازه‌گیری رایگان در محل با متر لیزری</option>
                    <option value="استعلام قیمت پروژه‌ای">استعلام قیمت برای پروژه‌های ویلایی یا ساختمانی</option>
                    <option value="همکاری در دکوراسیون">همکاری با معماران و طراحان دکوراسیون داخلی</option>
                    <option value="پیگیری سفارش">پیگیری وضعیت فاکتور و دوخت</option>
                    <option value="سایر موارد">سایر پیشنهادات و سوالات</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-brand-800 dark:text-brand-200 mb-1">
                    متن پیام یا توضیحات پنجره‌ها و ابعاد
                  </label>
                  <textarea
                    rows="4"
                    placeholder="هرگونه جزییات از مدل پرده مورد نظر، تعداد پنجره یا محدوده سکونت خود را مرقوم فرمایید..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900/60 rounded-xl px-4 py-2.5 text-brand-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>ثبت و ارسال پیام به پرده‌سرای جاهد</span>
                </button>

              </form>
            ) : (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-black text-brand-950 dark:text-white">
                  پیام شما با موفقیت دریافت شد!
                </h4>
                <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-300 font-light max-w-sm mx-auto leading-relaxed">
                  با تشکر از شما جناب/سرکار <strong>{formData.fullname}</strong> گرامی. کارشناسان ما به زودی با شماره <strong>{formData.phone}</strong> جهت هماهنگی با شما تماس خواهند گرفت.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ fullname: '', phone: '', subject: 'مشاوره و اندازه‌گیری رایگان', message: '' }); }}
                  className="bg-[#EAF3EE] text-[#113123] text-xs font-bold px-6 py-2 rounded-full"
                >
                  ارسال پیام جدید
                </button>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
