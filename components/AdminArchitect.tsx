
import React, { useState } from 'react';
import { Terminal, Send, Cpu, Layout, Palette, MessageSquare, Zap, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import { processArchitectCommand } from '../services/gemini';
import { AppSettings } from '../types';

interface AdminArchitectProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
}

const AdminArchitect: React.FC<AdminArchitectProps> = ({ settings, onUpdateSettings }) => {
  const [command, setCommand] = useState('');
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<{msg: string, type: 'info' | 'success' | 'cmd' | 'error'}[]>([
    { msg: 'نظام المهندس الرقمي متصل.. بانتظار أوامر السيادة في الوضع الصباحي.', type: 'info' }
  ]);

  const handleExecute = async () => {
    if (!command.trim() || loading) return;

    const userCmd = command;
    setCommand('');
    setLogs(prev => [...prev, { msg: userCmd, type: 'cmd' }]);
    setLoading(true);

    try {
      const updates = await processArchitectCommand(userCmd, settings);
      
      if (Object.keys(updates).length > 0) {
        onUpdateSettings(updates);
        setLogs(prev => [...prev, { 
          msg: `تم تحليل الطلب بنجاح وتحديث النواة: [${Object.keys(updates).join(', ')}]`, 
          type: 'success' 
        }]);
      } else {
        setLogs(prev => [...prev, { 
          msg: 'استجاب النظام ولكن لم يتم رصد تغييرات برمجية واضحة.', 
          type: 'info' 
        }]);
      }
    } catch (error: any) {
      console.error(error);
      setLogs(prev => [...prev, { 
        msg: `خطأ في الاتصال بالنواة: ${error.message || 'فشل غير متوقع'}.`, 
        type: 'error' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500" dir="rtl">
      <div className="flex items-center justify-between bg-white text-stone-900 p-6 rounded-3xl shadow-2xl border-b-4 border-amber-500">
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="p-3 bg-stone-900 rounded-2xl shadow-lg">
            <Cpu size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold brand tracking-wide">المهندس الرقمي</h2>
            <p className="text-amber-600 text-[10px] font-mono uppercase tracking-widest">Active Core: Gemini-3-Pro-Architect (Morning Edition)</p>
          </div>
        </div>
        <div className="hidden md:flex gap-4">
          <div className="bg-stone-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-stone-200">
            <Palette size={14} className="text-amber-500" />
            <span className="text-[10px] font-mono text-stone-600">{settings.primaryColor}</span>
          </div>
          <div className="bg-stone-50 px-4 py-2 rounded-xl flex items-center gap-2 border border-stone-200">
            <Layout size={14} className="text-blue-500" />
            <span className="text-[10px] font-mono text-stone-600">{settings.siteName}</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Terminal Window - White Theme */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-stone-200 shadow-2xl flex flex-col h-[550px] relative overflow-hidden">
          <div className="p-4 border-b border-stone-100 bg-stone-50/50 flex items-center justify-between z-20">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <span className="text-[10px] text-stone-400 font-mono font-bold tracking-[0.3em]">SECURE_ROOT_TERMINAL</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 font-mono text-xs md:text-sm space-y-4 z-20 custom-scrollbar text-stone-800">
            {logs.map((log, i) => (
              <div key={i} className={`flex ${
                log.type === 'cmd' ? 'text-blue-600' : 
                log.type === 'success' ? 'text-green-600' : 
                log.type === 'error' ? 'text-red-600' : 'text-stone-500'
              }`}>
                <span className="ml-3 shrink-0 opacity-50">{log.type === 'cmd' ? 'root@albawasel:~#' : 'sys_out>>'}</span>
                <span className={`break-words leading-relaxed ${log.type === 'cmd' ? 'font-bold' : ''}`}>
                  {log.type === 'error' && <AlertTriangle size={12} className="inline ml-1 mb-1" />}
                  {log.msg}
                </span>
              </div>
            ))}
            {loading && (
              <div className="flex text-amber-600 animate-pulse">
                <span className="ml-3 opacity-50">sys_out>></span>
                <span className="flex items-center">
                  جاري معالجة الكود وتعديل القالب الصباحي...
                  <Loader2 className="mr-2 animate-spin h-3 w-3" />
                </span>
              </div>
            )}
          </div>

          <div className="p-6 bg-stone-50 border-t border-stone-200 z-20">
            <div className="relative flex items-center">
              <input
                type="text"
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleExecute()}
                placeholder="أدخل أمر التعديل هنا..."
                className="w-full bg-white text-stone-900 border border-stone-300 rounded-2xl py-4 pr-12 pl-16 outline-none focus:border-amber-500 transition-all font-mono text-sm shadow-inner"
              />
              <Terminal className="absolute right-4 text-stone-400" size={18} />
              <button 
                onClick={handleExecute}
                disabled={loading || !command.trim()}
                className="absolute left-2 p-3 bg-stone-900 text-white rounded-xl hover:bg-stone-800 transition-all active:scale-95 disabled:opacity-30 shadow-lg"
              >
                <Zap size={18} className={loading ? 'animate-pulse' : ''} />
              </button>
            </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] border border-stone-200 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-2 h-full bg-amber-500 opacity-20 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="font-bold text-stone-900 mb-6 flex items-center">
              <MessageSquare className="ml-3 text-amber-500" size={20} />
              أوامر المهندس
            </h3>
            <div className="space-y-4">
              {[
                { t: "الهوية", c: "غير اسم المنصة إلى أزياء النخبة" },
                { t: "الألوان", c: "اجعل اللون الأساسي أزرق ملكي" },
                { t: "الترحيب", c: "غير رسالة الترحيب لتكون أكثر رسمية" }
              ].map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setCommand(item.c)}
                  className="w-full text-right p-3 rounded-xl hover:bg-stone-50 border border-transparent hover:border-stone-200 transition-all group/btn"
                >
                  <p className="text-[10px] font-black text-amber-600 mb-1 uppercase tracking-tighter">{item.t}</p>
                  <p className="text-[11px] text-stone-500 font-medium group-hover/btn:text-stone-900 italic">"{item.c}"</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminArchitect;
