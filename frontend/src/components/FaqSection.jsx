import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "آیا خدمات مشاوره و اندازه‌گیری با متر لیزری واقعاً رایگان است؟",
      a: "بله، در سراسر شهر تهران و استان، کارشناس متخصص ما همراه با کالیته و آلبوم کامل پارچه‌ها در محل شما حاضر شده، اندازه‌گیری دقیق پنجره‌ها را با متر لیزری انجام داده و پیش‌فاکتور شفاف صادر می‌کند؛ بدون آنکه الزامی به ثبت نهایی سفارش باشد."
    },
    {
      q: "مدت زمان آماده‌سازی، دوخت و نصب پرده‌ها چقدر است؟",
      a: "برای پرده‌های زبرا، کرکره‌ای و شیدهای اداری بین ۳ الی ۴ روز کاری، و برای پرده‌های پارچه‌ای و مخمل سلطنتی با آستردوزی بین ۵ الی ۷ روز کاری زمان نیاز است. امکان دوخت فوری ظرف ۴۸ ساعت با هماهنگی کارگاه نیز فراهم می‌باشد."
    },
    {
      q: "شرایط ضمانت‌نامه ۲ ساله کتبی شامل چه مواردی می‌شود؟",
      a: "کلیه محصولات دارای ۲ سال ضمانت کتبی شرکتی هستند که شامل ثبات رنگ پارچه در برابر شستشو، کیفیت و عدم پارگی دوخت، سلامت کلیه گیربکس‌ها و ریل‌های آلومینیومی و موتورهای برقی است و در صورت بروز هرگونه اشکال، تعمیر یا تعویض رایگان انجام می‌پذیرد."
    },
    {
      q: "آیا امکان پرداخت اقساطی برای منازل و هتل‌ها وجود دارد؟",
      a: "بله، برای رفاه حال مشتریان گرامی، تا ۵۰ درصد مبلغ فاکتور به صورت اقساطی طی ۲ تا ۴ فقره چک صیادی بنفش بدون کارمزد قابل پرداخت است."
    }
  ];

  return (
    <section id="faq-section" className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-8 text-right">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 bg-[#EAF3EE] dark:bg-brand-900 text-[#113123] dark:text-[#C8E3D7] px-3.5 py-1 rounded-full text-xs font-bold mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>پاسخ به ابهامات متداول</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">
          سوالات متداول مشتریان
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx}
              className="bg-white dark:bg-brand-900/40 rounded-2xl overflow-hidden transition-all shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full p-5 text-right flex items-center justify-between font-bold text-sm sm:text-base text-brand-950 dark:text-white hover:text-emerald-700 dark:hover:text-[#C8E3D7] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-brand-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-600 dark:text-[#C8E3D7]' : ''}`} />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-700 dark:text-[#C8E3D7] font-light leading-relaxed border-t border-brand-100 dark:border-brand-800/60">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
