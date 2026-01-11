
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { getStylingAdvice } from '../services/gemini';
import { ChatMessage, AppSettings } from '../types';

interface FashionAssistantProps {
  settings: AppSettings;
}

const FashionAssistant: React.FC<FashionAssistantProps> = ({ settings }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'أهلاً بك في ركن الأناقة. كيف يمكنني مساعدتك اليوم في اختيار إطلالتك؟' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      // Fix: Use settings.assistantSystemPrompt which is a string to satisfy getStylingAdvice signature.
      const response = await getStylingAdvice(userMsg, settings.assistantSystemPrompt);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'حدث خطأ ما، يرجى المحاولة لاحقاً.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl flex flex-col h-[600px] max-w-2xl mx-auto border border-stone-200">
      <div className="p-4 border-b bg-stone-50 rounded-t-2xl flex items-center">
        <Sparkles className="h-5 w-5 text-amber-500 ml-2" />
        <h2 className="font-bold text-stone-800">مستشار الأناقة الشخصي</h2>
      </div>
      
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}>
            <div className={`flex items-start max-w-[80%] ${msg.role === 'user' ? 'flex-row' : 'flex-row-reverse'}`}>
              <div className={`p-2 rounded-full mt-1 ${msg.role === 'user' ? 'bg-stone-200 ml-2' : 'bg-amber-100 mr-2'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} className="text-amber-700" />}
              </div>
              <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user' ? 'bg-stone-100 text-stone-800' : 'bg-stone-900 text-white shadow-lg'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-end">
            <div className="bg-stone-900/10 p-4 rounded-2xl flex space-x-2 space-x-reverse items-center">
              <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t flex space-x-2 space-x-reverse">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="اسأل عن تنسيق ألوان، أو ما يناسب حفلة زفاف..."
          className="flex-1 border rounded-full px-4 py-2 focus:ring-2 focus:ring-stone-400 outline-none text-sm"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="p-2 bg-stone-900 text-white rounded-full hover:bg-stone-800 disabled:opacity-50 transition-colors"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default FashionAssistant;
