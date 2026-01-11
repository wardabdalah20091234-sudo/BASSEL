
import React, { useState, useRef } from 'react';
import { Menu, Home, Sparkles, MessageCircle, TrendingUp, Info, Film, Lock, Unlock, X, Key, ShoppingBag, AlertCircle, Camera, MessageSquare, Cpu, ShieldCheck, Settings, LogOut, User as UserIcon } from 'lucide-react';
import { AppSettings, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdmin: boolean;
  onAdminLogin: (code: string) => void;
  onAdminLogout: () => void;
  cartCount?: number;
  orderCount?: number;
  onOpenCart?: () => void;
  logoUrl?: string | null;
  onLogoChange?: (url: string) => void;
  settings: AppSettings;
  user: User | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, isAdmin, onAdminLogin, onAdminLogout, cartCount = 0, orderCount = 0, onOpenCart, logoUrl, onLogoChange, settings, user, onOpenLogin, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [adminCode, setAdminCode] = useState('');
  const logoInputRef = useRef<HTMLInputElement>(null);

  const badgeCount = isAdmin ? orderCount : cartCount;

  const allItems = [
    { id: 'home', icon: Home, label: 'الرئيسية', protected: false },
    { id: 'settings', icon: Settings, label: 'إدارة المنصة', protected: true }, 
    { id: 'guide', icon: MessageSquare, label: 'مساعد المنصة', protected: false },
    { id: 'architect', icon: Cpu, label: 'المهندس الرقمي', protected: true },
    { id: 'designer', icon: Sparkles, label: 'المصمم الذكي', protected: true },
    { id: 'show', icon: Film, label: 'المعرض الرقمي', protected: true },
    { id: 'assistant', icon: MessageCircle, label: 'مستشار الأناقة', protected: true },
    { id: 'trends', icon: TrendingUp, label: 'صيحات الموضة', protected: true },
    { id: 'about', icon: Info, label: 'عن المنصة', protected: true },
  ];

  const menuItems = allItems.filter(item => !item.protected || isAdmin);

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const code = e.target.value;
    setAdminCode(code);
    if (code === 'E4S5L6A7M8') {
      onAdminLogin(code);
      setAdminCode('');
    }
  };

  const handleLogoClick = () => {
    if (isAdmin && logoInputRef.current) logoInputRef.current.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onLogoChange) {
      const reader = new FileReader();
      reader.onloadend = () => onLogoChange(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const LogoArea = () => (
    <div className="relative group flex flex-col items-center text-center">
      <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
      <div 
        onClick={handleLogoClick}
        className={`relative h-16 w-16 rounded-full overflow-hidden border-2 border-stone-100 shadow-md bg-white mb-2 transition-all duration-300 ${isAdmin ? 'cursor-pointer hover:scale-110 active:scale-95' : ''}`}
      >
        {logoUrl ? <img src={logoUrl} alt="Logo" className="h-full w-full object-cover" /> : <div className="h-full w-full bg-stone-100 flex items-center justify-center"><Sparkles className="text-stone-300" size={24} /></div>}
        {isAdmin && <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><Camera size={20} className="text-white" /></div>}
      </div>
      <h1 className="brand text-2xl font-black tracking-tighter text-stone-900 leading-none">{settings.siteName}</h1>
    </div>
  );

  return (
    <div className="flex h-screen bg-stone-50 overflow-hidden text-right" dir="rtl">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-l border-stone-200 shadow-sm z-20 transition-all">
        <div className="p-8">
          <div className="flex flex-col items-center mb-6">
            <LogoArea />
          </div>

          {/* User Profile / Login Area */}
          <div className="mb-8 p-4 bg-stone-50 rounded-[1.5rem] border border-stone-100 text-center space-y-3">
            {user && user.isLoggedIn ? (
              <div className="space-y-2">
                <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center mx-auto shadow-md">
                   <UserIcon className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-xs font-black text-stone-900 truncate">{user.name}</p>
                  <p className="text-[9px] text-stone-400 font-bold">{user.phone}</p>
                </div>
                <button onClick={onLogout} className="text-[9px] text-red-500 font-black flex items-center justify-center gap-1 mx-auto hover:underline">
                  <LogOut size={10} /> تسجيل خروج
                </button>
              </div>
            ) : (
              <button 
                onClick={onOpenLogin}
                className="w-full bg-stone-900 text-white py-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                <ShieldCheck size={14} /> تسجيل الدخول
              </button>
            )}
          </div>

          <div className="flex items-center justify-center mb-6">
            <button onClick={onOpenCart} className="relative p-2.5 rounded-full bg-stone-50 hover:scale-105 border border-stone-200">
              {isAdmin ? <AlertCircle size={20} className="text-amber-600" /> : <ShoppingBag size={20} className="text-stone-700" />}
              {badgeCount > 0 && <span className="absolute -top-1 -right-1 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white bg-amber-600">{badgeCount}</span>}
            </button>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button 
              key={item.id} 
              onClick={() => setActiveTab(item.id)} 
              className={`flex items-center w-full px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? `bg-stone-900 text-white shadow-lg` : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'}`}
            >
              <item.icon className="ml-3 h-5 w-5" />
              <span className="font-bold">{item.label}</span>
            </button>
          ))}
        </nav>

        {isAdmin && (
          <div className="px-4 py-4 mt-auto">
            <button onClick={onAdminLogout} className="flex items-center w-full px-4 py-3 rounded-xl transition-all text-red-600 hover:bg-red-50 font-black border border-red-100 shadow-sm"><LogOut className="ml-3 h-5 w-5" /><span>خروج من وضع المشرف</span></button>
          </div>
        )}

        <div className="p-4 border-t border-stone-100"><p className="text-[10px] text-stone-400 text-center font-bold">© 2024 {settings.siteName}</p></div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-auto bg-stone-50">
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-stone-200 sticky top-0 z-30">
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-stone-700 bg-stone-50 rounded-lg border border-stone-200"><Menu size={24} /></button>
          <div className="flex items-center gap-2">
             {logoUrl && <img src={logoUrl} className="h-8 w-8 rounded-full object-cover" />}
             <h1 className="brand text-xl font-black text-stone-900">{settings.siteName}</h1>
          </div>
          <button onClick={onOpenCart} className="relative p-2 text-stone-700">
            <ShoppingBag size={24} />
            {badgeCount > 0 && <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[8px] h-4 w-4 rounded-full flex items-center justify-center border border-white">{badgeCount}</span>}
          </button>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8">{children}</div>

        {!isAdmin && (
          <div className="fixed bottom-6 right-6 z-[60] group flex flex-col items-end">
            <div className="mb-2 bg-white border border-stone-200 p-2 rounded-2xl shadow-2xl scale-0 group-hover:scale-100 transition-all origin-bottom-right duration-300 w-48">
              <label className="text-[10px] text-amber-600 font-black block mb-1 mr-2">دخول المسؤولين</label>
              <input type="password" value={adminCode} onChange={handleCodeChange} placeholder="الرمز السري..." className="w-full text-xs p-2 bg-stone-50 border border-stone-200 rounded-xl outline-none text-center font-mono font-bold text-stone-900" />
            </div>
            <button className="h-14 w-14 bg-stone-900 text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-white hover:scale-110 transition-all"><Lock size={24} className="text-amber-500" /></button>
          </div>
        )}
      </main>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-stone-900/20 z-50 md:hidden backdrop-blur-sm transition-all" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute right-0 top-0 bottom-0 w-3/4 bg-white shadow-2xl flex flex-col p-6 animate-in slide-in-from-right" onClick={e => e.stopPropagation()}>
             <div className="flex justify-between items-center mb-6 border-b border-stone-100 pb-4">
                <h1 className="brand text-2xl font-black text-stone-900">القائمة</h1>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-stone-50 rounded-full"><X className="h-6 w-6 text-stone-700" /></button>
              </div>

              {/* User Mobile */}
              <div className="mb-8 p-6 bg-stone-900 rounded-[2rem] text-white space-y-4 shadow-xl">
                 {user && user.isLoggedIn ? (
                   <div className="flex items-center gap-4">
                     <div className="p-2 bg-white rounded-xl text-stone-900"><UserIcon size={20} /></div>
                     <div className="flex-1">
                        <p className="text-sm font-black">{user.name}</p>
                        <p className="text-[10px] opacity-60">{user.phone}</p>
                     </div>
                     <button onClick={onLogout} className="text-red-400"><LogOut size={18} /></button>
                   </div>
                 ) : (
                   <button onClick={() => { onOpenLogin(); setIsMobileMenuOpen(false); }} className="w-full bg-white text-stone-900 py-4 rounded-2xl font-black text-sm">تسجيل الدخول</button>
                 )}
              </div>

              <nav className="flex-1 space-y-4">
                {menuItems.map((item) => (
                  <button key={item.id} onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }} className={`flex items-center w-full px-6 py-4 rounded-2xl text-lg font-black transition-all ${activeTab === item.id ? 'bg-stone-900 text-white shadow-xl' : 'text-stone-500'}`}><item.icon className="ml-4 h-6 w-6" />{item.label}</button>
                ))}
                {isAdmin && <button onClick={() => { onAdminLogout(); setIsMobileMenuOpen(false); }} className="flex items-center w-full px-6 py-4 rounded-2xl text-lg font-black text-red-600 border border-red-100 mt-4 bg-red-50/50"><LogOut className="ml-4 h-6 w-6" />خروج من وضع المشرف</button>}
              </nav>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
