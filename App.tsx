
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import AIDesigner from './components/AIDesigner';
import FashionAssistant from './components/FashionAssistant';
import Trends from './components/Trends';
import LiveGuide from './components/LiveGuide';
import CartModal from './components/CartModal';
import OrdersModal from './components/OrdersModal';
import AdminArchitect from './components/AdminArchitect';
import SettingsPage from './components/SettingsPage';
import LoginModal from './components/LoginModal';
import FashionShow from './components/FashionShow';
import About from './components/About';
import { FashionItem, Order, AppSettings, User, Category } from './types';

const DEFAULT_SETTINGS: AppSettings = {
  siteName: 'ALBAWASEL',
  primaryColor: 'stone-900',
  accentColor: 'amber-500',
  welcomeMessage: 'أهلاً بك في منصة البواسل للأزياء الراقية. أنا مساعدك الرقمي هنا لإرشادك.',
  guideSystemPrompt: 'أنت المساعد الذكي لمنصة "البواسل". مهمتك هي تعريف المستخدمين بالمنصة ومزاياها بذكاء وود.',
  assistantSystemPrompt: 'أنت مستشار أزياء خبير عالمي. تحدث باللغة العربية بأسلوب راقٍ ومُلهم.'
};

const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'ملابس سهرة فاخرة' },
  { id: 'cat-2', name: 'أزياء كاجوال عصرية' },
];

