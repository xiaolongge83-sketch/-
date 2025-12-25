
import React from 'react';

export const HomePage: React.FC<{ onStart: (type: string) => void }> = ({ onStart }) => {
  return (
    <div className="page-transition space-y-8 py-2 pb-12">
      {/* 头部品牌区域 */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-blue-500 text-white text-[10px] font-bold rounded-md uppercase tracking-wider">Local Service</span>
          <span className="text-[10px] text-slate-400 font-medium">大理白族自治州 · 专业匠心</span>
        </div>
        <h2 className="text-4xl font-black text-slate-800 leading-tight tracking-tight">
          让电脑焕发<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">第二次生命</span>
        </h2>
        <div className="h-1 w-12 bg-blue-100 rounded-full"></div>
      </div>

      {/* 核心服务矩阵 - Bento Grid 风格 */}
      <div className="grid grid-cols-2 gap-4">
        {/* 主推：全新组装 (占据整行) */}
        <button 
          onClick={() => onStart('全新组装')}
          className="col-span-2 relative overflow-hidden group bg-slate-900 rounded-[32px] p-6 text-left transition-all active:scale-[0.98] shadow-xl shadow-blue-100"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full -mr-10 -mt-10 group-hover:bg-blue-500/40 transition-colors"></div>
          <div className="relative z-10 flex justify-between items-end">
            <div className="space-y-2">
              <div className="w-10 h-10 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg>
              </div>
              <h3 className="text-white text-xl font-bold">全新整机组装</h3>
              <p className="text-slate-400 text-xs leading-relaxed max-w-[200px]">师傅人工核价，根据您的预算与用途深度定制性能方案</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </div>
          </div>
        </button>

        {/* 次要：系统重装 */}
        <button 
          onClick={() => onStart('系统重装')}
          className="bg-white border border-slate-100 rounded-[32px] p-5 text-left transition-all active:scale-[0.95] hover:border-blue-200 shadow-sm"
        >
          <div className="w-8 h-8 bg-cyan-50 rounded-xl flex items-center justify-center text-cyan-500 mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg>
          </div>
          <h4 className="font-bold text-slate-800 text-sm">系统重装</h4>
          <p className="text-[10px] text-slate-400 mt-1">纯净安装 / 蓝屏修复</p>
        </button>

        {/* 次要：配件更新 */}
        <button 
          onClick={() => onStart('配件更新')}
          className="bg-white border border-slate-100 rounded-[32px] p-5 text-left transition-all active:scale-[0.95] hover:border-indigo-200 shadow-sm"
        >
          <div className="w-8 h-8 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500 mb-4">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <h4 className="font-bold text-slate-800 text-sm">配件更新</h4>
          <p className="text-[10px] text-slate-400 mt-1">硬件升级 / 性能飞跃</p>
        </button>
      </div>

      {/* 图形化服务流程 */}
      <div className="py-6 px-4 bg-slate-50/50 rounded-[32px] border border-slate-100">
        <div className="flex justify-between items-start relative">
          {/* 进度连线 */}
          <div className="absolute top-5 left-8 right-8 h-[2px] bg-slate-200 z-0"></div>
          
          {[
            { step: 1, title: '填配置', icon: '📝' },
            { step: 2, title: '电联核价', icon: '📞' },
            { step: 3, title: '约上门', icon: '🏠' }
          ].map((item, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-sm shadow-sm">
                {item.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Step 0{item.step}</span>
              <span className="text-xs font-bold text-slate-700">{item.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 底部保障与须知卡片 */}
      <div className="relative group overflow-hidden bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-[32px] p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-50 rounded-lg">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <h4 className="font-bold text-slate-800 text-xs">我们的服务承诺</h4>
        </div>
        <ul className="space-y-3">
          {[
            '专业师傅人工精准核价，拒绝系统虚报',
            '大理州全境覆盖，预约后最快 2 小时联系',
            '所有交易均在服务现场线下结算，安全透明',
            '硬件建议自主选购，我们专注技术服务交付'
          ].map((text, i) => (
            <li key={i} className="flex gap-2 text-[11px] text-slate-500 leading-tight">
              <span className="text-blue-400 font-bold">•</span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
