
import React, { useState, useEffect, useRef } from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, User, MapPin, Phone, CheckCircle, Info, Map as MapIcon, AlertTriangle, Globe, AlertCircle } from 'lucide-react';
import { FashionItem } from '../types';
import L from 'leaflet';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: FashionItem[];
  onRemove: (index: number) => void;
  onConfirmOrder: (data: { name: string, address: string, phone: string }) => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cartItems, onRemove, onConfirmOrder }) => {
  const [step, setStep] = useState<'view' | 'info' | 'map'>('view');
  const [formData, setFormData] = useState({ 
    name: '', 
    phone: '',
    addressDescription: ''
  });
  const [coords, setCoords] = useState<[number, number]>([30.0444, 31.2357]); // القاهرة كموقع افتراضي
  const [locationError, setLocationError] = useState<string | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const total = cartItems.reduce((sum, item) => sum + (parseFloat(item.price || '0')), 0);

  // دالة التحقق من الحدود الجغرافية لمصر
  const isLocationInEgypt = (lat: number, lng: number) => {
    // الحدود التقريبية لجمهورية مصر العربية
    const minLat = 22.0;
    const maxLat = 31.8;
    const minLng = 24.5;
    const maxLng = 37.0;
    
    return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
  };

  useEffect(() => {
    if (step === 'map' && isOpen) {
      setTimeout(() => {
        if (!mapRef.current) {
          mapRef.current = L.map('map-container').setView(coords, 6);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap'
          }).addTo(mapRef.current);

          markerRef.current = L.marker(coords, { draggable: true }).addTo(mapRef.current);
          
          const validatePosition = (lat: number, lng: number) => {
            if (!isLocationInEgypt(lat, lng)) {
              setLocationError("المكان غير متاح حالياً. التوصيل متاح داخل مصر فقط.");
            } else {
              setLocationError(null);
            }
          };

          markerRef.current.on('dragend', (e) => {
            const pos = e.target.getLatLng();
            setCoords([pos.lat, pos.lng]);
            validatePosition(pos.lat, pos.lng);
          });

          mapRef.current.on('click', (e) => {
            const { lat, lng } = e.latlng;
            markerRef.current?.setLatLng([lat, lng]);
            setCoords([lat, lng]);
            validatePosition(lat, lng);
          });
          
          // التحقق الأولي
          validatePosition(coords[0], coords[1]);
        }
      }, 100);
    }
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [step, isOpen]);

  if (!isOpen) return null;

  const isInfoValid = formData.name.trim().length >= 3 && formData.phone.trim().length >= 11;

  const handleFinalSubmit = () => {
    if (!isLocationInEgypt(coords[0], coords[1])) {
      alert("المكان غير متاح حالياً. يرجى اختيار موقع داخل حدود مصر.");
      return;
    }

    const finalAddress = `إحداثيات: ${coords[0].toFixed(4)}, ${coords[1].toFixed(4)} - مصر - ${formData.addressDescription || 'لا توجد تفاصيل إضافية'}`;
    onConfirmOrder({
      name: formData.name,
      phone: formData.phone,
      address: finalAddress
    });
    
    setStep('view');
    setFormData({ name: '', phone: '', addressDescription: '' });
    setCoords([30.0444, 31.2357]);
    setLocationError(null);
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        <div className="p-6 border-b flex items-center justify-between bg-stone-50">
          <div className="flex items-center space-x-3 space-x-reverse">
            <ShoppingBag className="text-stone-800" />
            <h2 className="text-xl font-bold text-stone-800">
              {step === 'view' ? 'عربة التسوق' : step === 'info' ? 'البيانات الشخصية' : 'تحديد الموقع'}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
            <X size={20} className="text-stone-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {step === 'view' && (
            <div className="space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full py-20 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center">
                    <ShoppingBag size={40} className="text-stone-200" />
                  </div>
                  <p className="text-stone-500 font-bold">العربة فارغة حالياً</p>
                </div>
              ) : (
                cartItems.map((item, index) => (
                  <div key={index} className="flex space-x-4 space-x-reverse animate-in fade-in slide-in-from-bottom-2">
                    <img src={item.image} className="w-20 h-24 rounded-xl object-cover shadow-sm" />
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <h4 className="font-bold text-stone-800 text-sm">{item.name}</h4>
                        <p className="text-xs text-stone-500">{item.designer}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-amber-800 font-bold">{item.price} ج.م</span>
                        <button onClick={() => onRemove(index)} className="text-stone-300 hover:text-red-500">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {step === 'info' && (
            <div className="space-y-6 animate-in slide-in-from-left duration-300">
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex items-start space-x-2 space-x-reverse">
                <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-blue-800 font-bold leading-relaxed">
                  يرجى إدخال بياناتك للتواصل معك وتأكيد الطلب.
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-600 mb-2 block mr-1">الاسم بالكامل <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full p-4 pr-10 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-200"
                    placeholder="أدخل اسمك..."
                  />
                  <User size={18} className="absolute right-3.5 top-4 text-stone-300" />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-stone-600 mb-2 block mr-1">رقم الهاتف <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full p-4 pr-10 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-200"
                    placeholder="01xxxxxxxxx"
                  />
                  <Phone size={18} className="absolute right-3.5 top-4 text-stone-300" />
                </div>
              </div>
            </div>
          )}

          {step === 'map' && (
            <div className="space-y-4 animate-in slide-in-from-left duration-300">
              <div className="bg-stone-900 p-4 rounded-2xl border border-stone-800 flex items-start space-x-2 space-x-reverse shadow-lg">
                <Globe size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[11px] text-stone-200 font-bold leading-relaxed">
                  حدد موقعك على الخريطة. التوصيل متاح لكافة أنحاء <span className="text-amber-500 underline">جمهورية مصر العربية</span> فقط.
                </p>
              </div>

              <div className="relative group">
                <div id="map-container" className="h-[300px] bg-stone-100 border border-stone-200 overflow-hidden shadow-inner rounded-2xl"></div>
                {locationError && (
                  <div className="absolute inset-x-0 bottom-4 mx-4 bg-red-600 text-white p-3 rounded-xl text-xs font-bold flex items-center shadow-xl animate-bounce z-[1000]">
                    <AlertCircle size={14} className="ml-2" />
                    {locationError}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-stone-600 mb-2 block mr-1 uppercase tracking-tight">تفاصيل إضافية (اختياري)</label>
                <textarea 
                  value={formData.addressDescription}
                  onChange={e => setFormData({...formData, addressDescription: e.target.value})}
                  className="w-full p-4 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-200 resize-none h-20"
                  placeholder="مثال: التجمع الخامس، شارع التسعين، عمارة 40..."
                />
              </div>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 border-t bg-white shadow-lg space-y-4">
            <div className="flex justify-between items-center text-stone-800">
              <span className="font-bold text-stone-400 uppercase text-[10px] tracking-wider">الإجمالي المستحق</span>
              <span className="text-2xl font-black text-amber-900">{total.toLocaleString()} ج.م</span>
            </div>
            
            <div className="flex gap-3">
              {step !== 'view' && (
                <button 
                  onClick={() => {
                    setStep(step === 'map' ? 'info' : 'view');
                    setLocationError(null);
                  }}
                  className="flex-1 bg-stone-100 text-stone-600 py-4 rounded-2xl font-bold"
                >
                  رجوع
                </button>
              )}
              
              <button 
                onClick={() => {
                  if (step === 'view') setStep('info');
                  else if (step === 'info') setStep('map');
                  else handleFinalSubmit();
                }}
                disabled={(step === 'info' && !isInfoValid) || (step === 'map' && !!locationError)}
                className={`flex-[2] py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center justify-center space-x-2 space-x-reverse ${
                  ((step === 'info' && !isInfoValid) || (step === 'map' && !!locationError))
                    ? 'bg-stone-200 text-stone-400 cursor-not-allowed shadow-none'
                    : 'bg-stone-900 text-white hover:bg-amber-800'
                }`}
              >
                <span>{step === 'view' ? 'متابعة الطلب' : step === 'info' ? 'تحديد الموقع' : 'تأكيد الشراء النهائي'}</span>
                <ArrowRight size={18} className="rotate-180" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;
