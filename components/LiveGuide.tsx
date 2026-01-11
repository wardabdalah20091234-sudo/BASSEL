
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, MessageSquare, ShieldCheck, Globe, HelpCircle, ArrowLeft } from 'lucide-react';
import { getAppGuideResponse } from '../services/gemini';
import { ChatMessage, AppSettings } from '../types';

interface LiveGuideProps {
  settings: AppSettings;
}

const LiveGuide: React.FC<LiveGuideProps> = ({ settings }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'أهلاً بك في منصة البواسل للأزياء الراقية. أنا مساعدك الرقمي هنا لإرشادك حول كل ما نقدمه من ابتكارات. كيف يمكنني مساعدتك اليوم؟' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    "ما هو المصمم الذكي؟",
    "كيف أشاهد عروض الأزياء؟",
    "هل متاح توصيل خارج مصر؟",
    "كيف أطلب قطعة معينة؟"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string) => {
    const msg = text || input;
    if (!msg.trim() || loading) return;

    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setLoading(true);

    try {
      // Fix: Provide both userPrompt and systemPrompt to satisfy service signature.
      const response = await getAppGuideResponse(msg, settings.guideSystemPrompt);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'عذراً، أواجه صعوبة في الاتصال حالياً. يرجى المحاولة لاحقاً.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500" dir="rtl">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-stone-800 brand flex items-center justify-center">
          <MessageSquare className="ml-3 text-amber-600" />
          مساعد البواسل الذكي
        </h2>
        <p className="text-stone-500 text-sm">دردشة فورية للإجابة على كافة استفساراتك حول المنصة</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-stone-100 flex flex-col h-[600px] overflow-hidden">
        {/* Chat Header */}
        <div className="p-5 border-b bg-stone-50/50 flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center shadow-lg">
              <Bot className="text-white" size={20} />
            </div>
            <div>
              <p className="font-bold text-stone-800 text-sm">الدعم الرقمي</p>
              <p className="text-[10px] text-green-600 font-bold flex items-center">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full ml-1 animate-pulse"></span>
                متصل الآن
              </p>
            </div>
          </div>
          <HelpCircle size={18} className="text-stone-300" />
        </div>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-stone-50/30">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
              <div className={`flex items-start max-w-[85%] ${msg.role === 'user' ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                  msg.role === 'user' ? 'bg-stone-200 ml-3' : 'bg-amber-100 mr-3'
                }`}>
                  {msg.role === 'user' ? <User size={14} className="text-stone-600" /> : <Bot size={14} className="text-amber-700" />}
                </div>
                <div className={`p-4 rounded-3xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-white text-stone-800 border border-stone-100' 
                    : 'bg-stone-900 text-white font-medium rounded-tr-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-end">
              <div className="bg-stone-900/5 p-4 rounded-2xl flex space-x-2 space-x-reverse items-center">
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions & Input */}
        <div className="p-6 border-t bg-white">
          {messages.length < 3 && (
            <div className="flex flex-wrap gap-2 mb-4 justify-center">
              {quickActions.map((action, i) => (
                <button 
                  key={i}
                  onClick={() => handleSend(action)}
                  className="text-[11px] font-bold px-4 py-2 bg-stone-50 text-stone-600 border border-stone-200 rounded-full hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all active:scale-95"
                >
                  {action}
                </button>
              ))}
            </div>
          )}
          
          <div className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend('')}
              placeholder="اكتب استفسارك هنا..."
              className="w-full pr-6 pl-14 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-4 focus:ring-stone-100 outline-none text-sm font-medium transition-all"
            />
            <button
              onClick={() => handleSend('')}
              disabled={loading || !input.trim()}
              className="absolute left-2 p-3 bg-stone-900 text-white rounded-xl hover:bg-amber-700 disabled:bg-stone-200 transition-all shadow-lg group"
            >
              <Send size={18} className="group-active:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="flex justify-center gap-8 opacity-50">
        <div className="flex items-center text-[10px] font-bold text-stone-500">
          <ShieldCheck size={14} className="ml-1 text-green-600" />
          محادثة آمنة وخصوصية
        </div>
        <div className="flex items-center text-[10px] font-bold text-stone-500">
          <Globe size={14} className="ml-1 text-blue-600" />
          دليل شامل للمنصة
        </div>
        <div className="flex items-center text-[10px] font-bold text-stone-500">
          <Sparkles size={14} className="ml-1 text-amber-600" />
          مدعوم بذكاء Gemini
        </div>
      </div>
    </div>
  );
};

export default LiveGuide;
