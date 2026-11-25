import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryBanners from './components/CategoryBanners';
import SpecialOffers from './components/SpecialOffers';
import FeaturedHomeProducts from './components/FeaturedHomeProducts';
import ProductsPage from './components/ProductsPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import ProductDetail from './components/ProductDetail';
import WhyUs from './components/WhyUs';
import ReviewsAndGallery from './components/ReviewsAndGallery';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import LoginModal from './components/LoginModal';
import AdminPanel from './components/AdminPanel';
import { initialCurtains } from './data/curtains';
import { initialEmployees, initialPayments } from './data/initialData';

const defaultOrders = [
  {
    id: 1,
    trackingCode: 'ORD-849201',
    fullname: 'مهندس علیرضا سهرابی',
    phone: '09121112233',
    address: 'لواسان، بلوار باستی',
    productTitle: 'پرده مخمل کالیفرنیا شانل سوپرسافت رویال',
    totalMeters: '10',
    totalPrice: 28500000,
    date: '۱۴۰۴/۰۸/۲۲',
    status: 'در حال دوخت'
  },
  {
    id: 2,
    trackingCode: 'ORD-521948',
    fullname: 'خانم دکتر مریم افشار',
    phone: '09123334455',
    address: 'نیاوران، خیابان یاسر، برج مروارید',
    productTitle: 'پرده زبرا طرح ژاکارد نقره‌ای',
    totalMeters: '6.5',
    totalPrice: 10725000,
    date: '۱۴۰۴/۰۸/۲۴',
    status: 'هماهنگ شده (اعزام کارشناس)'
  },
  {
    id: 3,
    trackingCode: 'ORD-719302',
    fullname: 'حمید کاظمی',
    phone: '09128889900',
    address: 'هتل بین‌المللی آریا، فرشته',
    productTitle: 'پرده بلک‌اوت ۱۰۰٪ عایق صوتی و حرارتی',
    totalMeters: '35',
    totalPrice: 34300000,
    date: '۱۴۰۴/۰۸/۲۵',
    status: 'تکمیل شده'
  }
];

const defaultCustomers = [
  {
    id: 1,
    name: "مهندس علیرضا سهرابی",
    phone: "09121112233",
    email: "sohrabi@gmail.com",
    address: "تهران، لواسان، بلوار باستی، کوچه یاس",
    ordersCount: 4,
    joinDate: "۱۴۰۳/۰۴/۱۵"
  },
  {
    id: 2,
    name: "خانم دکتر مریم افشار",
    phone: "09123334455",
    email: "afshar@yahoo.com",
    address: "تهران، نیاوران، خیابان یاسر، برج مروارید",
    ordersCount: 2,
    joinDate: "۱۴۰۳/۰۶/۲۰"
  },
  {
    id: 3,
    name: "حمید کاظمی (هتل آریا)",
    phone: "09128889900",
    email: "kazemi@aryahotel.ir",
    address: "تهران، خیابان فرشته، هتل آریا",
    ordersCount: 1,
    joinDate: "۱۴۰۳/۰۸/۱۰"
  }
];

const loadStoredArray = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {}
  return fallback;
};

