
import React, { useState } from 'react';
import { Palette, Download, Share2, Loader2, Sparkles, Image as ImageIcon, CheckCircle } from 'lucide-react';
import { generateFashionDesign } from '../services/gemini';

const AIDesigner: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "3:4" | "4:3" | "9:16" | "16:9">("3:4");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setStatusMsg('جاري حياكة تصميمك الفريد...');
    
    try {
      const result = await generateFashionDesign({ prompt, aspectRatio });
      setGeneratedImage(result);
    } catch (error: any) {
      console.error("Generation Error:", error);
      if (error.message?.includes("Requested entity was not found") || error.message?.includes("API key")) {
        const aistudio = (window as any).aistudio;
        if (aistudio && typeof aistudio.openSelectKey === 'function') {
          await aistudio.openSelectKey();
          alert("نظام التوليد يحتاج لتنشيط سريع. يرجى إعادة المحاولة الآن بعد اختيار المفتاح.");
        }
      } else {
        alert('عذراً، حدث خطأ تقني أثناء التوليد. يرجى المحاولة مرة أخرى.');
      }
    } finally {
      setLoading(false);
      setStatusMsg('');
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="text-center mb-10">
        <h2 className="text-5xl font-black text-stone-900 mb-4 flex items-center justify-center brand">
          <Palette className="ml-4 text-amber-600" size={40} />
          المصمم الذكي (وضع المشرف)
        </h2>
        <p className="text-stone-500 font-medium">ميزة توليد الصور السينمائية متاحة لك <span className="text-amber-600 font-black">مجاناً</span> كمسؤول عن المنصة</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-10 items-start">
        {/* Controls Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-stone-100 space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-full bg-stone-900"></div>
            
            <div className="space-y-3">
              <label className="text-xs font-black text-stone-400 uppercase tracking-widest mr-2">وصف المشهد الفني</label>
              <textarea
                rows={5}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: فستان ملكي مرصع بالياقوت الأحمر..."
                className="w-full p-5 bg-stone-50 border border-stone-200 rounded-3xl outline-none focus:ring-2 focus:ring-stone-900 font-bold text-sm leading-relaxed"
              />
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-stone-400 uppercase tracking-widest mr-2">الأبعاد</label>
              <div className="grid grid-cols-3 gap-3">
                {["1:1", "3:4", "9:16"].map(ratio => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio as any)}
                    className={`py-3 text-[10px] font-black border rounded-xl transition-all ${
                      aspectRatio === ratio ? 'bg-stone-900 text-white border-stone-900 shadow-lg scale-105' : 'bg-white text-stone-400 border-stone-100 hover:border-stone-200'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-3">
              <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={16} />
              <p className="text-[10px] text-green-900 font-bold leading-relaxed">
                هذه الميزة مفتوحة بالكامل لصلاحيات المشرف. التوليد يتم عبر خوادم الذكاء الاصطناعي الفائقة.
              </p>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`w-full py-5 rounded-[1.8rem] font-black text-lg flex items-center justify-center gap-4 transition-all shadow-2xl active:scale-95 ${loading ? 'bg-stone-100 text-stone-400' : 'bg-stone-900 text-white hover:opacity-90'}`}
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
              <span>{loading ? 'جاري التحضير...' : 'توليد التصميم'}</span>
            </button>
          </div>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-3">
          <div className={`relative rounded-[3.5rem] bg-stone-100 border-8 border-white shadow-2xl overflow-hidden min-h-[500px] flex items-center justify-center transition-all duration-700 ${aspectRatio === '9:16' ? 'aspect-[9/16] max-h-[80vh] mx-auto' : 'aspect-[4/3] w-full'}`}>
            {loading ? (
              <div className="p-10 text-center space-y-6 flex flex-col items-center">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping bg-amber-500/20 rounded-full"></div>
                  <div className="p-6 bg-white rounded-full shadow-2xl relative z-10">
                    <ImageIcon className="text-amber-600 animate-pulse" size={48} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-black text-stone-900 mb-2">{statusMsg || 'جاري المعالجة الرقمية...'}</h3>
                  <div className="w-48 h-1.5 bg-stone-200 rounded-full mx-auto overflow-hidden">
                    <div className="w-1/2 h-full bg-stone-900 animate-[loading_1.5s_infinite_linear]"></div>
                  </div>
                </div>
              </div>
            ) : generatedImage ? (
              <div className="w-full h-full relative group">
                <img 
                  src={generatedImage} 
                  alt="Generated Fashion" 
                  className="w-full h-full object-cover animate-in fade-in zoom-in duration-500"
                />
                <div className="absolute bottom-10 inset-x-0 px-10 flex gap-4 translate-y-20 group-hover:translate-y-0 transition-transform duration-500">
                  <button className="flex-1 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center justify-center gap-2 font-black text-xs hover:bg-white transition-all shadow-xl"><Download size={16} /> حفظ</button>
                  <button className="flex-1 bg-white/90 backdrop-blur-md p-4 rounded-2xl flex items-center justify-center gap-2 font-black text-xs hover:bg-white transition-all shadow-xl"><Share2 size={16} /> مشاركة</button>
                </div>
              </div>
            ) : (
              <div className="p-10 text-center space-y-6 opacity-30 flex flex-col items-center">
                <div className="p-8 bg-stone-200 rounded-full">
                   <ImageIcon size={64} />
                </div>
                <p className="font-black text-lg max-w-xs leading-relaxed">أدخل وصفاً لما يدور في مخيلتك وسنقوم بتجسيده لك فوراً</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default AIDesigner;
