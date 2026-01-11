
import React from 'react';
import { Sparkles, Download, Smartphone, Share, CheckCircle } from 'lucide-react';
import { AppSettings } from '../types';

interface AboutProps {
  settings: AppSettings;
  logoUrl: string | null;
}

const About: React.FC<AboutProps> = ({ settings, logoUrl }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-16 py-12 animate-in fade-in duration-700">
      <div className="text-center space-y-6">
        <div className="flex flex-col items-center">
          {logoUrl && (
            <div className="h-40 w-40 rounded-full overflow-hidden mb-6 border-8 border-white shadow-2xl bg-white transition-transform hover:scale-105">
              <img src={logoUrl} alt="Logo" className="h-full w-full object-cover" />
            </div>
          )}
          <h2 className="text-6xl font-bold brand text-stone-900 tracking-tight">{settings.siteName}</h2>
          <div className="h-1 w-24 bg-amber-500 mt-4 rounded-full"></div>
        </div>
        <p className="text-stone-600 leading-loose text-lg font-medium max-w-2xl mx-auto">
          منصة "{settings.siteName}" هي رؤية مستقبلية لعالم الأزياء، حيث نؤمن بأن الإبداع لا حدود له عندما يتناغم الفن الرفيع مع قوة التكنولوجيا والذكاء الاصطناعي.
        </p>
      </div>

      {/* Installation Guide for Browser Users */}
      <div className="bg-stone-900 text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-white to-amber-500"></div>
        <div className="relative z-10 space-y-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-500 rounded-2xl">
              <Smartphone size={24} className="text-stone-900" />
            </div>
            <h3 className="text-2xl font-black brand">ثبت التطبيق على هاتفك مجاناً</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-stone-400 text-sm font-bold">لمستخدمي آيفون (Safari):</p>
              <ul className="space-y-3 text-xs">
                <li className="flex items-center gap-3"><Share size={14} className="text-amber-500" /> اضغط على زر المشاركة في المتصفح</li>
                <li className="flex items-center gap-3"><Download size={14} className="text-amber-500" /> اختر "إضافة إلى الشاشة الرئيسية"</li>
                <li className="flex items-center gap-3"><CheckCircle size={14} className="text-amber-500" /> سيظهر التطبيق على شاشتك فوراً</li>
              </ul>
            </div>
            <div className="space-y-4">
              <p className="text-stone-400 text-sm font-bold">لمستخدمي أندرويد (Chrome):</p>
              <ul className="space-y-3 text-xs">
                <li className="flex items-center gap-3"><Sparkles size={14} className="text-amber-500" /> اضغط على النقاط الثلاث في الزاوية</li>
                <li className="flex items-center gap-3"><Download size={14} className="text-amber-500" /> اختر "تثبيت التطبيق"</li>
                <li className="flex items-center gap-3"><CheckCircle size={14} className="text-amber-500" /> استمتع بتجربة التطبيق الكاملة</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'أصالة التصميم', icon: Sparkles },
          { label: 'ذكاء اصطناعي', icon: CheckCircle },
          { label: 'توصيل محلي', icon: Share },
          { label: 'خصوصية تامة', icon: Smartphone }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-stone-100 text-center shadow-sm hover:shadow-md transition-shadow">
            <item.icon className="mx-auto mb-3 text-amber-600" size={24} />
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-900">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