const DEFAULT_ITEMS: FashionItem[] = [
  { id: '1', name: 'إطلالة الصحراء المخملية', designer: 'نور السطوع', description: 'عباءة بتصميم عصري مستوحى من رمال الربع الخالي.', categoryId: 'cat-1', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800', price: '4500' },
  { id: '2', name: 'الربيع اللؤلؤي', designer: 'زهير مراد', description: 'فستان من الحرير الطبيعي مرصع بأحجار اللؤلؤ الأبيض.', categoryId: 'cat-1', image: 'https://images.unsplash.com/photo-1539109132381-31a0585d58c3?auto=format&fit=crop&q=80&w=800', price: '12000' },
  { id: '3', name: 'سترة "الظلال"', designer: 'إيلي صعب', description: 'تصميم هندسي بلمسة مستقبلية لعشاق التميز.', categoryId: 'cat-2', image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&q=80&w=800', price: '8500' },
  { id: '4', name: 'كاجوال النخبة', designer: 'ماركة س', description: 'ملابس مريحة من أجود أنواع القطن المصري.', categoryId: 'cat-2', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800', price: '1200' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<FashionItem[]>([]);
  const [cart, setCart] = useState<FashionItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);

  useEffect(() => {
    const savedProducts = localStorage.getItem('fashion_hub_products');
    const savedCategories = localStorage.getItem('fashion_hub_categories');
    const savedOrders = localStorage.getItem('fashion_hub_orders');
    const savedLogo = localStorage.getItem('albawasel_logo');
    const savedSettings = localStorage.getItem('albawasel_settings');
    const savedUser = localStorage.getItem('albawasel_user');
    
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    else setProducts(DEFAULT_ITEMS);

    if (savedCategories) setCategories(JSON.parse(savedCategories));
    else setCategories(DEFAULT_CATEGORIES);

    if (savedSettings) setSettings(JSON.parse(savedSettings));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedLogo) setLogoUrl(savedLogo);
    if (savedUser) setUser(JSON.parse(savedUser));

    document.body.classList.add('bg-stone-50', 'text-stone-900');
  }, []);

  const saveProducts = (newProducts: FashionItem[]) => {
    setProducts(newProducts);
    localStorage.setItem('fashion_hub_products', JSON.stringify(newProducts));
  };

  const saveCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    localStorage.setItem('fashion_hub_categories', JSON.stringify(newCategories));
  };

  const saveOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    localStorage.setItem('fashion_hub_orders', JSON.stringify(newOrders));
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem('albawasel_settings', JSON.stringify(updated));
  };

  const handleLogoChange = (newUrl: string) => {
    setLogoUrl(newUrl);
    localStorage.setItem('albawasel_logo', newUrl);
  };

  const handleAdminLogin = (code: string) => { if (code === 'E4S5L6A7M8') setIsAdmin(true); };
  const handleAdminLogout = () => { setIsAdmin(false); setActiveTab('home'); };

  const handleUserLogin = (userData: { name: string, phone: string, address: string }) => {
    const newUser = { ...userData, isLoggedIn: true };
    setUser(newUser);
    localStorage.setItem('albawasel_user', JSON.stringify(newUser));
  };

  const handleUserLogout = () => {
    setUser(null);
    localStorage.removeItem('albawasel_user');
  };

  const addToCart = (item: FashionItem) => {
    if (!user?.isLoggedIn) {
      alert("يرجى تسجيل الدخول أولاً لتتمكن من إضافة المنتجات لعربتك.");
      setIsLoginOpen(true);
      return;
    }
    setCart(prev => [...prev, item]);
  };

  const removeFromCart = (index: number) => setCart(prev => prev.filter((_, i) => i !== index));

  const handleCompletePurchase = (customerData: { name: string, address: string, phone: string }) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName: customerData.name,
      address: customerData.address,
      phone: customerData.phone,
      items: [...cart],
      total: cart.reduce((sum, item) => sum + parseFloat(item.price || '0'), 0),
      date: new Date().toLocaleString('ar-EG'),
    };

    saveOrders([newOrder, ...orders]);
    setCart([]);
    setIsCartOpen(false);
    alert('تم استلام طلبك بنجاح! سيقوم فريقنا بالتواصل معك قريباً.');
  };

  const deleteOrder = (id: string) => {
    if (window.confirm('هل تريد حذف هذا الطلب نهائياً؟')) saveOrders(orders.filter(o => o.id !== id));
  };

  const renderContent = () => {
    if (activeTab === 'home') return (
      <Home 
        isAdmin={isAdmin} 
        products={products} 
        setProducts={saveProducts} 
        categories={categories}
        setCategories={saveCategories}
        onAddToCart={addToCart} 
        settings={settings} 
      />
    );
    if (activeTab === 'guide') return <LiveGuide settings={settings} />;
    if (activeTab === 'about') return <About settings={settings} logoUrl={logoUrl} />;
    
    if (!isAdmin) return <Home isAdmin={isAdmin} products={products} setProducts={saveProducts} categories={categories} setCategories={saveCategories} onAddToCart={addToCart} settings={settings} />;

    switch (activeTab) {
      case 'settings': return <SettingsPage settings={settings} onUpdateSettings={updateSettings} />;
      case 'architect': return <AdminArchitect settings={settings} onUpdateSettings={updateSettings} />;
      case 'designer': return <AIDesigner />;
      case 'show': return <FashionShow />;
      case 'assistant': return <FashionAssistant settings={settings} />;
      case 'trends': return <Trends />;
      default: return <Home isAdmin={isAdmin} products={products} setProducts={saveProducts} categories={categories} setCategories={saveCategories} onAddToCart={addToCart} settings={settings} />;
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-500 bg-stone-50 text-stone-900">
      <Layout 
        activeTab={activeTab} setActiveTab={setActiveTab} isAdmin={isAdmin} onAdminLogin={handleAdminLogin} onAdminLogout={handleAdminLogout} cartCount={cart.length} orderCount={orders.length}
        onOpenCart={() => isAdmin ? setIsOrdersOpen(true) : setIsCartOpen(true)} logoUrl={logoUrl} onLogoChange={handleLogoChange} settings={settings}
        user={user} onOpenLogin={() => setIsLoginOpen(true)} onLogout={handleUserLogout}
      >
        {renderContent()}
      </Layout>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cart} onRemove={removeFromCart} onConfirmOrder={handleCompletePurchase} />
      {isAdmin && <OrdersModal isOpen={isOrdersOpen} onClose={() => setIsOrdersOpen(false)} orders={orders} onDeleteOrder={deleteOrder} />}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onLoginSuccess={handleUserLogin} />
    </div>
  );
};

export default App;
