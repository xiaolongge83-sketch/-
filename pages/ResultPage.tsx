
import React from 'react';

interface ResultPageProps {
  priceInfo: { type: string; range: string };
  onNext: () => void;
  onBack: () => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({ priceInfo, onNext, onBack }) => {
  return (
    <div className="page-transition space-y-8 py-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800">系统估价结果</h2>
        <div className="h-1 w-12 bg-blue-400 mx-auto mt-2 rounded-full"></div>
      </div>

      <div className="soft-card p-8 text-center space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
        
        <div className="space-y-1">
          <p className="text-xs text-slate-400 font-medium">推荐服务类型</p>
          <h3 className="text-2xl font-extrabold text-slate-800">{priceInfo.type}</h3>
        </div>
        
        <div className="py-6 border-y border-slate-50">
          <p className="text-xs text-slate-400 mb-2">预估服务费区间</p>
          <div className="text-5xl font-black text-blue-500 tracking-tighter">
            {priceInfo.range}
          </div>
        </div>

        <div className="bg-orange-50 p-4 rounded-2xl text-[11px] text-orange-600 leading-relaxed font-medium">
          温馨提示：此价格基于市场均价估算，不包含硬件本身费用。最终价格由师傅上门根据实际工作难度与您线下协商。
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center">
        {[
          { label: '服务费', val: '包含' },
          { label: '上门费', val: '免收(限市区)' },
          { label: '技术质保', val: '7天' },
          { label: '硬件费', val: '需自理' }
        ].map(i => (
          <div key={i.label} className="p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
            <p className="text-[10px] text-slate-400 mb-1">{i.label}</p>
            <p className="text-xs font-bold text-slate-700">{i.val}</p>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-6 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-slate-100 flex gap-4">
        <button 
          onClick={onBack}
          className="flex-1 bg-slate-50 text-slate-400 py-4 rounded-2xl font-bold text-sm"
        >
          修改配置
        </button>
        <button 
          onClick={onNext}
          className="flex-[2] gradient-button text-white py-4 rounded-2xl font-bold shadow-xl shadow-blue-200"
        >
          预约上门
        </button>
      </div>
    </div>
  );
};
