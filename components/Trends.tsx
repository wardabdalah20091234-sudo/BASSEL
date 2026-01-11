
import React, { useState, useEffect } from 'react';
import { TrendingUp, ExternalLink, Search, RefreshCw } from 'lucide-react';
import { fetchLatestTrends } from '../services/gemini';

const Trends: React.FC = () => {
  const [trends, setTrends] = useState<{ text: string; sources: any[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('World Fashion 2024');

  const loadTrends = async () => {
    setLoading(true);
    try {
      const result = await fetchLatestTrends(query);
      setTrends(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrends();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-stone-800">صيحات الموضة العالمية</h2>
          <p className="text-stone-500">تحليل فوري لأحدث التوجهات عبر محرك بحث جوجل</p>
        </div>
        <div className="flex space-x-2 space-x-reverse">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border p-2 rounded-lg text-sm outline-none focus:ring-2 focus:ring-stone-200"
            placeholder="بحث عن توجه محدد..."
          />
          <button 
            onClick={loadTrends}
            className="p-2 bg-stone-900 text-white rounded-lg hover:bg-stone-800"
          >
            <Search size={20} />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <RefreshCw className="h-10 w-10 text-stone-300 animate-spin mb-4" />
          <p className="text-stone-400">جاري جمع البيانات من مصادر الموضة الموثوقة...</p>
        </div>
      ) : trends ? (
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 prose prose-stone max-w-none">
            <div className="whitespace-pre-wrap text-stone-700 leading-relaxed text-lg">
              {trends.text}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-stone-800 flex items-center">
              <TrendingUp className="ml-2 h-5 w-5 text-green-600" />
              المصادر والروابط ذات الصلة:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {trends.sources.map((source, i) => (
                <a 
                  key={i} 
                  href={source.web?.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-4 bg-white border border-stone-200 rounded-xl hover:shadow-md transition-shadow flex items-center justify-between group"
                >
                  <span className="text-sm font-medium text-stone-700 truncate max-w-[200px]">
                    {source.web?.title || 'زيارة المصدر'}
                  </span>
                  <ExternalLink size={14} className="text-stone-400 group-hover:text-stone-900" />
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 text-stone-400">لا توجد بيانات متاحة حالياً.</div>
      )}
    </div>
  );
};

export default Trends;
