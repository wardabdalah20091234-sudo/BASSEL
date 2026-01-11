
import React, { useState, useEffect, useRef } from 'react';
import { X, Phone, User, MapPin, Send, CheckCircle, AlertCircle, Globe, Sparkles, ShieldCheck, Key, ArrowLeft, Loader2 } from 'lucide-react';
import L from 'leaflet';
import { generateVerificationCode } from '../services/gemini';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (userData: { name: string, phone: string, address: string }) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [step, setStep] = useState<'info' | 'map' | 'verify'>('info');
  const [formData, setFormData] = useState({ name: '', phone: '', addressDescription: '' });
  const [coords, setCoords] = useState<[number, number]>([30.0444, 31.2357]);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [enteredCode, setEnteredCode] = useState('');
  const [isSendingCode, setIsSendingCode] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  const isLocationInEgypt = (lat: number, lng: number) => {
    const minLat = 22.0, maxLat = 31.8, minLng = 24.5, maxLng = 37.0;
    return lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
  };

  useEffect(() => {
    if (step === 'map' && isOpen) {
      setTimeout(() => {
        if (!mapRef.current) {
          mapRef.current = L.map('login-map').setView(coords, 6);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(mapRef.current);
          markerRef.current = L.marker(coords, { draggable: true }).addTo(mapRef.current);
          
          const validate = (lat: number, lng: number) => {
            if (!isLocationInEgypt(lat, lng)) setLocationError("المكان غير متاح حالياً. التسجيل متاح داخل مصر فقط.");
            else setLocationError(null);
          };

          markerRef.current.on('dragend', (e) => {
            const pos = e.target.getLatLng();
            setCoords([pos.lat, pos.lng]);
            validate(pos.lat, pos.lng);
          });

          mapRef.current.on('click', (e) => {
            const { lat, lng } = e.latlng;
            markerRef.current?.setLatLng([lat, lng]);
            setCoords([lat, lng]);
            validate(lat, lng);
          });
        }
      }, 100);
    }
    return () => { if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; } };
  }, [step, isOpen]);

  const handleSendCode = async () => {
    setIsSendingCode(true);
    setVerifyError(null);
    try {
      const code = await generateVerificationCode();
      setGeneratedCode(code);
      setStep('verify');
      // محاكاة إرسال الرسالة للمستخدم (تنبيه للمطور/المستخدم في البيئة التجريبية)
      console.log(`[ALBAWASEL AI OTP]: ${code}`);
      alert(`رمز التحقق الذكي الخاص بك هو: ${code}`);
    } catch (err) {
      setVerifyError("فشل إرسال الرمز، حاول مجدداً.");
    } finally {
      setIsSendingCode(false);
    }
  };

  const handleVerify = () => {
    if (enteredCode === generatedCode) {
      const finalAddress = `إحداثيات: ${coords[0].toFixed(4)}, ${coords[1].toFixed(4)} - ${formData.addressDescription || 'لا توجد تفاصيل إضافية'}`;
      onLoginSuccess({
        name: formData.name,
        phone: formData.phone,
        address: finalAddress
      });
      onClose();
    } else {
      setVerifyError("رمز التحقق غير صحيح، يرجى التأكد وإعادة المحاولة.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-md animate-in fade-in" onClick={onClose} />
      
      <div className="relative w-full max-w-lg bg-white rounded-[3rem] shadow-2xl flex flex-col overflow-hidden animate-in zoom-in duration-300">
        <div className="p-8 border-b flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-stone-900 rounded-2xl text-white shadow-lg">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-stone-900 brand">تسجيل الدخول</h2>
              <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">تأمين الهوية الرقمية</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-white rounded-full shadow-sm hover:rotate-90 transition-all border border-stone-100">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          {step === 'info' && (
            <div className="space-y-6 animate-in slide-in-from-left">
               <div>
                  <label className="text-xs font-black text-stone-400 mb-2 block mr-1 uppercase">الاسم بالكامل</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full p-5 pr-12 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 font-bold"
                      placeholder="أدخل اسمك..."
                    />
                    <User size={20} className="absolute right-4 top-5 text-stone-300" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-black text-stone-400 mb-2 block mr-1 uppercase">رقم الهاتف</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-5 pr-12 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 font-bold"
                      placeholder="01xxxxxxxxx"
                    />
                    <Phone size={20} className="absolute right-4 top-5 text-stone-300" />
                  </div>
                </div>
                <button 
                  disabled={!formData.name || !formData.phone}
                  onClick={() => setStep('map')}
                  className="w-full bg-stone-900 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 hover:opacity-90 disabled:opacity-30 transition-all"
                >
                  الخطوة التالية: الموقع <MapPin size={20} />
                </button>
            </div>
          )}

          {step === 'map' && (
            <div className="space-y-4 animate-in slide-in-from-left">
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-start gap-3">
                <Globe size={20} className="text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] text-amber-900 font-bold leading-relaxed">
                   حدد موقعك بدقة على الخريطة. التوصيل متاح حالياً داخل <span className="underline">مصر</span> فقط لضمان الجودة.
                </p>
              </div>

              <div className="relative">
                <div id="login-map" className="h-[250px] bg-stone-100 rounded-3xl border border-stone-200 z-10"></div>
                {locationError && (
                  <div className="absolute inset-0 z-[1000] bg-red-600/90 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 rounded-3xl animate-in fade-in">
                    <AlertCircle size={48} className="text-white mb-3" />
                    <p className="text-white font-black text-sm">{locationError}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-black text-stone-400 mb-2 block mr-1 uppercase">تفاصيل إضافية (اختياري)</label>
                <textarea 
                  value={formData.addressDescription}
                  onChange={e => setFormData({...formData, addressDescription: e.target.value})}
                  className="w-full p-5 bg-stone-50 border border-stone-200 rounded-2xl outline-none focus:ring-2 focus:ring-stone-900 font-bold h-24 resize-none"
                  placeholder="مثال: الشقة رقم 4، الطابق الثاني، علامة مميزة بجوار..."
                />
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep('info')} className="flex-1 bg-stone-100 text-stone-600 py-5 rounded-2xl font-black">رجوع</button>
                <button 
                  disabled={!!locationError}
                  onClick={handleSendCode}
                  className="flex-[2] bg-stone-900 text-white py-5 rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl"
                >
                  {isSendingCode ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
                  إرسال رمز التحقق
                </button>
              </div>
            </div>
          )}

          {step === 'verify' && (
            <div className="space-y-8 animate-in slide-in-from-left py-4">
              <div className="text-center space-y-2">
                <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Key size={32} className="animate-pulse" />
                </div>
                <h3 className="text-xl font-black text-stone-900">رمز التحقق الذكي</h3>
                <p className="text-xs text-stone-500 font-bold">تم إرسال رمز مكون من 6 أرقام إلى هاتفك {formData.phone}</p>
              </div>

              <div>
                <input 
                  type="text"
                  maxLength={6}
                  value={enteredCode}
                  onChange={e => setEnteredCode(e.target.value)}
                  className="w-full text-center text-4xl font-black tracking-[0.5em] p-6 bg-stone-50 border border-stone-200 rounded-3xl outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="000000"
                />
                {verifyError && <p className="text-red-600 text-[10px] font-bold text-center mt-3">{verifyError}</p>}
              </div>

              <div className="flex flex-col gap-4">
                <button 
                  onClick={handleVerify}
                  disabled={enteredCode.length !== 6}
                  className="w-full bg-stone-900 text-white py-6 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-2xl active:scale-95 transition-all"
                >
                  <CheckCircle size={24} />
                  إتمام التسجيل
                </button>
                <button 
                  onClick={() => setStep('map')}
                  className="text-stone-400 text-xs font-bold hover:text-stone-900 flex items-center justify-center gap-2"
                >
                  <ArrowLeft size={14} /> تعديل البيانات السابقة
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