export default function App() {
  // Navigation View: 'home' | 'products' | 'about' | 'contact' | 'product' | 'admin'
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCatalogCategory, setActiveCatalogCategory] = useState('all');

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('jahed_curtains_dark');
      return saved ? JSON.parse(saved) : false;
    } catch (e) {
      return false;
    }
  });

  // Admin Authentication
  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('jahed_admin_auth') === 'true';
  });

  // Modals
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [orderModalData, setOrderModalData] = useState(null);

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  // Persistent States (saved automatically to localStorage so edits/deletes survive refresh)
  const [curtains, setCurtains] = useState(() => loadStoredArray('jahed_curtains_v1', initialCurtains));
  const [orders, setOrders] = useState(() => loadStoredArray('jahed_orders_v1', defaultOrders));
  const [customers, setCustomers] = useState(() => loadStoredArray('jahed_customers_v1', defaultCustomers));
  const [employees, setEmployees] = useState(() => loadStoredArray('jahed_employees_v1', initialEmployees));
  const [payments, setPayments] = useState(() => loadStoredArray('jahed_payments_v1', initialPayments));

  React.useEffect(() => {
    try { localStorage.setItem('jahed_curtains_v1', JSON.stringify(curtains)); } catch (e) {}
  }, [curtains]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_orders_v1', JSON.stringify(orders)); } catch (e) {}
  }, [orders]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_customers_v1', JSON.stringify(customers)); } catch (e) {}
  }, [customers]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_employees_v1', JSON.stringify(employees)); } catch (e) {}
  }, [employees]);

  React.useEffect(() => {
    try { localStorage.setItem('jahed_payments_v1', JSON.stringify(payments)); } catch (e) {}
  }, [payments]);

  // Apply dark mode class to html document
  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('jahed_curtains_dark', JSON.stringify(darkMode));
  }, [darkMode]);

  // Handle Login Success
  const handleLoginSuccess = () => {
    setIsAdmin(true);
    sessionStorage.setItem('jahed_admin_auth', 'true');
    setCurrentView('admin');
  };

  // Handle Logout
  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('jahed_admin_auth');
    setCurrentView('home');
  };

  // Select Product to view details
  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Category select from banners
  const handleSelectBannerCategory = (type) => {
    if (type === 'under') {
      setActiveCatalogCategory('پارچه ای');
    } else {
      setActiveCatalogCategory('زبرا');
    }
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAF9] dark:bg-[#0B2017] text-[#18231C] dark:text-slate-100 transition-colors duration-300">
      
      {/* Fixed Luxury Glass Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        onOpenLogin={() => setLoginModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main View Router */}
      <main className="flex-1">
        
        {/* VIEW 1: HOME PAGE (صفحه اصلی با ۳ محصول و دکمه موارد بیشتر) */}
        {currentView === 'home' && (
          <>
            <Hero
              onExploreClick={() => {
                setCurrentView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onRequestConsultation={() => {
                setOrderModalData({ product: curtains[0], color: 'سبز زمردی' });
              }}
            />

            <CategoryBanners onSelectCategory={handleSelectBannerCategory} />

            <SpecialOffers
              curtains={curtains}
              onSelectProduct={handleSelectProduct}
            />

            {/* Featured 3 Products Row with "مشاهده همه محصولات / موارد بیشتر" */}
            <FeaturedHomeProducts
              curtains={curtains}
              onSelectProduct={handleSelectProduct}
              onNavigateProducts={() => {
                setCurrentView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            <WhyUs />

            <ReviewsAndGallery />

            <FaqSection />
          </>
        )}

        {/* VIEW 2: DEDICATED PRODUCTS CATALOG PAGE (صفحه کاتالوگ جامع محصولات) */}
        {currentView === 'products' && (
          <ProductsPage
            curtains={curtains}
            onSelectProduct={handleSelectProduct}
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            initialCategory={activeCatalogCategory}
          />
        )}

        {/* VIEW 3: ABOUT US PAGE (صفحه درباره ما) */}
        {currentView === 'about' && (
          <AboutPage
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateProducts={() => {
              setCurrentView('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenContact={() => {
              setCurrentView('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 4: CONTACT US PAGE (صفحه تماس با ما) */}
        {currentView === 'contact' && (
          <ContactPage
            onNavigateHome={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenConsultationModal={() => {
              setOrderModalData({ product: curtains[0], color: 'سبز زمردی' });
            }}
          />
        )}

        {/* VIEW 5: SINGLE PRODUCT PAGE (صفحه تک محصول) */}
        {currentView === 'product' && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={() => {
              setCurrentView('products');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenOrderModal={(data) => setOrderModalData(data)}
            relatedProducts={curtains.filter(c => c.id !== selectedProduct.id && c.category === selectedProduct.category)}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {/* VIEW 6: ADMIN MANAGEMENT PANEL (پنل مدیریت پرده‌سرای جاهد) */}
        {currentView === 'admin' && isAdmin && (
          <AdminPanel
            curtains={curtains}
            setCurtains={setCurtains}
            orders={orders}
            setOrders={setOrders}
            customers={customers}
            setCustomers={setCustomers}
            employees={employees}
            setEmployees={setEmployees}
            payments={payments}
            setPayments={setPayments}
            onBackToStore={() => {
              setCurrentView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onLogout={handleLogout}
          />
        )}

      </main>

      {/* Luxury Footer (visible on public views) */}
      {currentView !== 'admin' && (
        <Footer
          onOpenLogin={() => setLoginModalOpen(true)}
          isAdmin={isAdmin}
          onSwitchToAdmin={() => setCurrentView('admin')}
          onNavigateView={(view) => {
            setCurrentView(view);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Order & Consultation Modal */}
      {orderModalData && (
        <OrderModal
          orderData={orderModalData}
          onClose={() => setOrderModalData(null)}
          onSubmitOrder={(newOrder) => {
            setOrders([ { id: Date.now(), ...newOrder, status: 'در انتظار تایید' }, ...orders ]);
          }}
        />
      )}

      {/* Admin Password Login Modal */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
