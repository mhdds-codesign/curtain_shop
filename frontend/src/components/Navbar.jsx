import React from 'react';
import { Search, Lock, Moon, Sun, Menu, X } from 'lucide-react';

export default function Navbar({ 
  currentView, 
  setCurrentView, 
  darkMode, 
  setDarkMode, 
  isAdmin, 
  onOpenLogin,
  searchQuery,
  setSearchQuery
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNavClick = (view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-3 sm:top-4 z-50 px-3 sm:px-6 transition-all duration-300 pointer-events-auto">
      <div className="max-w-7xl mx-auto">
        {/* Floating Rounded Sticky Navbar */}
        <nav className="bg-[#113123]/90 backdrop-blur-md text-white rounded-2xl sm:rounded-full px-4 sm:px-6 py-2.5 sm:py-3 shadow-2xl flex items-center justify-between gap-3">
          
          {/* Right: Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white shadow-md">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                <path d="M4 8h16" />
                <path d="M4 14h16" />
                <path d="M9 3v18" />
                <path d="M15 3v18" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white">پرده‌سرای جاهد</span>
                <span className="text-[10px] bg-white/15 text-[#C8E3D7] px-2.5 py-0.5 rounded-full font-bold">تاسیس ۱۳۸۹</span>
              </div>
              <p className="text-[11px] text-[#C8E3D7] font-light hidden sm:block">طراحی و دوخت صنعتی لوکس‌ترین پرده‌های ساختمانی</p>
            </div>
          </div>

          {/* Center: Desktop Navigation Links */}
          <ul className="hidden lg:flex items-center gap-5 text-sm font-medium text-white/90">
            <li>
              <button 
                onClick={() => handleNavClick('home')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'home' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                صفحه اصلی
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('products')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'products' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                کاتالوگ محصولات
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('about')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'about' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                درباره ما
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('contact')} 
                className={`transition-colors hover:text-emerald-300 py-1 ${currentView === 'contact' ? 'text-white font-bold bg-white/15 px-3 py-1 rounded-full' : ''}`}
              >
                تماس با ما
              </button>
            </li>
          </ul>

          {/* Left: Actions (Search, Theme Toggle, Admin) */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Search Bar Input (Desktop) */}
            <div className="relative hidden md:block w-40 lg:w-48">
              <input
                type="text"
                placeholder="جستجوی پرده..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (currentView !== 'products' && currentView !== 'home') {
                    setCurrentView('products');
                  }
                }}
                className="w-full bg-black/20 rounded-full py-1.5 pr-8 pl-3 text-xs text-white placeholder-white/50 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-all"
              />
              <Search className="w-3.5 h-3.5 text-emerald-300 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              title={darkMode ? "حالت روشن" : "حالت شب"}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all shadow-sm"
            >
              {darkMode ? <Sun className="w-4 h-4 text-emerald-300" /> : <Moon className="w-4 h-4 text-white" />}
            </button>

            {/* Admin Management Button */}
            {isAdmin ? (
              <button
                onClick={() => setCurrentView(currentView === 'admin' ? 'home' : 'admin')}
                className="flex items-center gap-1.5 bg-white text-[#113123] hover:bg-[#EAF3EE] font-bold text-xs px-4 py-2 rounded-full shadow-md transition-all"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{currentView === 'admin' ? 'مشاهده فروشگاه' : 'ورود به پنل مدیریت'}</span>
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white text-xs px-4 py-2 rounded-full transition-all"
              >
                <Lock className="w-3.5 h-3.5 text-emerald-300" />
                <span>ورود مدیریت</span>
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 p-4 bg-[#113123]/95 backdrop-blur-md text-white rounded-2xl shadow-xl space-y-2 text-right">
            <div className="relative mb-3">
              <input
                type="text"
                placeholder="جستجوی مدل پرده..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/20 rounded-full py-2 pr-9 pl-4 text-sm text-white focus:outline-none"
              />
              <Search className="w-4 h-4 text-emerald-300 absolute right-3 top-2.5" />
            </div>
            <ul className="space-y-1.5 text-sm font-medium">
              <li>
                <button
                  onClick={() => handleNavClick('home')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  صفحه اصلی
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('products')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  کاتالوگ محصولات پرده
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('about')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  درباره پرده‌سرای جاهد
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full text-right px-3 py-2 rounded-lg hover:bg-white/10 text-white"
                >
                  تماس با ما
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
