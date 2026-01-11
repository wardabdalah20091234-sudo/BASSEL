
import React from 'react';
import { Settings, Save, Palette, Globe, MessageSquare, ShieldCheck, RefreshCcw } from 'lucide-react';
import { AppSettings } from '../types';

interface SettingsPageProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ settings, onUpdateSettings }) => {
  const [formData, setFormData] = React.useState<AppSettings>(settings);

  const handleSave = () => {
    onUpdateSettings(formData);
    alert('تم حفظ الإعدادات بنجاح وتحديث نواة النظام.');
  };

  const resetToDefault = () => {
    if(window.confirm('هل أنت متأكد من استعادة الإعدادات الافتراضية؟')) {
      localStorage.removeItem('albawasel_settings');
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-stone-800 brand flex items-center">
            <Settings className="ml-3 text-stone-400" size={28} />
            إعدادات المنصة
          </h2>
          <p className="text-stone-500 mt-1">تحكم في هوية وسلوك تطبيق البواسل</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={resetToDefault}
            className="flex items-center px-4 py-2 text-stone-500 hover:text-red-600 transition-colors text-sm font-bold"
          >
            <RefreshCcw size={16} className="ml-2" />
            استعادة الافتراضي
          </button>
          <button 
            onClick={handleSave}
            className="bg-stone-900 text-white px-6 py-3 rounded-2xl font-bold flex items-center hover:bg-stone-800 shadow-xl transition-all active:scale-95"
          >
            <Save size={18} className="ml-2" />
            حفظ التغييرات
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 space-y-6">
          <h3 className="text-lg font-bold text-stone-800 flex items-center border-b pb-4">
            <Globe className="ml-3 text-blue-500" size={20} />
            الهوية الأساسية
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-400 mb-2 mr-2">اسم المنصة الرسمي</label>
              <input 
                type="text" 
                value={formData.siteName}
                onChange={e => setFormData({...formData, siteName: e.target.value})}
                className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-4 focus:ring-stone-100 font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-400 mb-2 mr-2">رسالة الترحيب التلقائية</label>
              <textarea 
                rows={3}
                value={formData.welcomeMessage}
                onChange={e => setFormData({...formData, welcomeMessage: e.target.value})}
                className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-4 focus:ring-stone-100 resize-none text-sm leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Visual Settings */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 space-y-6">
          <h3 className="text-lg font-bold text-stone-800 flex items-center border-b pb-4">
            <Palette className="ml-3 text-amber-500" size={20} />
            التصميم البصري
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-400 mb-2 mr-2">اللون الأساسي (Tailwind Class)</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={formData.primaryColor}
                  onChange={e => setFormData({...formData, primaryColor: e.target.value})}
                  className="flex-1 p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-4 focus:ring-stone-100 font-mono text-xs"
                  placeholder="e.g. stone-900"
                />
                <div className={`w-14 h-14 rounded-2xl shadow-inner border bg-${formData.primaryColor}`}></div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-400 mb-2 mr-2">لون التمييز (Accent Color)</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={formData.accentColor}
                  onChange={e => setFormData({...formData, accentColor: e.target.value})}
                  className="flex-1 p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-4 focus:ring-stone-100 font-mono text-xs"
                  placeholder="e.g. amber-500"
                />
                <div className={`w-14 h-14 rounded-2xl shadow-inner border bg-${formData.accentColor}`}></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Prompts */}
        <div className="md:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 space-y-6">
          <h3 className="text-lg font-bold text-stone-800 flex items-center border-b pb-4">
            <ShieldCheck className="ml-3 text-green-500" size={20} />
            توجيهات المحرك الذكي (System Instructions)
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-stone-400 mb-2 mr-2">سلوك مساعد المنصة (Guide AI)</label>
              <textarea 
                rows={5}
                value={formData.guideSystemPrompt}
                onChange={e => setFormData({...formData, guideSystemPrompt: e.target.value})}
                className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-4 focus:ring-stone-100 resize-none text-xs leading-relaxed"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-400 mb-2 mr-2">سلوك مستشار الأناقة (Styling AI)</label>
              <textarea 
                rows={5}
                value={formData.assistantSystemPrompt}
                onChange={e => setFormData({...formData, assistantSystemPrompt: e.target.value})}
                className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl outline-none focus:ring-4 focus:ring-stone-100 resize-none text-xs leading-relaxed"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 p-6 rounded-[2rem] border border-amber-100 flex items-center gap-4">
        <div className="p-3 bg-amber-500 rounded-xl text-white">
          <MessageSquare size={20} />
        </div>
        <p className="text-xs text-amber-900 font-bold leading-relaxed">
          نصيحة المهندس: يمكنك دائماً استخدام "المهندس الرقمي" لتعديل هذه الإعدادات عبر الأوامر الصوتية أو النصية إذا كنت تفضل التفاعل الطبيعي.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;
