import React, { useState } from 'react';
import { 
  Package, ShoppingCart, Users, DollarSign, Plus, Trash2, Edit3, 
  Search, ArrowRight, CheckCircle, Clock, AlertCircle, LogOut, X, 
  UserPlus, UserCheck, Briefcase, CreditCard, TrendingUp, TrendingDown,
  FileText, Calendar, Phone, Mail, MapPin, Shield
} from 'lucide-react';

export default function AdminPanel({ 
  curtains = [], 
  setCurtains, 
  orders = [], 
  setOrders, 
  customers = [],
  setCustomers,
  employees = [],
  setEmployees,
  payments = [],
  setPayments,
  onBackToStore, 
  onLogout 
}) {
  const [activeTab, setActiveTab] = useState('curtains'); // 'curtains' | 'orders' | 'customers' | 'employees' | 'finance'

  // ===================== CURTAINS STATE & CRUD =====================
  const [curtainSearch, setCurtainSearch] = useState('');
  const [showAddCurtainModal, setShowAddCurtainModal] = useState(false);
  const [editingCurtain, setEditingCurtain] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState('زبرا');
  const [newColor, setNewColor] = useState('');
  const [newMaterial, setNewMaterial] = useState('');
  const [newDimensions, setNewDimensions] = useState('۳ × ۲.۸ متر');
  const [newPrice, setNewPrice] = useState('');
  const [newDiscount, setNewDiscount] = useState('۱۵٪ تخفیف');

  const handleAddCurtain = (e) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;

    const newId = curtains.length > 0 ? Math.max(...curtains.map(c => c.id)) + 1 : 101;
    const item = {
      id: newId,
      title: newTitle,
      category: newType,
      type: newType,
      color: newColor || 'طوسی نقره‌ای',
      colorHex: '#9E9E9E',
      material: newMaterial || 'پارچه ترک باکیفیت',
      dimensions: newDimensions || '۳ × ۲.۸ متر',
      price: parseInt(newPrice) || 1200000,
      oldPrice: Math.round((parseInt(newPrice) || 1200000) * 1.15),
      discount: newDiscount,
      image: './images/curtains/hero-arch.jpg',
      gallery: ['./images/curtains/hero-arch.jpg'],
      description: `مدل ${newTitle} اضافه شده به انبار و کاتالوگ فروشگاه.`,
      features: ['تولید جدید ۲۰۲۶', 'ضمانت کتبی ۲ ساله', 'کیفیت عالی'],
      rating: 5.0,
      reviewsCount: 1,
      inStock: true,
      specs: { 'عرض': '۳ متر', 'کشور': 'ترکیه' }
    };

    setCurtains([item, ...curtains]);
    setShowAddCurtainModal(false);
    setNewTitle('');
    setNewColor('');
    setNewMaterial('');
    setNewPrice('');
  };

  const handleUpdateCurtain = (e) => {
    e.preventDefault();
    if (!editingCurtain || !editingCurtain.title) return;
    const priceNum = parseInt(editingCurtain.price) || 1200000;
    const updated = {
      ...editingCurtain,
      price: priceNum,
      oldPrice: Math.round(priceNum * 1.15),
      category: editingCurtain.type || editingCurtain.category
    };
    setCurtains(curtains.map(c => c.id === updated.id ? updated : c));
    setEditingCurtain(null);
  };

  const handleDeleteCurtain = (id) => {
    if (window.confirm(`آیا از حذف پرده کد #${id} از کاتالوگ و انبار اطمینان دارید؟`)) {
      setCurtains(curtains.filter(c => c.id !== id));
    }
  };

  // ===================== ORDERS STATE & CRUD =====================
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [showAddOrderModal, setShowAddOrderModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  const [orderFullname, setOrderFullname] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const [orderProductTitle, setOrderProductTitle] = useState(curtains[0]?.title || 'پرده زبرا طرح ژاکارد');
  const [orderTotalMeters, setOrderTotalMeters] = useState('5');
  const [orderTotalPrice, setOrderTotalPrice] = useState('8500000');
  const [orderStatus, setOrderStatus] = useState('در انتظار تایید');

  const handleAddOrder = (e) => {
    e.preventDefault();
    if (!orderFullname || !orderPhone) return;

    const newId = orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1;
    const newOrder = {
      id: newId,
      trackingCode: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      fullname: orderFullname,
      phone: orderPhone,
      address: orderAddress || 'تهران',
      productTitle: orderProductTitle,
      totalMeters: orderTotalMeters || '5',
      totalPrice: parseInt(orderTotalPrice) || 8500000,
      date: new Date().toLocaleDateString('fa-IR'),
      status: orderStatus
    };

    setOrders([newOrder, ...orders]);
    setShowAddOrderModal(false);
    setOrderFullname('');
    setOrderPhone('');
    setOrderAddress('');
    setOrderTotalPrice('');
  };

  const handleUpdateOrder = (e) => {
    e.preventDefault();
    if (!editingOrder) return;
    const updated = {
      ...editingOrder,
      totalPrice: parseInt(editingOrder.totalPrice) || 0
    };
    setOrders(orders.map(o => o.id === updated.id ? updated : o));
    setEditingOrder(null);
  };

  const handleDeleteOrder = (id) => {
    if (window.confirm(`آیا از حذف فاکتور سفارش کد #${id} اطمینان دارید؟`)) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  // ===================== CUSTOMERS STATE & CRUD =====================
  const [customerSearch, setCustomerSearch] = useState('');
  const [showAddCustomerModal, setShowAddCustomerModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custAddress, setCustAddress] = useState('');

  const handleAddCustomer = (e) => {
    e.preventDefault();
    if (!custName || !custPhone) return;

    const newId = customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1;
    const newCust = {
      id: newId,
      name: custName,
      phone: custPhone,
      email: custEmail || `${custPhone}@customer.com`,
      address: custAddress || 'تهران',
      ordersCount: 1,
      joinDate: new Date().toLocaleDateString('fa-IR')
    };

    setCustomers([newCust, ...customers]);
    setShowAddCustomerModal(false);
    setCustName('');
    setCustPhone('');
    setCustEmail('');
    setCustAddress('');
  };

  const handleUpdateCustomer = (e) => {
    e.preventDefault();
    if (!editingCustomer) return;
    const updated = {
      ...editingCustomer,
      ordersCount: parseInt(editingCustomer.ordersCount) || 0
    };
    setCustomers(customers.map(c => c.id === updated.id ? updated : c));
    setEditingCustomer(null);
  };

  const handleDeleteCustomer = (id) => {
    if (window.confirm(`آیا از حذف پرونده این مشتری اطمینان دارید؟`)) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  // ===================== EMPLOYEES STATE & CRUD (مدیریت کارکنان) =====================
  const [employeeSearch, setEmployeeSearch] = useState('');
  const [showAddEmployeeModal, setShowAddEmployeeModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [empName, setEmpName] = useState('');
  const [empRole, setEmpRole] = useState('طراح دکوراسیون');
  const [empSalary, setEmpSalary] = useState('');
  const [empPhone, setEmpPhone] = useState('');
  const [empEmail, setEmpEmail] = useState('');
  const [empStatus, setEmpStatus] = useState('فعال');

  const handleAddEmployee = (e) => {
    e.preventDefault();
    if (!empName || !empPhone) return;

    const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
    const newEmp = {
      id: newId,
      name: empName,
      role: empRole,
      salary: parseInt(empSalary) || 20000000,
      phone: empPhone,
      email: empEmail || `${empPhone}@jahed.com`,
      status: empStatus,
      hireDate: new Date().toLocaleDateString('fa-IR')
    };

    setEmployees([newEmp, ...employees]);
    setShowAddEmployeeModal(false);
    setEmpName('');
    setEmpSalary('');
    setEmpPhone('');
    setEmpEmail('');
  };

  const handleUpdateEmployee = (e) => {
    e.preventDefault();
    if (!editingEmployee) return;
    const updated = {
      ...editingEmployee,
      salary: parseInt(editingEmployee.salary) || 0
    };
    setEmployees(employees.map(emp => emp.id === updated.id ? updated : emp));
    setEditingEmployee(null);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm(`آیا از حذف پرونده این کارمند اطمینان دارید؟`)) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  // ===================== PAYMENTS & FINANCE STATE & CRUD (مدیریت مالی) =====================
  const [paymentSearch, setPaymentSearch] = useState('');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('all');
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);

  const [payCustomerName, setPayCustomerName] = useState('');
  const [payType, setPayType] = useState('دریافتی کارتخوان شوروم');
  const [payAmount, setPayAmount] = useState('');
  const [payStatus, setPayStatus] = useState('موفق و تسویه‌شده');
  const [payDescription, setPayDescription] = useState('');

  const handleAddPayment = (e) => {
    e.preventDefault();
    if (!payCustomerName || !payAmount) return;

    const newId = payments.length > 0 ? Math.max(...payments.map(p => p.id)) + 1 : 1;
    const newPay = {
      id: newId,
      trackingCode: 'PAY-' + Math.floor(100000 + Math.random() * 900000),
      customerName: payCustomerName,
      type: payType,
      amount: parseInt(payAmount) || 1000000,
      date: new Date().toLocaleDateString('fa-IR'),
      status: payStatus,
      description: payDescription || 'ثبت تراکنش حسابداری'
    };

    setPayments([newPay, ...payments]);
    setShowAddPaymentModal(false);
    setPayCustomerName('');
    setPayAmount('');
    setPayDescription('');
  };

  const handleUpdatePayment = (e) => {
    e.preventDefault();
    if (!editingPayment) return;
    const updated = {
      ...editingPayment,
      amount: parseInt(editingPayment.amount) || 0
    };
    setPayments(payments.map(p => p.id === updated.id ? updated : p));
    setEditingPayment(null);
  };

  const handleDeletePayment = (id) => {
    if (window.confirm(`آیا از حذف این سند مالی اطمینان دارید؟`)) {
      setPayments(payments.filter(p => p.id !== id));
    }
  };

  // Calculations
  const totalRevenue = orders.reduce((acc, o) => acc + (parseInt(o.totalPrice) || 0), 0);
  const totalSalaries = employees.reduce((acc, e) => acc + (parseInt(e.salary) || 0), 0);
  const totalIncomePayments = payments
    .filter(p => !p.type.includes('هزینه'))
    .reduce((acc, p) => acc + (parseInt(p.amount) || 0), 0);

  return (
    <div className="min-h-screen bg-brand-50/50 dark:bg-brand-950 text-brand-950 dark:text-white p-4 sm:p-8 text-right">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Bar */}
        <div className="bg-white dark:bg-brand-900/60 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#113123] text-white flex items-center justify-center font-bold">
              <Briefcase className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-brand-950 dark:text-white">
                پنل مدیریت جامع پرده‌سرای جاهد
              </h1>
              <p className="text-xs text-brand-500 dark:text-brand-400">
                مدیریت انبار، سفارشات، مشتریان، پرسنل کارگاه و حسابداری مالی
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToStore}
              className="inline-flex items-center gap-2 bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-white text-xs font-bold px-4 py-2.5 rounded-2xl hover:brightness-105 transition-all"
            >
              <ArrowRight className="w-4 h-4" />
              <span>مشاهده فروشگاه</span>
            </button>
            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold px-4 py-2.5 rounded-2xl transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>
        </div>

        {/* Analytics Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">انبار پرده‌ها</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{curtains.length}</span>
            <span className="text-[11px] text-emerald-600 block mt-1">مدل فعال کاتالوگ</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">سفارشات ثبت‌شده</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{orders.length}</span>
            <span className="text-[11px] text-amber-500 block mt-1">فاکتور در جریان</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">باشگاه مشتریان</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{customers.length}</span>
            <span className="text-[11px] text-emerald-600 block mt-1">خریدار حقیقی و حقوقی</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">پرسنل و خیاطان</span>
            <span className="text-2xl sm:text-3xl font-black text-brand-950 dark:text-white">{employees.length}</span>
            <span className="text-[11px] text-emerald-600 block mt-1">استادکار و کارشناس</span>
          </div>

          <div className="bg-white dark:bg-brand-900/30 p-4 sm:p-5 rounded-3xl shadow-sm col-span-2 lg:col-span-1">
            <span className="text-xs text-brand-500 dark:text-brand-400 font-bold block mb-1">مجموع گردش مالی</span>
            <span className="text-lg sm:text-xl font-black text-[#113123] dark:text-emerald-300" dir="ltr">
              {(totalIncomePayments / 1000000).toFixed(1)} M
            </span>
            <span className="text-[11px] text-brand-500 dark:text-brand-400 block mt-1">تومان دریافتی</span>
          </div>
        </div>

        {/* 5 Tab Controls */}
        <div className="flex items-center gap-2 pb-2 overflow-x-auto">
          {[
            { id: 'curtains', label: 'مدیریت انبار پرده‌ها', icon: Package, count: curtains.length },
            { id: 'orders', label: 'مدیریت سفارشات و فاکتورها', icon: ShoppingCart, count: orders.length },
            { id: 'customers', label: 'دفتر مشتریان', icon: Users, count: customers.length },
            { id: 'employees', label: 'مدیریت کارکنان و پرسنل', icon: UserCheck, count: employees.length },
            { id: 'finance', label: 'مدیریت مالی و تراکنش‌ها', icon: DollarSign, count: payments.length }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#113123] dark:bg-white text-white dark:text-[#113123] shadow-md'
                    : 'bg-[#EAF3EE] dark:bg-brand-900/40 text-brand-700 dark:text-brand-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                  activeTab === tab.id
                    ? 'bg-white/20 text-white dark:bg-black/20 dark:text-[#113123]'
                    : 'bg-white/60 dark:bg-brand-800 text-brand-700 dark:text-white'
                }`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ==================== TAB 1: CURTAINS ==================== */}
        {activeTab === 'curtains' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در انبار (نام، رنگ، کد، جنس)..."
                  value={curtainSearch}
                  onChange={(e) => setCurtainSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddCurtainModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>افزودن پرده جدید به انبار</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">تصویر</th>
                      <th className="p-4">کد</th>
                      <th className="p-4">مدل و عنوان</th>
                      <th className="p-4">دسته‌بندی</th>
                      <th className="p-4">رنگ</th>
                      <th className="p-4">قیمت هر متر</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {curtains
                      .filter(c => {
                        const q = curtainSearch.toLowerCase();
                        return q === '' || c.title.toLowerCase().includes(q) || c.color.toLowerCase().includes(q) || String(c.id).includes(q);
                      })
                      .map(curtain => (
                        <tr key={curtain.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4">
                            <img src={curtain.image} alt={curtain.title} className="w-12 h-14 rounded-xl object-cover" />
                          </td>
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">#{curtain.id}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">{curtain.title}</td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {curtain.type}
                            </span>
                          </td>
                          <td className="p-4">{curtain.color}</td>
                          <td className="p-4 font-mono font-bold text-brand-950 dark:text-white">
                            {curtain.price.toLocaleString('fa-IR')} ت
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingCurtain(curtain)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCurtain(curtain.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: ORDERS ==================== */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در فاکتورها (خریدار، کد، تلفن)..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddOrderModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت فاکتور سفارش جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">شناسه پیگیری</th>
                      <th className="p-4">خریدار</th>
                      <th className="p-4">مدل پرده</th>
                      <th className="p-4">متراژ</th>
                      <th className="p-4">مبلغ کل</th>
                      <th className="p-4">وضعیت فاکتور</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {orders
                      .filter(o => {
                        const q = orderSearch.toLowerCase();
                        return q === '' || o.fullname.toLowerCase().includes(q) || o.trackingCode.toLowerCase().includes(q);
                      })
                      .map(order => (
                        <tr key={order.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">{order.trackingCode}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">
                            <div>{order.fullname}</div>
                            <span className="text-[10px] text-brand-400 font-mono">{order.phone}</span>
                          </td>
                          <td className="p-4">{order.productTitle}</td>
                          <td className="p-4 font-mono">{order.totalMeters} متر</td>
                          <td className="p-4 font-mono font-bold text-brand-950 dark:text-white">
                            {order.totalPrice.toLocaleString('fa-IR')} ت
                          </td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {order.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingOrder(order)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteOrder(order.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: CUSTOMERS ==================== */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در مشتریان (نام، تلفن، آدرس)..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddCustomerModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>ثبت پرونده مشتری جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">کد مشتری</th>
                      <th className="p-4">نام کامل</th>
                      <th className="p-4">تلفن همراه</th>
                      <th className="p-4">آدرس پروژه</th>
                      <th className="p-4">سفارشات</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {customers
                      .filter(c => {
                        const q = customerSearch.toLowerCase();
                        return q === '' || c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.address.toLowerCase().includes(q);
                      })
                      .map(cust => (
                        <tr key={cust.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">#{cust.id}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">{cust.name}</td>
                          <td className="p-4 font-mono">{cust.phone}</td>
                          <td className="p-4 text-brand-600 dark:text-brand-300 max-w-xs truncate">{cust.address}</td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {cust.ordersCount} سفارش
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingCustomer(cust)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteCustomer(cust.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: EMPLOYEES (مدیریت کارکنان) ==================== */}
        {activeTab === 'employees' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در کارکنان (نام، سمت، شماره تلفن)..."
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddEmployeeModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>افزودن کارمند جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">کد پرسنلی</th>
                      <th className="p-4">نام و نام خانوادگی</th>
                      <th className="p-4">سمت شغلی</th>
                      <th className="p-4">حقوق ماهیانه</th>
                      <th className="p-4">شماره تماس</th>
                      <th className="p-4">وضعیت</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {employees
                      .filter(e => {
                        const q = employeeSearch.toLowerCase();
                        return q === '' || e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.phone.includes(q);
                      })
                      .map(emp => (
                        <tr key={emp.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                          <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">EMP-#{emp.id}</td>
                          <td className="p-4 font-bold text-brand-950 dark:text-white">
                            <div>{emp.name}</div>
                            <span className="text-[10px] text-brand-400">{emp.email}</span>
                          </td>
                          <td className="p-4">
                            <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                              {emp.role}
                            </span>
                          </td>
                          <td className="p-4 font-mono font-bold text-brand-950 dark:text-white">
                            {emp.salary.toLocaleString('fa-IR')} ت
                          </td>
                          <td className="p-4 font-mono">{emp.phone}</td>
                          <td className="p-4">
                            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                              <CheckCircle className="w-3.5 h-3.5" />
                              {emp.status}
                            </span>
                          </td>
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => setEditingEmployee(emp)}
                                className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                title="ویرایش"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteEmployee(emp.id)}
                                className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: FINANCE & PAYMENTS (مدیریت مالی) ==================== */}
        {activeTab === 'finance' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="جستجو در تراکنش‌ها (شناسه، طرف حساب، نوع)..."
                  value={paymentSearch}
                  onChange={(e) => setPaymentSearch(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900/50 rounded-full py-2.5 pr-10 pl-4 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <Search className="w-4 h-4 text-brand-400 absolute right-3.5 top-3" />
              </div>

              <button
                onClick={() => setShowAddPaymentModal(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold text-xs px-6 py-2.5 rounded-full shadow-md transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت سند مالی / پرداخت جدید</span>
              </button>
            </div>

            <div className="bg-white dark:bg-brand-900/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right">
                  <thead className="bg-[#EAF3EE] dark:bg-brand-800 text-brand-800 dark:text-brand-200 font-bold">
                    <tr>
                      <th className="p-4">شناسه سند</th>
                      <th className="p-4">طرف حساب</th>
                      <th className="p-4">نوع تراکنش</th>
                      <th className="p-4">مبلغ</th>
                      <th className="p-4">تاریخ</th>
                      <th className="p-4">وضعیت</th>
                      <th className="p-4 text-center">عملیات</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                    {payments
                      .filter(p => {
                        const q = paymentSearch.toLowerCase();
                        return q === '' || p.customerName.toLowerCase().includes(q) || p.trackingCode.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
                      })
                      .map(pay => {
                        const isExpense = pay.type.includes('هزینه') || pay.type.includes('حقوق');
                        return (
                          <tr key={pay.id} className="hover:bg-brand-50/50 dark:hover:bg-brand-800/30">
                            <td className="p-4 font-mono font-bold text-[#113123] dark:text-[#C8E3D7]">{pay.trackingCode}</td>
                            <td className="p-4 font-bold text-brand-950 dark:text-white">
                              <div>{pay.customerName}</div>
                              <span className="text-[10px] text-brand-400">{pay.description}</span>
                            </td>
                            <td className="p-4">{pay.type}</td>
                            <td className={`p-4 font-mono font-bold text-sm ${isExpense ? 'text-red-500' : 'text-emerald-600 dark:text-emerald-400'}`}>
                              {isExpense ? '-' : '+'}{pay.amount.toLocaleString('fa-IR')} ت
                            </td>
                            <td className="p-4 font-mono text-brand-500 dark:text-brand-400">{pay.date}</td>
                            <td className="p-4">
                              <span className="bg-[#EAF3EE] dark:bg-brand-800 text-[#113123] dark:text-[#C8E3D7] px-2.5 py-1 rounded-full font-bold">
                                {pay.status}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center gap-2">
                                <button
                                  onClick={() => setEditingPayment(pay)}
                                  className="p-2 rounded-xl bg-[#EAF3EE] hover:bg-emerald-100 text-emerald-800 dark:bg-brand-800 dark:text-emerald-300"
                                  title="ویرایش"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeletePayment(pay.id)}
                                  className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                                  title="حذف"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* ==================== MODAL: ADD EMPLOYEE ==================== */}
      {showAddEmployeeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddEmployeeModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">افزودن کارمند جدید</h3>
            <form onSubmit={handleAddEmployee} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندس رضوانی"
                  value={empName}
                  onChange={e => setEmpName(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">سمت شغلی</label>
                <select
                  value={empRole}
                  onChange={e => setEmpRole(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                >
                  <option value="طراح دکوراسیون">طراح دکوراسیون و معماری</option>
                  <option value="سرپرست کارگاه دوخت صنعتی">سرپرست کارگاه دوخت صنعتی</option>
                  <option value="کارشناس اندازه‌گیری لیزری">کارشناس اندازه‌گیری لیزری و سمپل</option>
                  <option value="نصاب ارشد پرده">نصاب ارشد پرده‌های برقی و زبرا</option>
                  <option value="مسئول شوروم و فروش">مسئول شوروم و فروش</option>
                  <option value="حسابدار">حسابدار مالی</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">حقوق ماهیانه (تومان) *</label>
                  <input
                    type="number"
                    required
                    placeholder="مثال: ۲۲۰۰۰۰۰۰"
                    value={empSalary}
                    onChange={e => setEmpSalary(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲..."
                    value={empPhone}
                    onChange={e => setEmpPhone(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">پست الکترونیک</label>
                <input
                  type="email"
                  placeholder="name@jahed.com"
                  value={empEmail}
                  onChange={e => setEmpEmail(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت کارمند
                </button>
                <button type="button" onClick={() => setShowAddEmployeeModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD PAYMENT / FINANCE ==================== */}
      {showAddPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddPaymentModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ثبت سند مالی / پرداخت جدید</h3>
            <form onSubmit={handleAddPayment} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">طرف حساب / مشتری یا تامین‌کننده *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: خانم دکتر افشار یا کارخانه بورسا"
                  value={payCustomerName}
                  onChange={e => setPayCustomerName(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">نوع تراکنش</label>
                <select
                  value={payType}
                  onChange={e => setPayType(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                >
                  <option value="دریافتی کارتخوان شوروم">دریافتی کارتخوان شوروم</option>
                  <option value="چک صیادی بنفش">چک صیادی بنفش</option>
                  <option value="حواله بانکی پایا">حواله بانکی پایا</option>
                  <option value="هزینه خرید پارچه و متریال">هزینه خرید پارچه و متریال</option>
                  <option value="پرداخت حقوق پرسنل">پرداخت حقوق پرسنل</option>
                  <option value="هزینه جاری کارگاه">هزینه جاری کارگاه</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مبلغ تراکنش (تومان) *</label>
                  <input
                    type="number"
                    required
                    placeholder="مثال: ۱۵۰۰۰۰۰۰"
                    value={payAmount}
                    onChange={e => setPayAmount(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت پرداخت</label>
                  <select
                    value={payStatus}
                    onChange={e => setPayStatus(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="موفق و تسویه‌شده">موفق و تسویه‌شده</option>
                    <option value="در انتظار وصول چک">در انتظار وصول چک</option>
                    <option value="پیش‌پرداخت">پیش‌پرداخت</option>
                    <option value="معوقه">معوقه</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">توضیحات و بابت</label>
                <textarea
                  rows="2"
                  placeholder="بابت فاکتور شماره فلان یا خرید طاقه پارچه..."
                  value={payDescription}
                  onChange={e => setPayDescription(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت سند مالی
                </button>
                <button type="button" onClick={() => setShowAddPaymentModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD CURTAIN ==================== */}
      {showAddCurtainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddCurtainModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">افزودن پرده جدید به انبار</h3>
            <form onSubmit={handleAddCurtain} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و مدل پرده *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: پرده مخمل کالیفرنیا طرح رویال"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">دسته‌بندی</label>
                  <select
                    value={newType}
                    onChange={e => setNewType(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="زبرا">پرده زبرا</option>
                    <option value="پارچه ای">پارچه‌ای و مخمل</option>
                    <option value="کرکره ای">کرکره چوبی و فلزی</option>
                    <option value="بلک اوت">بلک‌اوت و لوردراپه</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">رنگ</label>
                  <input
                    type="text"
                    placeholder="طوسی، کرم..."
                    value={newColor}
                    onChange={e => setNewColor(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">جنس پارچه</label>
                  <input
                    type="text"
                    placeholder="مخمل ترک، کتان..."
                    value={newMaterial}
                    onChange={e => setNewMaterial(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">قیمت هر متر (تومان) *</label>
                  <input
                    type="number"
                    required
                    placeholder="۱۲۰۰۰۰۰"
                    value={newPrice}
                    onChange={e => setNewPrice(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  افزودن به انبار
                </button>
                <button type="button" onClick={() => setShowAddCurtainModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD ORDER ==================== */}
      {showAddOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddOrderModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ثبت فاکتور سفارش جدید</h3>
            <form onSubmit={handleAddOrder} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام کامل خریدار *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مهندس رضوانی"
                  value={orderFullname}
                  onChange={e => setOrderFullname(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲..."
                    value={orderPhone}
                    onChange={e => setOrderPhone(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">متراژ پرده (متر)</label>
                  <input
                    type="text"
                    value={orderTotalMeters}
                    onChange={e => setOrderTotalMeters(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مدل پرده</label>
                  <input
                    type="text"
                    value={orderProductTitle}
                    onChange={e => setOrderProductTitle(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">مبلغ کل فاکتور (تومان)</label>
                  <input
                    type="number"
                    value={orderTotalPrice}
                    onChange={e => setOrderTotalPrice(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس پروژه</label>
                <input
                  type="text"
                  placeholder="تهران، نیاوران..."
                  value={orderAddress}
                  onChange={e => setOrderAddress(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت فاکتور
                </button>
                <button type="button" onClick={() => setShowAddOrderModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: ADD CUSTOMER ==================== */}
      {showAddCustomerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setShowAddCustomerModal(false)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ثبت پرونده مشتری جدید</h3>
            <form onSubmit={handleAddCustomer} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی خریدار *</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: خانم مهندس صدر"
                  value={custName}
                  onChange={e => setCustName(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    placeholder="۰۹۱۲..."
                    value={custPhone}
                    onChange={e => setCustPhone(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">پست الکترونیک</label>
                  <input
                    type="email"
                    placeholder="email@gmail.com"
                    value={custEmail}
                    onChange={e => setCustEmail(e.target.value)}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس سکونت / پروژه</label>
                <textarea
                  rows="2"
                  placeholder="تهران، لواسان، بلوار باستی..."
                  value={custAddress}
                  onChange={e => setCustAddress(e.target.value)}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ثبت پرونده مشتری
                </button>
                <button type="button" onClick={() => setShowAddCustomerModal(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT CURTAIN ==================== */}
      {editingCurtain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingCurtain(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش مشخصات پرده (#{editingCurtain.id})</h3>
            <form onSubmit={handleUpdateCurtain} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و مدل پرده *</label>
                <input
                  type="text"
                  required
                  value={editingCurtain.title || ''}
                  onChange={e => setEditingCurtain({ ...editingCurtain, title: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">دسته‌بندی</label>
                  <select
                    value={editingCurtain.type || 'زبرا'}
                    onChange={e => setEditingCurtain({ ...editingCurtain, type: e.target.value, category: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="زبرا">پرده زبرا</option>
                    <option value="پارچه ای">پارچه‌ای و مخمل</option>
                    <option value="کرکره ای">کرکره چوبی و فلزی</option>
                    <option value="بلک اوت">بلک‌اوت و لوردراپه</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">رنگ</label>
                  <input
                    type="text"
                    value={editingCurtain.color || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, color: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">جنس پارچه</label>
                  <input
                    type="text"
                    value={editingCurtain.material || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, material: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">قیمت هر متر (تومان) *</label>
                  <input
                    type="number"
                    required
                    value={editingCurtain.price || 0}
                    onChange={e => setEditingCurtain({ ...editingCurtain, price: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">ابعاد استاندارد</label>
                  <input
                    type="text"
                    value={editingCurtain.dimensions || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, dimensions: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">برچسب تخفیف</label>
                  <input
                    type="text"
                    value={editingCurtain.discount || ''}
                    onChange={e => setEditingCurtain({ ...editingCurtain, discount: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات پرده
                </button>
                <button type="button" onClick={() => setEditingCurtain(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT ORDER ==================== */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingOrder(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش فاکتور سفارش ({editingOrder.trackingCode})</h3>
            <form onSubmit={handleUpdateOrder} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام کامل خریدار *</label>
                <input
                  type="text"
                  required
                  value={editingOrder.fullname || ''}
                  onChange={e => setEditingOrder({ ...editingOrder, fullname: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    value={editingOrder.phone || ''}
                    onChange={e => setEditingOrder({ ...editingOrder, phone: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">متراژ (متر)</label>
                  <input
                    type="text"
                    value={editingOrder.totalMeters || ''}
                    onChange={e => setEditingOrder({ ...editingOrder, totalMeters: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">مدل پرده</label>
                <input
                  type="text"
                  value={editingOrder.productTitle || ''}
                  onChange={e => setEditingOrder({ ...editingOrder, productTitle: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مبلغ کل (تومان)</label>
                  <input
                    type="number"
                    value={editingOrder.totalPrice || 0}
                    onChange={e => setEditingOrder({ ...editingOrder, totalPrice: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت سفارش</label>
                  <select
                    value={editingOrder.status || 'در انتظار تایید'}
                    onChange={e => setEditingOrder({ ...editingOrder, status: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="در انتظار تایید">در انتظار تایید</option>
                    <option value="هماهنگ شده (اعزام کارشناس)">هماهنگ شده (اعزام کارشناس)</option>
                    <option value="در حال دوخت">در حال دوخت</option>
                    <option value="آماده نصب">آماده نصب</option>
                    <option value="تکمیل شده">تکمیل شده</option>
                    <option value="لغو شده">لغو شده</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس پروژه</label>
                <input
                  type="text"
                  value={editingOrder.address || ''}
                  onChange={e => setEditingOrder({ ...editingOrder, address: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات سفارش
                </button>
                <button type="button" onClick={() => setEditingOrder(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT CUSTOMER ==================== */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingCustomer(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش پرونده مشتری (#{editingCustomer.id})</h3>
            <form onSubmit={handleUpdateCustomer} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی خریدار *</label>
                <input
                  type="text"
                  required
                  value={editingCustomer.name || ''}
                  onChange={e => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    value={editingCustomer.phone || ''}
                    onChange={e => setEditingCustomer({ ...editingCustomer, phone: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">تعداد سفارشات</label>
                  <input
                    type="number"
                    value={editingCustomer.ordersCount || 0}
                    onChange={e => setEditingCustomer({ ...editingCustomer, ordersCount: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">پست الکترونیک</label>
                <input
                  type="email"
                  value={editingCustomer.email || ''}
                  onChange={e => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">آدرس سکونت / پروژه</label>
                <textarea
                  rows="2"
                  value={editingCustomer.address || ''}
                  onChange={e => setEditingCustomer({ ...editingCustomer, address: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات مشتری
                </button>
                <button type="button" onClick={() => setEditingCustomer(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT EMPLOYEE ==================== */}
      {editingEmployee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingEmployee(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش اطلاعات کارمند (EMP-#{editingEmployee.id})</h3>
            <form onSubmit={handleUpdateEmployee} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">نام و نام خانوادگی *</label>
                <input
                  type="text"
                  required
                  value={editingEmployee.name || ''}
                  onChange={e => setEditingEmployee({ ...editingEmployee, name: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">سمت شغلی</label>
                  <select
                    value={editingEmployee.role || 'طراح دکوراسیون'}
                    onChange={e => setEditingEmployee({ ...editingEmployee, role: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="طراح دکوراسیون و معماری">طراح دکوراسیون و معماری</option>
                    <option value="طراح دکوراسیون">طراح دکوراسیون</option>
                    <option value="سرپرست کارگاه دوخت صنعتی">سرپرست کارگاه دوخت صنعتی</option>
                    <option value="کارشناس اندازه‌گیری لیزری">کارشناس اندازه‌گیری لیزری</option>
                    <option value="نصاب ارشد پرده">نصاب ارشد پرده</option>
                    <option value="مسئول شوروم و فروش">مسئول شوروم و فروش</option>
                    <option value="حسابدار">حسابدار مالی</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت همکاری</label>
                  <select
                    value={editingEmployee.status || 'فعال'}
                    onChange={e => setEditingEmployee({ ...editingEmployee, status: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="فعال">فعال</option>
                    <option value="مرخصی">مرخصی</option>
                    <option value="غیرفعال">غیرفعال</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">حقوق ماهیانه (تومان) *</label>
                  <input
                    type="number"
                    required
                    value={editingEmployee.salary || 0}
                    onChange={e => setEditingEmployee({ ...editingEmployee, salary: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">شماره تماس *</label>
                  <input
                    type="tel"
                    required
                    value={editingEmployee.phone || ''}
                    onChange={e => setEditingEmployee({ ...editingEmployee, phone: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">پست الکترونیک</label>
                <input
                  type="email"
                  value={editingEmployee.email || ''}
                  onChange={e => setEditingEmployee({ ...editingEmployee, email: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات پرسنل
                </button>
                <button type="button" onClick={() => setEditingEmployee(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: EDIT PAYMENT / FINANCE ==================== */}
      {editingPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-950 w-full max-w-md rounded-3xl p-6 shadow-2xl relative text-right">
            <button onClick={() => setEditingPayment(null)} className="absolute top-4 left-4 p-1 rounded-full text-brand-400 hover:text-brand-950 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold mb-4 border-b border-brand-200 dark:border-brand-800 pb-2">ویرایش سند مالی ({editingPayment.trackingCode})</h3>
            <form onSubmit={handleUpdatePayment} className="space-y-3 text-xs sm:text-sm">
              <div>
                <label className="block font-bold mb-1">طرف حساب / مشتری یا تامین‌کننده *</label>
                <input
                  type="text"
                  required
                  value={editingPayment.customerName || ''}
                  onChange={e => setEditingPayment({ ...editingPayment, customerName: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">نوع تراکنش</label>
                <select
                  value={editingPayment.type || 'دریافتی کارتخوان شوروم'}
                  onChange={e => setEditingPayment({ ...editingPayment, type: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                >
                  <option value="دریافتی کارتخوان شوروم">دریافتی کارتخوان شوروم</option>
                  <option value="چک صیادی بنفش">چک صیادی بنفش</option>
                  <option value="حواله بانکی پایا">حواله بانکی پایا</option>
                  <option value="هزینه خرید پارچه و متریال">هزینه خرید پارچه و متریال</option>
                  <option value="پرداخت حقوق پرسنل">پرداخت حقوق پرسنل</option>
                  <option value="هزینه جاری کارگاه">هزینه جاری کارگاه</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">مبلغ تراکنش (تومان) *</label>
                  <input
                    type="number"
                    required
                    value={editingPayment.amount || 0}
                    onChange={e => setEditingPayment({ ...editingPayment, amount: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1">وضعیت پرداخت</label>
                  <select
                    value={editingPayment.status || 'موفق و تسویه‌شده'}
                    onChange={e => setEditingPayment({ ...editingPayment, status: e.target.value })}
                    className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                  >
                    <option value="موفق و تسویه‌شده">موفق و تسویه‌شده</option>
                    <option value="در انتظار وصول چک">در انتظار وصول چک</option>
                    <option value="پیش‌پرداخت">پیش‌پرداخت</option>
                    <option value="معوقه">معوقه</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">توضیحات و بابت</label>
                <textarea
                  rows="2"
                  value={editingPayment.description || ''}
                  onChange={e => setEditingPayment({ ...editingPayment, description: e.target.value })}
                  className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl px-3 py-2 text-brand-950 dark:text-white focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-3">
                <button type="submit" className="flex-1 bg-[#113123] hover:bg-[#1B4D36] text-white dark:bg-white dark:text-[#113123] font-bold py-2.5 rounded-xl shadow-md">
                  ذخیره تغییرات سند
                </button>
                <button type="button" onClick={() => setEditingPayment(null)} className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-brand-800 text-brand-950 dark:text-white">
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
