
import React from 'react';
import { ConsultationOrder } from '../types';

export const SuccessPage: React.FC<{ order: ConsultationOrder, onReturn: () => void }> = ({ order, onReturn }) => {
  return (
    <div className="page-transition flex flex-col items-center justify-center py-12 space-y-8">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center relative">
        <div className="absolute inset-0 bg-blue-400 blur-2xl opacity-10 animate-pulse"></div>
        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-200">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-3xl font-extrabold text-slate-800">申请提交成功</h2>
        <p className="text-sm text-slate-400 font-medium">请求单号：{order.id}</p>
      </div>

      <div className="w-full soft-card p-8 space-y-6">
        <div className="text-center">
          <p className="text-sm text-slate-600 leading-relaxed font-medium">
            "配置单已送达师傅工作台。师傅正在根据配件信息核算市场最新报价，请保持联系电话畅通，我们将尽快致电为您报价。"
          </p>
        </div>

        <div className="pt-6 border-t border-slate-50 text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">请留意 138-xxxx-xxxx 的来电</p>
        </div>
      </div>

      <button 
        onClick={onReturn}
        className="w-full border-2 border-slate-100 text-slate-500 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
      >
        回到首页
      </button>
    </div>
  );
};
