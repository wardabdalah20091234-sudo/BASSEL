
import React, { useState, useRef } from 'react';
import { FashionItem, AppSettings, Category } from '../types';
import { Edit2, Trash2, Plus, X, Save, ShoppingCart, Camera, UploadCloud, Info, CheckCircle, Tag, Percent, List, FolderPlus } from 'lucide-react';

interface HomeProps {
  isAdmin?: boolean;
  products: FashionItem[];
  setProducts: (items: FashionItem[]) => void;
  categories: Category[];
  setCategories: (cats: Category[]) => void;
  onAddToCart?: (item: FashionItem) => void;
  settings: AppSettings;
}

const Home: React.FC<HomeProps> = ({ isAdmin = false, products, setProducts, categories, setCategories, onAddToCart, settings }) => {
  const [editingItem, setEditingItem] = useState<Partial<FashionItem> | null>(null);
  const [viewingItem, setViewingItem] = useState<FashionItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (products.some(p => p.categoryId === id)) {
      alert('لا يمكن حذف القسم لأنه يحتوي على منتجات. قم بنقل المنتجات أولاً.');
      return;
    }
    if (window.confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    const newCat = { id: `cat-${Date.now()}`, name: newCategoryName };
    setCategories([...categories, newCat]);
    setNewCategoryName('');
    setIsCategoryModalOpen(false);
  };

  const handleEdit = (e: React.MouseEvent, item: FashionItem) => {
    e.stopPropagation();
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleAddNew = (catId?: string) => {
    setEditingItem({
      id: Date.now().toString(),
      name: '',
      designer: '',
      description: '',
      categoryId: catId || (categories.length > 0 ? categories[0].id : ''), 
      price: '',
      oldPrice: '',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800'
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!editingItem?.name || !editingItem?.designer || !editingItem?.categoryId) {
      alert('يرجى ملء البيانات الأساسية واختيار القسم');
      return;
    }
    const exists = products.find(p => p.id === editingItem.id);
    if (exists) {
      setProducts(products.map(p => p.id === editingItem.id ? (editingItem as FashionItem) : p));
    } else {
      setProducts([...products, editingItem as FashionItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingItem) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingItem({ ...editingItem, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleAddToCart = (e: React.MouseEvent, item: FashionItem) => {
    e.stopPropagation();
    onAddToCart?.(item);
  };

  const calculateDiscount = (price?: string, oldPrice?: string) => {
    if (!price || !oldPrice) return null;
    const p = parseFloat(price);
    const o = parseFloat(oldPrice);
    if (o > p) {
      return Math.round(((o - p) / o) * 100);
    }
    return null;
  };

  return (
    <div className="space-y-12 py-4 animate-in fade-in duration-700 bg-stone-50 transition-colors duration-500">
      <section>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <h3 className="text-4xl font-black text-stone-900 brand tracking-tight transition-colors">مجموعات البواسل</h3>
            <p className="text-stone-500 font-medium italic">استكشف أفخم التصاميم المصنفة حسب ذوقك</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {isAdmin && (
              <>
                <button 
                  onClick={() => setIsCategoryModalOpen(true)}
                  className="bg-stone-200 text-stone-800 px-6 py-3 rounded-2xl font-black flex items-center hover:bg-stone-300 transition-all shadow-sm border border-stone-300"
                >
                  <FolderPlus size={18} className="ml-2" /> إدارة الأقسام
                </button>
                <button 
                  onClick={() => handleAddNew()}
                  className="bg-stone-900 text-white px-6 py-3 rounded-2xl font-black flex items-center hover:opacity-90 transition-all shadow-xl border border-stone-800"
                >
                  <Plus size={18} className="ml-2" /> إضافة منتج
                </button>
              </>
            )}
          </div>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-stone-200">
            <List size={48} className="mx-auto text-stone-300 mb-4" />
            <p className="text-stone-400 font-bold">لا توجد أقسام حالياً. يرجى إضافة قسم لبدء عرض المنتجات.</p>
          </div>
        ) : (
          <div className="space-y-16">
            {categories.map((cat) => {
              const catProducts = products.filter(p => p.categoryId === cat.id);
              return (
                <div key={cat.id} className="space-y-8">
                  <div className="flex items-center justify-between border-b-2 border-stone-200 pb-4">
                    <div className="flex items-center gap-3">
                       <div className="w-2 h-8 bg-stone-900 rounded-full"></div>
                       <h4 className="text-2xl font-black text-stone-800">{cat.name}</h4>
                       <span className="bg-stone-100 text-stone-500 px-3 py-1 rounded-full text-xs font-bold">{catProducts.length} قطعة</span>
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => handleAddNew(cat.id)}
                          className="p-2 text-stone-400 hover:text-stone-900 hover:bg-white rounded-lg transition-all"
                          title="إضافة منتج لهذا القسم"
                        >
                          <Plus size={20} />
                        </button>
                        <button 
                          onClick={() => handleDeleteCategory(cat.id)}
                          className="p-2 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          title="حذف القسم"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}
                  </div>

                  {catProducts.length === 0 ? (
                    <div className="text-center py-10 opacity-30 italic font-medium">هذا القسم لا يحتوي على منتجات حالياً.</div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                      {catProducts.map((item) => {
                        const discount = calculateDiscount(item.price, item.oldPrice);
                        return (
                          <div 
                            key={item.id} 
                            onClick={() => setViewingItem(item)}
                            className="group flex flex-col animate-in zoom-in duration-500 cursor-pointer"
                          >
                            <div className="relative overflow-hidden rounded-[2.5rem] aspect-[3/4] mb-5 shadow-xl border border-stone-200 bg-white transition-all duration-500">
                              <img 
                                src={item.image} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                alt={item.name}
                              />
                              
                              {discount && (
                                <div className="absolute top-5 right-5 bg-red-600 text-white px-3 py-1 rounded-full shadow-lg text-[10px] font-black flex items-center gap-1">
                                  <Percent size={12} />
                                  خصم {discount}%
                                </div>
                              )}

                              {item.price && (
                                <div className="absolute bottom-5 left-5 flex flex-col items-start gap-1">
                                  {item.oldPrice && parseFloat(item.oldPrice) > parseFloat(item.price) && (
                                    <span className="bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-lg text-[10px] line-through text-stone-400 font-bold ml-1">
                                      {item.oldPrice} ج.م
                                    </span>
                                  )}
                                  <div className="bg-stone-900/95 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-black text-white shadow-2xl transition-colors">
                                    {item.price} ج.م
                                  </div>
                                </div>
                              )}
                              
                              {isAdmin && (
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4 space-x-reverse backdrop-blur-[2px]">
                                  <button onClick={(e) => handleEdit(e, item)} className="p-4 bg-white text-stone-900 rounded-full hover:scale-110 transition-all shadow-2xl">
                                    <Edit2 size={20} />
                                  </button>
                                  <button onClick={(e) => handleDelete(e, item.id)} className="p-4 bg-white text-red-600 rounded-full hover:scale-110 transition-all shadow-2xl">
                                    <Trash2 size={20} />
                                  </button>
                                </div>
                              )}
                              
                              <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-black/60 to-transparent">
                                 <p className="text-white text-center text-[10px] font-black uppercase tracking-[0.2em]">عرض التفاصيل الكاملة</p>
                              </div>
                            </div>
                            <div className="px-2 mb-4">
                              <h4 className="font-black text-xl text-stone-900 transition-colors truncate">{item.name}</h4>
                              <p className="text-sm text-stone-500 font-bold tracking-tight">{item.designer}</p>
                            </div>
                            <button 
                              onClick={(e) => handleAddToCart(e, item)}
                              className="mx-1 bg-stone-900 text-white py-4 rounded-[1.5rem] text-sm font-black flex items-center justify-center space-x-3 space-x-reverse hover:opacity-90 transition-all active:scale-95 shadow-xl border border-stone-800"
                            >
                              <ShoppingCart size={18} />
                              <span>إضافة لطلبك</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Categories Management Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-lg z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-8 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black brand">إدارة القوائم (الأقسام)</h3>
              <button onClick={() => setIsCategoryModalOpen(false)}><X size={24} /></button>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newCategoryName}
                  onChange={e => setNewCategoryName(e.target.value)}
                  className="flex-1 p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-bold"
                  placeholder="اسم القسم الجديد..."
                />
                <button 
                  onClick={handleAddCategory}
                  className="bg-stone-900 text-white p-4 rounded-2xl hover:bg-stone-800"
                >
                  <Plus size={24} />
                </button>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                {categories.map(cat => (
                  <div key={cat.id} className="flex items-center justify-between p-4 bg-stone-50 rounded-2xl border border-stone-100">
                    <span className="font-bold text-stone-700">{cat.name}</span>
                    <button 
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="text-stone-300 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product View Modal */}
      {viewingItem && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-md z-[110] flex items-center justify-center p-4 md:p-10 transition-all overflow-y-auto" onClick={() => setViewingItem(null)}>
          <div 
            className="bg-white w-full max-w-5xl rounded-[3rem] shadow-2xl overflow-hidden relative border border-stone-200 animate-in zoom-in duration-300"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setViewingItem(null)}
              className="absolute top-6 left-6 z-20 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:rotate-90 transition-all text-stone-900 border border-stone-100"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              <div className="md:w-1/2 aspect-[3/4] md:aspect-auto relative bg-black">
                <img 
                  src={viewingItem.image} 
                  alt={viewingItem.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:w-1/2 p-8 md:p-14 flex flex-col bg-stone-50">
                <div className="mb-auto">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-stone-500 text-[10px] font-bold tracking-widest uppercase">التصميم الحصري للمنصة</span>
                    <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[10px] font-black">{categories.find(c => c.id === viewingItem.categoryId)?.name}</span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-black text-stone-900 brand mb-2 leading-tight">
                    {viewingItem.name}
                  </h2>
                  <p className="text-xl text-amber-700 font-black mb-8 italic">
                    بأنامل المصمم: {viewingItem.designer}
                  </p>

                  <div className="space-y-6 mb-10">
                    <div className="flex items-start gap-3">
                       <Info className="text-stone-400 shrink-0 mt-1" size={20} />
                       <p className="text-stone-600 leading-relaxed font-medium">
                         {viewingItem.description || "هذا التصميم يمثل قمة الترف العصري، حيث تتداخل الخامات الفاخرة لتخلق قطعة فنية تليق بإطلالاتك الاستثنائية."}
                       </p>
                    </div>
                    {viewingItem.oldPrice && parseFloat(viewingItem.oldPrice) > parseFloat(viewingItem.price || '0') && (
                      <div className="flex items-center gap-3 text-red-600 bg-red-50 p-3 rounded-xl border border-red-100">
                        <Tag size={18} />
                        <span className="text-xs font-black">وفر الآن مبلغ {parseFloat(viewingItem.oldPrice) - parseFloat(viewingItem.price || '0')} ج.م عند الطلب اليوم!</span>
                      </div>
                    )}
                    <div className="flex items-center gap-3 text-stone-800">
                       <CheckCircle className="text-green-600" size={18} />
                       <span className="text-sm font-bold">متوفر للتوصيل الفوري داخل مصر</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-stone-200">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-center sm:text-right">
                      <p className="text-xs font-black text-stone-400 uppercase tracking-widest mb-1">القيمة</p>
                      <div className="flex items-baseline gap-2">
                        <p className="text-4xl font-black text-stone-900">{viewingItem.price} <span className="text-lg">ج.م</span></p>
                        {viewingItem.oldPrice && parseFloat(viewingItem.oldPrice) > parseFloat(viewingItem.price || '0') && (
                           <p className="text-lg text-stone-400 line-through font-bold">{viewingItem.oldPrice} ج.م</p>
                        )}
                      </div>
                    </div>
                    <button 
                      onClick={(e) => {
                        handleAddToCart(e, viewingItem);
                        setViewingItem(null);
                      }}
                      className="w-full sm:w-auto px-10 py-5 bg-stone-900 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-2xl"
                    >
                      <ShoppingCart size={24} />
                      اقتنيها الآن
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && editingItem && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-lg z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl p-10 relative border border-stone-200 animate-in zoom-in duration-300 transition-colors">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-8 left-8 p-3 bg-stone-100 rounded-full hover:rotate-90 transition-all">
              <X size={20} className="text-stone-900" />
            </button>
            <h3 className="text-3xl font-black mb-8 brand text-stone-900">إعداد بيانات الموديل</h3>
            
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Image Section */}
                <div className="flex flex-col items-center gap-4 shrink-0">
                  <div 
                    onClick={triggerFileInput}
                    className="relative group cursor-pointer w-40 h-56 rounded-3xl overflow-hidden border-4 border-stone-100 shadow-lg hover:border-stone-900 transition-all"
                  >
                    <img src={editingItem.image} className="w-full h-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                      <Camera className="text-white mb-2" size={24} />
                      <span className="text-white text-[8px] font-bold">تغيير الصورة</span>
                    </div>
                  </div>
                  <button onClick={triggerFileInput} className="text-stone-600 font-bold text-[10px] flex items-center gap-2 px-3 py-1.5 bg-stone-50 rounded-full">
                    <UploadCloud size={14} /> رفع صورة
                  </button>
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                </div>

                {/* Details Section */}
                <div className="flex-1 space-y-4">
                  <div>
                    <label className="block text-[10px] font-black text-stone-400 uppercase mb-1 mr-2">اسم الموديل</label>
                    <input 
                      type="text" 
                      value={editingItem.name}
                      onChange={e => setEditingItem({...editingItem, name: e.target.value})}
                      className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-bold text-sm"
                      placeholder="مثال: فستان اللؤلؤ"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-stone-400 uppercase mb-1 mr-2">السعر الحالي</label>
                      <input 
                        type="text" 
                        value={editingItem.price}
                        onChange={e => setEditingItem({...editingItem, price: e.target.value})}
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-black text-stone-900"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-stone-400 uppercase mb-1 mr-2">السعر قبل الخصم (اختياري)</label>
                      <input 
                        type="text" 
                        value={editingItem.oldPrice}
                        onChange={e => setEditingItem({...editingItem, oldPrice: e.target.value})}
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-bold text-red-600"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-stone-400 uppercase mb-1 mr-2">المصمم</label>
                      <input 
                        type="text" 
                        value={editingItem.designer}
                        onChange={e => setEditingItem({...editingItem, designer: e.target.value})}
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-bold text-sm text-amber-700"
                        placeholder="اسم المصمم..."
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-stone-400 uppercase mb-1 mr-2">القسم / القائمة</label>
                      <select 
                        value={editingItem.categoryId}
                        onChange={e => setEditingItem({...editingItem, categoryId: e.target.value})}
                        className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-bold text-sm"
                      >
                        <option value="">اختر القسم...</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-stone-400 uppercase mb-1 mr-2">الوصف</label>
                    <textarea 
                      value={editingItem.description}
                      onChange={e => setEditingItem({...editingItem, description: e.target.value})}
                      className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none font-medium text-sm h-24 resize-none"
                      placeholder="تحدث عن تفاصيل التصميم..."
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={handleSave}
                  className="w-full bg-stone-900 text-white py-6 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:opacity-90 shadow-2xl border border-stone-800"
                >
                  <Save size={24} />
                  حفظ البيانات النهائية
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
