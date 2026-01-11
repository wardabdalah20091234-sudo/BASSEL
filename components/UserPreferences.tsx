
import React, { useState } from 'react';
import { Sun, Moon, Type, CheckCircle2, Monitor, Save, Sparkles, MoonStar, Palette } from 'lucide-react';

interface UserPreferencesProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  fontSize: 'sm' | 'base' | 'lg';
  setFontSize: (size: 'sm' | 'base' | 'lg') => void;
}

const UserPreferences: React.FC<UserPreferencesProps> = ({ theme, setTheme, fontSize, setFontSize }) => {
  const [tempTheme, setTempTheme] = useState<'light' | 'dark'>(theme);
  const [tempFontSize, setTempFontSize] = useState<'sm' | 'base' | 'lg'>(fontSize);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // تحديث الثيم فوراً قبل انتهاء الأنيكيشن لضمان الاستجابة البصرية
    setTheme(tempTheme);
    setFontSize(tempFontSize);
    
    setTimeout(() => {
      setIsSaving(false);
    }, 600);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 bg-white dark:bg-black p-8 rounded-[3rem] transition-colors duration-500" dir="rtl">
      <div className="text-center space-y-4">
        <div className="inline-flex p-5 bg-white dark:bg-stone-900 rounded-full text-black dark:text-white mb-2 shadow-xl border border-black dark:border-white">
          <Palette size={40} className="text-amber-500" />
        </div>
        <h2 className="text-4xl font-black text-black dark:text-white brand tracking-tighter">تخصيص الهوية البصرية</h2>
        <p className="text-stone-500 dark:text-stone-400 text-sm font-bold uppercase tracking-widest">تحكم في التباين والخطوط بلمسة واحدة</p>
      </div>

      <div className="grid gap-8">
        {/* Theme Selection - Absolute Contrast */}
        <div className="bg-white dark:bg-black p-10 rounded-[3.5rem] shadow-2xl border border-black dark:border-white transition-all duration-500">
          <h3 className="text-xl font-bold text-black dark:text-white flex items-center gap-3 mb-10">
            <Monitor className="text-amber-500" size={24} />
            وضعية الشاشة
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {/* Morning Mode */}
            <button 
              onClick={() => setTempTheme('light')}
              className={`relative p-10 rounded-[3rem] border-4 transition-all flex flex-col items-center gap-6 group shadow-2xl ${
                tempTheme === 'light' 
                ? 'border-black bg-white scale-105' 
                : 'border-transparent bg-stone-50 dark:bg-stone-900 opacity-30 hover:opacity-100'
              }`}
            >
              <div className={`p-8 rounded-full transition-all duration-500 ${tempTheme === 'light' ? 'bg-black text-white shadow-xl rotate-12' : 'bg-stone-200 text-stone-400'}`}>
                <Sun size={40} />
              </div>
              <div className="text-center">
                <span className={`block font-black text-2xl ${tempTheme === 'light' ? 'text-black' : 'text-stone-500'}`}>الوضع الصباحي</span>
                <span className="text-xs text-stone-400 font-bold uppercase mt-2">White Pure</span>
              </div>
              {tempTheme === 'light' && <CheckCircle2 className="absolute top-8 left-8 text-black animate-in zoom-in" size={32} />}
            </button>

            {/* Night Mode */}
            <button 
              onClick={() => setTempTheme('dark')}
              className={`relative p-10 rounded-[3rem] border-4 transition-all flex flex-col items-center gap-6 group shadow-2xl ${
                tempTheme === 'dark' 
                ? 'border-white bg-black scale-105 shadow-white/10' 
                : 'border-transparent bg-stone-50 dark:bg-stone-900 opacity-30 hover:opacity-100'
              }`}
            >
              <div className={`p-8 rounded-full transition-all duration-500 ${tempTheme === 'dark' ? 'bg-white text-black shadow-2xl -rotate-12' : 'bg-stone-200 dark:bg-stone-800 text-stone-500'}`}>
                <MoonStar size={40} />
              </div>
              <div className="text-center">
                <span className={`block font-black text-2xl ${tempTheme === 'dark' ? 'text-white' : 'text-stone-500'}`}>الوضع الليلي</span>
                <span className="text-xs text-stone-400 font-bold uppercase mt-2">Deep Black</span>
              </div>
              {tempTheme === 'dark' && <CheckCircle2 className="absolute top-8 left-8 text-white animate-in zoom-in" size={32} />}
            </button>
          </div>
        </div>

        {/* Font Selection */}
        <div className="bg-white dark:bg-black p-10 rounded-[3.5rem] shadow-2xl border border-black dark:border-white space-y-10 transition-all duration-500">
          <h3 className="text-xl font-bold text-black dark:text-white flex items-center gap-3">
            <Type className="text-amber-500" size={24} />
            حجم نصوص المنصة
          </h3>
          
          <div className="flex p-3 bg-stone-50 dark:bg-stone-900 rounded-[2.5rem] gap-4 shadow-inner border border-stone-100 dark:border-stone-800">
            {[
              { id: 'sm', label: 'دقيق', size: 'text-xs' },
              { id: 'base', label: 'متوازن', size: 'text-sm' },
              { id: 'lg', label: 'بارز', size: 'text-lg' }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setTempFontSize(s.id as any)}
                className={`flex-1 py-6 px-8 rounded-[2rem] font-black transition-all duration-300 ${
                  tempFontSize === s.id 
                  ? 'bg-black dark:bg-white text-white dark:text-black shadow-2xl scale-[1.05]' 
                  : 'text-stone-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <span className={s.size}>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="pt-6 relative flex flex-col items-center">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className={`w-full max-w-lg py-8 rounded-[3rem] font-black text-2xl flex items-center justify-center gap-5 shadow-2xl transition-all active:scale-95 group relative overflow-hidden border-2 ${
              isSaving 
              ? 'bg-stone-200 dark:bg-stone-800 text-stone-400 cursor-not-allowed border-transparent' 
              : 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white hover:opacity-90'
            }`}
          >
            {isSaving ? (
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 border-4 border-stone-400 border-t-transparent rounded-full animate-spin"></div>
                <span>جاري الحفظ...</span>
              </div>
            ) : (
              <>
                <Save size={32} />
                حفظ الإعدادات
                <Sparkles size={24} className="text-amber-500 animate-pulse" />
              </>
            )}
          </button>
          
          {tempTheme !== theme && !isSaving && (
            <div className="mt-6 bg-amber-500 text-black text-xs font-black px-8 py-3 rounded-full shadow-2xl animate-bounce uppercase tracking-widest border-2 border-black">
              اضغط لحفظ التغييرات الجديدة
            </div>
          )}

          <p className="text-[10px] text-stone-400 dark:text-stone-600 mt-10 font-bold uppercase tracking-[0.5em] text-center">
            ALBAWASEL - PURE CONTRAST CORE
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserPreferences;
