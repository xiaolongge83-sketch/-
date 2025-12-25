
import React, { useState } from 'react';
import { AppointmentInfo } from '../types';

interface AppointmentPageProps {
  onSubmit: (info: AppointmentInfo) => void;
  onBack: () => void;
}

const PRESET_TIMES = [
  "随时均可",
  "工作日白天",
  "工作日晚上",
  "周末全天",
  "周末下午",
  "尽快安排"
];

export const AppointmentPage: React.FC<AppointmentPageProps> = ({ onSubmit, onBack }) => {
  const [info, setInfo] = useState<AppointmentInfo>({
    address: '',
    serviceTime: '',
    contact: '',
    agreed: false
  });
  const [showCustomTime, setShowCustomTime] = useState(false);

  const isValid = info.address.trim().length > 5 && info.serviceTime && info.contact && info.agreed;

  return (
    <div className="page-transition space-y-8 pb-28">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-blue-500 rounded-full"></div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">服务预约</h2>
      </div>

      <section className="space-y-6">
        {/* 地址填写区 */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 ml-1 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
            详细上门地址 <span className="text-red-500">*</span>
          </label>
          <textarea
            placeholder="请填写详细地址：路名、小区名、楼号、单元及房号（例如：大理镇三月街XX小区8栋2单元301室）。"
            className="w-full bg-slate-50 border border-slate-100 rounded-3xl px-5 py-5 text-sm outline-none h-32 resize-none focus:bg-white focus:border-blue-400 transition-all shadow-inner placeholder:text-slate-300"
            value={info.address}
            onChange={(e) => setInfo({...info, address: e.target.value})}
          />
          <p className="text-[10px] text-slate-400 ml-1">※ 师傅将根据该地址计算上门路程，请务必填写准确。</p>
        </div>

        {/* 时间选择区 */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-500 ml-1">期望上门时间 <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-2 gap-2">
            {PRESET_TIMES.map((time) => (
              <button
                key={time}
                onClick={() => { setInfo({ ...info, serviceTime: time }); setShowCustomTime(false); }}
                className={`py-3.5 rounded-2xl text-xs font-bold border transition-all ${
                  info.serviceTime === time && !showCustomTime
                    ? 'bg-blue-500 border-blue-500 text-white shadow-lg'
                    : 'bg-white border-slate-100 text-slate-600 hover:border-blue-200'
                }`}
              >
                {time}
              </button>
            ))}
            <button
              onClick={() => { setShowCustomTime(true); setInfo({ ...info, serviceTime: '' }); }}
              className={`py-3.5 rounded-2xl text-xs font-bold border transition-all ${
                showCustomTime ? 'bg-blue-500 border-blue-500 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-600'
              }`}
            >
              自定义时间...
            </button>
          </div>
          {showCustomTime && (
            <input
              type="text"
              autoFocus
              placeholder="请输入具体时间要求..."
              className="w-full bg-white border border-blue-400 rounded-2xl px-5 py-4 text-sm outline-none animate-fade-in"
              value={info.serviceTime}
              onChange={(e) => setInfo({ ...info, serviceTime: e.target.value })}
            />
          )}
        </div>

        {/* 联系方式 */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-500 ml-1">联系电话 <span className="text-red-500">*</span></label>
          <input
            type="tel"
            placeholder="方便师傅核价致电的号码"
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:border-blue-400 outline-none"
            value={info.contact}
            onChange={(e) => setInfo({...info, contact: e.target.value})}
          />
        </div>

        {/* 协议勾选 */}
        <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100 flex gap-3 items-start">
          <input 
            type="checkbox" 
            id="agreed"
            className="mt-0.5 w-6 h-6 rounded-xl border-slate-200 text-blue-500 focus:ring-blue-200" 
            checked={info.agreed}
            onChange={(e) => setInfo({...info, agreed: e.target.checked})}
          />
          <label htmlFor="agreed" className="text-[11px] text-slate-500 leading-relaxed cursor-pointer font-medium italic">
            我已知晓师傅将通过电话提供人工核价，所有服务费用均在现场线下结算，本平台不设线上支付功能。
          </label>
        </div>
      </section>

      <div className="fixed bottom-0 left-0 right-0 p-6 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-100 flex gap-4 z-30 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
        <button onClick={onBack} className="flex-1 bg-slate-100 text-slate-400 py-4 rounded-2xl font-bold text-sm">上一步</button>
        <button 
          disabled={!isValid}
          onClick={() => onSubmit(info)}
          className={`flex-[2] py-4 rounded-2xl font-bold text-lg transition-all ${
            isValid ? 'gradient-button text-white shadow-xl shadow-blue-200' : 'bg-slate-200 text-white cursor-not-allowed'
          }`}
        >
          提交预约
        </button>
      </div>
    </div>
  );
};
