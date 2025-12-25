
import React, { useState } from 'react';
import { ConsultationOrder, OrderStatus } from '../types';

interface AdminDashboardProps {
  orders: ConsultationOrder[];
  setOrders: React.Dispatch<React.SetStateAction<ConsultationOrder[]>>;
  onBack: () => void;
}

const LABELS: Record<string, string> = {
  cpu: 'CPU型号',
  motherboard: '主板型号',
  gpu: '显卡型号',
  ram: '内存型号',
  storage: '硬盘型号',
  power: '电源型号',
  case: '机箱型号',
  cooling: '散热器型号'
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ orders, setOrders, onBack }) => {
  const [viewingOrder, setViewingOrder] = useState<ConsultationOrder | null>(null);

  const updateStatus = (id: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
    if (viewingOrder?.id === id) {
      setViewingOrder({ ...viewingOrder, status: newStatus });
    }
  };

  return (
    <div className="space-y-4 py-2 page-transition">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800">人工核价终端</h2>
        <button onClick={onBack} className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">退出</button>
      </div>

      {viewingOrder ? (
        <div className="space-y-6 pb-20">
          <button onClick={() => setViewingOrder(null)} className="text-blue-500 text-xs font-bold flex items-center gap-1">
            ← 返回列表
          </button>
          
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg text-slate-800">待核价配置单</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-tighter">ID: {viewingOrder.id}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                viewingOrder.status === OrderStatus.PENDING ? 'bg-orange-100 text-orange-600' :
                viewingOrder.status === OrderStatus.QUOTED ? 'bg-blue-100 text-blue-600' :
                viewingOrder.status === OrderStatus.CONTACTED ? 'bg-purple-100 text-purple-600' :
                'bg-green-100 text-green-600'
              }`}>
                {viewingOrder.status === OrderStatus.PENDING ? '待核价' : 
                 viewingOrder.status === OrderStatus.QUOTED ? '已报价' : 
                 viewingOrder.status === OrderStatus.CONTACTED ? '已预约' : '已完成'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div className="bg-slate-50 p-3 rounded-2xl">
                <span className="text-[10px] text-slate-400 block mb-1">客户联系方式</span>
                <p className="font-bold text-sm text-slate-700">{viewingOrder.appointment.contact}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl">
                <span className="text-[10px] text-slate-400 block mb-1">上门地址</span>
                <p className="font-bold text-sm text-slate-700 leading-relaxed">
                  {viewingOrder.appointment.address}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase ml-1">硬件详细清单</h4>
              <div className="bg-blue-50/50 p-4 rounded-2xl grid grid-cols-1 gap-2 text-xs">
                {Object.entries(viewingOrder.partsInfo).map(([key, value]) => {
                  const label = LABELS[key] || key.toUpperCase();
                  return value && (
                    <div key={key} className="flex justify-between border-b border-white pb-1">
                      <span className="text-slate-400">{label}:</span> 
                      <span className="text-slate-700 font-bold">{value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-slate-50">
              <button 
                onClick={() => updateStatus(viewingOrder.id, OrderStatus.QUOTED)}
                className="w-full bg-blue-500 text-white py-3 rounded-2xl text-xs font-bold shadow-lg shadow-blue-100"
              >
                标记为：已完成人工报价
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={() => updateStatus(viewingOrder.id, OrderStatus.CONTACTED)}
                  className="flex-1 bg-slate-100 text-slate-600 py-3 rounded-2xl text-xs font-bold"
                >
                  标记已预约
                </button>
                <button 
                  onClick={() => updateStatus(viewingOrder.id, OrderStatus.COMPLETED)}
                  className="flex-1 bg-green-500 text-white py-3 rounded-2xl text-xs font-bold"
                >
                  标记已完成
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-24 text-slate-300 italic text-sm">暂无新申请</div>
          ) : (
            orders.map(order => (
              <div 
                key={order.id} 
                onClick={() => setViewingOrder(order)}
                className="bg-white border border-slate-100 rounded-3xl p-5 flex justify-between items-center hover:shadow-md transition-all cursor-pointer"
              >
                <div className="space-y-1.5 flex-1 pr-4">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm text-slate-800">新报价申请</h4>
                    <span className={`px-2 py-0.5 rounded-full text-[8px] font-bold ${
                      order.status === OrderStatus.PENDING ? 'bg-orange-100 text-orange-600' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {order.status === OrderStatus.PENDING ? '待处理' : '处理中'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400">{new Date(order.createTime).toLocaleString()}</p>
                  <p className="text-xs text-slate-500 truncate">{order.appointment.contact}</p>
                </div>
                <div className="text-right">
                   <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
