import React from 'react';
import { Phone, MapPin, Clock, Mail, Lock, ShieldCheck } from 'lucide-react';

export default function Footer({ onOpenLogin, isAdmin, onSwitchToAdmin, onNavigateView }) {
  return (
    <footer className="bg-[#0B1E15] text-white pt-16 pb-8 border-t border-brand-800 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-brand-800/80">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white">
                <ShieldCheck className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="text-xl font-black text-white">پرده‌سرای جاهد</span>
            </div>
            <p className="text-xs text-[#C8E3D7] leading-relaxed font-light">
              مرجع تخصصی طراحی، دوخت صنعتی و اجرای لوکس‌ترین پرده‌های ساختمانی، اداری و تجاری از سال ۱۳۸۹. تأمین‌کننده مستقیم مرغوب‌ترین منسوجات ترک و اروپایی.
            </p>
            <div className="text-xs text-[#C8E3D7] font-semibold pt-1">
              دارای مجوز رسمی از اتحادیه صنف تزیینات و پرده‌فروشان
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-[#C8E3D7]">
              <li>
                <button onClick={() => onNavigateView && onNavigateView('home')} className="hover:text-white transition-colors">
                  صفحه اصلی
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateView && onNavigateView('products')} className="hover:text-white transition-colors">
                  کاتالوگ جامع پرده‌ها
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateView && onNavigateView('about')} className="hover:text-white transition-colors">
                  درباره پرده‌سرای جاهد
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateView && onNavigateView('contact')} className="hover:text-white transition-colors">
                  تماس با ما و مشاوره حضوری
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Showroom */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">ارتباط با ما</h4>
            <ul className="space-y-2.5 text-xs text-[#C8E3D7]">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span dir="ltr">021 - 2200 3344</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-300 shrink-0" />
                <span dir="ltr">0912 - 111 2233</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>info@jahed-curtains.ir</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                <span>تهران، بلوار نیاوران، نبش خیابان یاسر، پلاک ۱۱۴</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Working Hours & Staff Portal */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white">ساعات کاری و مدیریت</h4>
            <p className="text-xs text-[#C8E3D7] flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>شنبه تا پنج‌شنبه: ۹:۰۰ الی ۲۱:۰۰</span>
            </p>
            <p className="text-[11px] text-brand-300/60 font-light">
              جمعه‌ها و ایام تعطیل با هماهنگی قبلی تلفنی
            </p>
            
            <div className="pt-2">
              <span className="text-xs text-brand-300/70 block mb-2">ورود پرسنل و کارشناسان:</span>
              {isAdmin ? (
                <button
                  onClick={onSwitchToAdmin}
                  className="inline-flex items-center gap-2 bg-white text-[#113123] hover:bg-[#EAF3EE] text-xs px-4 py-2 rounded-xl transition-all font-bold shadow-md"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>ورود به پنل مدیریت پرده‌سرا</span>
                </button>
              ) : (
                <button
                  onClick={onOpenLogin}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white hover:text-[#113123] text-white text-xs px-4 py-2 rounded-xl transition-all font-bold"
                >
                  <Lock className="w-3.5 h-3.5 text-emerald-300" />
                  <span>ورود مدیریت</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Footer Bottom Copyright */}
        <div className="pt-6 text-center text-xs text-brand-400/60 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© ۱۴۰۴ تمامی حقوق محفوظ و متعلق به گالری تخصصی پرده‌سرای جاهد است.</p>
          <p className="text-[11px]">طراحی مدرن بر اساس استانداردهای بین‌المللی دکوراسیون و معماری</p>
        </div>

      </div>
    </footer>
  );
}
