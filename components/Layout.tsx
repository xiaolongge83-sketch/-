
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  isAdmin: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, isAdmin }) => {
  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col relative bg-white md:shadow-2xl">
      {/* 简约顶部栏 */}
      <header className={`bg-white/90 backdrop-blur-md border-b border-slate-100 p-5 sticky top-0 z-10 flex justify-between items-center ${isAdmin ? 'border-t-4 border-t-orange-400' : ''}`}>
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 ${isAdmin ? 'bg-orange-500' : 'bg-blue-500'} rounded-xl flex items-center justify-center text-white shadow-lg`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-800 tracking-tight">
              {isAdmin ? '大理工坊·管理端' : '大理电脑工坊'}
            </h1>
          </div>
        </div>
        {isAdmin && (
          <span className="text-[10px] font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">管理模式</span>
        )}
      </header>

      {/* 主内容区 */}
      <main className="flex-1 p-6 pb-32">
        {children}
      </main>

      {/* 底部信息 */}
      <footer className="p-4 bg-slate-50 text-[10px] text-slate-400 text-center">
        <p>服务范围：大理白族自治州全域</p>
        <p className="mt-1 opacity-60">专业技术 · 人工核价 · 线下结算</p>
        {!isAdmin && (
          <div className="mt-2 opacity-20">
            {/* 隐藏入口: 商家管理请访问 ?admin=true */}
          </div>
        )}
      </footer>
    </div>
  );
};
