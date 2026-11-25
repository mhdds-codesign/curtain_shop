import React, { useState } from 'react';
import { X, Lock, Eye, EyeOff } from 'lucide-react';

export default function LoginModal({ isOpen, onClose, onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const validPasswords = ['admin123', 'admin', '123456'];

  const handleLogin = (e) => {
    e.preventDefault();
    if (validPasswords.includes(password.trim())) {
      onLoginSuccess();
      setError('');
      setPassword('');
      onClose();
    } else {
      setError('کلمه عبور مدیریت اشتباه است. (رمز عبور پیش‌فرض: admin123)');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm text-right">
      <div className="bg-white dark:bg-brand-950 w-full max-w-sm rounded-3xl p-6 sm:p-8 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-brand-400 hover:text-brand-900 dark:hover:text-white p-1 rounded-full hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#113123] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <Lock className="w-7 h-7 text-emerald-300" />
          </div>
          <h3 className="text-lg font-black text-brand-950 dark:text-white">
            ورود به پنل مدیریت پرده‌سرا
          </h3>
          <p className="text-xs text-brand-500 dark:text-brand-400 mt-1 font-light">
            جهت دسترسی به کاتالوگ انبار و فاکتورها کلمه عبور را وارد کنید.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 p-2.5 rounded-xl text-xs mb-4 text-center font-bold border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-brand-800 dark:text-brand-200 mb-1">
              کلمه عبور مدیر:
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoFocus
                placeholder="رمز عبور مدیر..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#EAF3EE] dark:bg-brand-900 rounded-xl py-2.5 pr-4 pl-10 text-sm text-[#113123] dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-3 text-brand-400 hover:text-brand-700"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#113123] hover:bg-[#1B4D36] text-white font-bold py-3 rounded-xl shadow-md transition-all text-xs sm:text-sm"
          >
            تأیید و ورود به پنل
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-brand-100 dark:border-brand-800 text-center">
          <span className="text-[11px] text-brand-500 dark:text-brand-400 bg-[#EAF3EE] dark:bg-brand-900/60 px-3 py-1 rounded-full inline-block font-mono">
            رمز پیش‌فرض: <strong>admin123</strong>
          </span>
        </div>

      </div>
    </div>
  );
}
