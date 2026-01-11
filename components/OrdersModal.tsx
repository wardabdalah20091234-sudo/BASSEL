
import React from 'react';
import { X, AlertCircle, Trash2, User, Phone, MapPin, Package, Calendar, ExternalLink, Map as MapIcon } from 'lucide-react';
import { Order } from '../types';

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onDeleteOrder: (id: string) => void;
}

const OrdersModal: React.FC<OrdersModalProps> = ({ isOpen, onClose, orders, onDeleteOrder }) => {
  if (!isOpen) return null;

  // وظيفة لاستخراج الإحداثيات من نص العنوان
  const extractCoords = (address: string) => {
    const match = address.match(/إحداثيات: ([\d.-]+), ([\d.-]+)/);
    if (match) {
      return { lat: match[1], lng: match[2] };
    }
    return null;
  };

  const handleOpenMap = (address: string) => {
    const coords = extractCoords(address);
    if (coords) {
      const url = `https://www.google.com/maps?q=${coords.lat},${coords.lng}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div 
        className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
        <div className="p-6 border-b flex items-center justify-between bg-amber-50">
          <div className="flex items-center space-x-3 space-x-reverse">
            <AlertCircle className="text-amber-700" />
            <h2 className="text-xl font-bold text-amber-900">إدارة طلبات العملاء</h2>
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {orders.length} جديد
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-amber-100 rounded-full transition-colors"
          >
            <X size={20} className="text-amber-700" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {orders.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
              <Package size={64} />
              <p className="text-lg font-bold">لا توجد طلبات واردة حالياً</p>
            </div>
          ) : (
            orders.map((order) => {
              const coords = extractCoords(order.address);
              return (
                <div key={order.id} className="bg-stone-50 rounded-3xl p-6 border border-stone-100 shadow-sm space-y-4 relative group">
                  <button 
                    onClick={() => onDeleteOrder(order.id)}
                    className="absolute top-4 left-4 p-2 text-stone-300 hover:text-red-500 transition-colors bg-white rounded-full shadow-sm"
                  >
                    <Trash2 size={16} />
                  </button>

                  <div className="flex justify-between items-start border-b border-stone-200 pb-4">
                    <div>
                      <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full block w-fit mb-1">
                        طلب #{order.id}
                      </span>
                      <h3 className="font-bold text-lg text-stone-800 flex items-center">
                        <User size={18} className="ml-2 text-stone-400" />
                        {order.customerName}
                      </h3>
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-stone-400 flex items-center justify-end">
                        {order.date} <Calendar size={12} className="mr-1" />
                      </span>
                      <p className="text-xl font-black text-amber-900 mt-1">{order.total.toLocaleString()} ج.م</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <p className="text-stone-500 flex items-center font-bold">
                          <Phone size={14} className="ml-2 text-stone-400" />
                          {order.phone}
                        </p>
                        <div className="text-stone-500 flex items-start leading-relaxed text-xs">
                          <MapPin size={14} className="ml-2 text-amber-600 shrink-0 mt-1" />
                          <span>{order.address}</span>
                        </div>
                      </div>

                      {coords && (
                        <button 
                          onClick={() => handleOpenMap(order.address)}
                          className="w-full flex items-center justify-center space-x-2 space-x-reverse bg-amber-600 text-white py-3 rounded-xl hover:bg-amber-700 transition-all shadow-md font-bold text-xs"
                        >
                          <MapIcon size={14} />
                          <span>فتح الموقع على الخريطة</span>
                          <ExternalLink size={12} />
                        </button>
                      )}
                    </div>
                    
                    <div className="bg-white p-4 rounded-2xl border border-stone-100">
                      <p className="text-xs font-bold text-stone-400 mb-3 border-b pb-1">المنتجات المطلوبة:</p>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-xs">
                            <span className="text-stone-700 font-medium">{item.name}</span>
                            <span className="text-stone-400">{item.price} ج.م</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        
        <div className="p-6 bg-stone-100 text-[10px] text-stone-400 text-center font-bold">
          نظام إدارة الطلبات - ALBAWASEL Fashion AI Platform
        </div>
      </div>
    </div>
  );
};

export default OrdersModal;