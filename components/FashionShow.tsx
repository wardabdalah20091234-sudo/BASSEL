
import React, { useState } from 'react';
import { Film, Play, Loader2, Sparkles, Video, CheckCircle } from 'lucide-react';
import { generateFashionVideo } from '../services/gemini';

const FashionShow: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    
    setLoading(true);
    setVideoUrl(null);
    try {
      const result = await generateFashionVideo({
        prompt: prompt,
        aspectRatio: "9:16",
        resolution: "720p"
      }, (msg) => setStatusMsg(msg));
      
      if (result) {
        setVideoUrl(result);
      } else {
        alert("تعذر الوصول لخدمة التوليد حالياً، يرجى المحاولة لاحقاً.");
      }
    } catch (error: any) {
      console.error("Video Generation Error:", error);
      if (error.message?.includes("Requested entity was not found") || error.message?.includes("API key")) {
        const aistudio = (window as any).aistudio;
        if (aistudio && typeof aistudio.openSelectKey === 'function') {
          await aistudio.openSelectKey();
          alert("نظام العروض الحية يحتاج لتنشيط تقني سريع. يرجى اختيار المفتاح وإعادة المحاولة.");
        }
      } else {
        alert("حدث خطأ تقني في معالجة العرض.");
      }
    } finally {
      setLoading(false);
      setStatusMsg('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="text-center">
        <h2 className="text-5xl font-bold text-stone-800 mb-4 brand flex items-center justify-center">
          <Film className="ml-4 text-stone-400" />
          مختبر العروض الرقمية (مجاني)
        </h2>
        <p className="text-stone-500 max-w-2xl mx-auto font-medium">
          هذه المنطقة مخصصة لإدارة المحتوى المرئي؛ يمكنك توليد عروض أزياء سينمائية كاملة مجاناً لدعم حملاتك التسويقية.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-stone-100 space-y-8 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-2 h-full bg-stone-900"></div>
            
            <div className="space-y-3">
              <label className="text-sm font-black text-stone-700 flex items-center">
                <Sparkles className="h-4 w-4 ml-2 text-amber-500" />
                وصف العرض المطلوب
              </label>
              <textarea
                rows={6}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="أدخل تفاصيل العرض... مثل: ممشى مضاء، عارضة بفستان سهرة أسود، خطوات واثقة..."
                className="w-full p-5 border border-stone-100 rounded-3xl focus:ring-2 focus:ring-stone-900 outline-none text-sm bg-stone-50 resize-none leading-relaxed font-medium"
              />
            </div>

            <div className="p-5 bg-green-50 rounded-[1.5rem] flex items-start space-x-3 space-x-reverse border border-green-100 shadow-sm">
              <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
              <p className="text-[11px] text-green-900 font-black leading-relaxed">
                ميزة "التوليد المفتوح" مفعلة لحسابك كمسؤول. لا توجد تكاليف إضافية لاستخدام هذه الخدمة.
              </p>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !prompt.trim()}
              className="w-full bg-stone-900 text-white py-6 rounded-[2rem] font-black flex items-center justify-center space-x-3 space-x-reverse hover:bg-stone-800 disabled:opacity-50 shadow-2xl transition-all active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin h-6 w-6" /> : <Play className="h-6 w-6 fill-current" />}
              <span className="text-lg">بدء العرض السينمائي</span>
            </button>
          </div>
        </div>

        {/* Video Player Area */}
        <div className="lg:col-span-3">
          <div className="relative aspect-[9/16] max-h-[80vh] mx-auto bg-stone-900 rounded-[3.5rem] overflow-hidden shadow-2xl border-[12px] border-stone-800 ring-4 ring-stone-100 ring-offset-2">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-8">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping bg-amber-500/20 rounded-full"></div>
                  <Video className="h-16 w-16 text-amber-500 relative z-10" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-white text-xl font-bold animate-pulse">{statusMsg || 'جاري ربط الخادم...'}</h3>
                  <div className="w-48 h-1 bg-stone-800 rounded-full mx-auto overflow-hidden">
                    <div className="w-1/2 h-full bg-amber-500 animate-[loading_2s_infinite_linear]"></div>
                  </div>
                </div>
              </div>
            ) : videoUrl ? (
              <video 
                src={videoUrl} 
                className="w-full h-full object-cover" 
                controls 
                autoPlay 
                loop 
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-stone-500 p-12 text-center">
                <div className="p-8 bg-stone-800 rounded-full mb-6">
                  <Film className="h-16 w-16 opacity-30" />
                </div>
                <p className="text-lg font-black opacity-50">بانتظار إبداعك ليظهر هنا فوراً</p>
                <p className="text-xs mt-2 opacity-30">توليد الفيديوهات يتم بأعلى جودة متوفرة (720p)</p>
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

export default FashionShow;
