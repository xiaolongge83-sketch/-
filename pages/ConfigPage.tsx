
import React, { useState } from 'react';
import { ConfigInfo } from '../types';

interface ConfigPageProps {
  selectedService: string;
  onSubmit: (config: ConfigInfo) => void;
  onBack: () => void;
}

const OS_OPTIONS = [
  { id: 'win7', name: 'Windows 7', desc: '适合老旧机型，兼容性强', color: 'bg-blue-400' },
  { id: 'win10', name: 'Windows 10', desc: '主流选择，稳定高效', color: 'bg-blue-600' },
  { id: 'win11', name: 'Windows 11', desc: '最新系统，界面华丽', color: 'bg-indigo-600' }
];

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

export const ConfigPage: React.FC<ConfigPageProps> = ({ selectedService, onSubmit, onBack }) => {
  const [config, setConfig] = useState<ConfigInfo>({
    cpu: '', motherboard: '', gpu: '', ram: '', storage: '', power: '', case: '', cooling: ''
  });
  const [upgradeConfig, setUpgradeConfig] = useState<ConfigInfo>({
    cpu: '', motherboard: '', gpu: '', ram: '', storage: '', power: '', case: '', cooling: ''
  });
  const [selectedOS, setSelectedOS] = useState<string>('');

  const isFullBuild = selectedService === '全新组装';
  const isReinstall = selectedService === '系统重装';
  const isUpgrade = selectedService === '配件更新';

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, isUpgradeField: boolean = false) => {
    const { name, value } = e.target;
    if (isUpgradeField) {
      setUpgradeConfig(prev => ({ ...prev, [name]: value }));
    } else {
      setConfig(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleOSSelect = (osName: string) => {
    setSelectedOS(osName);
    setConfig({ ...config, cpu: `预装系统: ${osName}` });
  };

  const handleNext = () => {
    if (isUpgrade) {
      const merged: ConfigInfo = { ...config };
      Object.keys(LABELS).forEach(key => {
        const orig = (config as any)[key];
        const upg = (upgradeConfig as any)[key];
        (merged as any)[key] = upg ? `${orig} ➔ ${upg}` : `${orig} (保持不变)`;
      });
      onSubmit(merged);
    } else {
      onSubmit(config);
    }
  };

  const isOrigAllFilled = Object.values(config).every(val => val.trim() !== '');
  let canSubmit = false;
  
  if (isFullBuild) {
    canSubmit = isOrigAllFilled;
  } else if (isUpgrade) {
    canSubmit = isOrigAllFilled; 
  } else if (isReinstall) {
    canSubmit = selectedOS !== '';
  } else {
    canSubmit = Object.values(config).some(v => v);
  }

  return (
    <div className="page-transition space-y-6 pb-24">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-800">{selectedService}</h2>
        <p className="text-xs text-slate-400">
          {isReinstall ? '请选择您需要安装的操作系统版本' : 
           isFullBuild ? '全新组装需填写完整清单以便精准核价' : 
           isUpgrade ? '请填写您的当前配置及期望升级的配件' : '请提供您的硬件型号描述'}
        </p>
      </div>

      {isReinstall ? (
        <div className="space-y-4 pt-2">
          {OS_OPTIONS.map((os) => (
            <button
              key={os.id}
              onClick={() => handleOSSelect(os.name)}
              className={`w-full p-5 rounded-3xl border-2 text-left transition-all duration-300 relative overflow-hidden group ${
                selectedOS === os.name 
                ? 'border-blue-500 bg-blue-50/50 ring-4 ring-blue-100' 
                : 'border-slate-100 bg-white hover:border-blue-200'
              }`}
            >
              <div className="flex justify-between items-center relative z-10">
                <div>
                  <h4 className={`font-bold text-lg ${selectedOS === os.name ? 'text-blue-700' : 'text-slate-800'}`}>
                    {os.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">{os.desc}</p>
                </div>
                {selectedOS === os.name && (
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white animate-fade-in">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  </div>
                )}
              </div>
              <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-5 transition-transform group-hover:scale-110 ${os.color}`}></div>
            </button>
          ))}
          <div className="pt-4 space-y-3">
            <label className="text-xs font-bold text-slate-500 ml-1">如有其他特殊要求 (可选)</label>
            <input
              type="text"
              placeholder="例如：需要安装特定软件、分区要求等..."
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-sm focus:bg-white focus:border-blue-400 outline-none transition-all"
              value={config.motherboard}
              onChange={(e) => setConfig({...config, motherboard: e.target.value})}
            />
          </div>
        </div>
      ) : isUpgrade ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 px-1">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">原配置 (必填)</div>
            <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">升级目标</div>
          </div>
          <div className="space-y-4">
            {Object.entries(LABELS).map(([key, label]) => (
              <div key={key} className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 ml-1">{label}</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    name={key}
                    placeholder="原型号"
                    className={`w-full bg-slate-50 border rounded-xl px-3 py-2.5 text-[11px] outline-none transition-all ${
                      !(config as any)[key] ? 'border-red-100' : 'border-slate-100 focus:border-blue-300 focus:bg-white'
                    }`}
                    value={(config as any)[key]}
                    onChange={(e) => handleInputChange(e, false)}
                  />
                  <input
                    type="text"
                    name={key}
                    placeholder="拟升级为"
                    className="w-full bg-blue-50/30 border border-blue-100 rounded-xl px-3 py-2.5 text-[11px] outline-none transition-all focus:border-blue-400 focus:bg-white"
                    value={(upgradeConfig as any)[key]}
                    onChange={(e) => handleInputChange(e, true)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {Object.entries(LABELS).map(([key, label]) => (
            <div key={key} className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 ml-1 flex items-center gap-1">
                {label} 
                {isFullBuild && <span className="text-red-500">*</span>}
              </label>
              <input
                type="text"
                name={key}
                placeholder={isFullBuild ? `请填写具体的${label}...` : "填写型号或不清楚..."}
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 text-sm focus:bg-white focus:border-blue-400 outline-none transition-all placeholder:text-slate-300"
                value={(config as any)[key]}
                onChange={handleInputChange}
              />
            </div>
          ))}
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 p-6 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-slate-100 flex gap-4">
        <button 
          onClick={onBack}
          className="flex-1 bg-slate-50 text-slate-400 py-4 rounded-2xl font-bold text-sm"
        >
          返回首页
        </button>
        <button 
          onClick={() => canSubmit && handleNext()}
          disabled={!canSubmit}
          className={`flex-[2] py-4 rounded-2xl font-bold text-lg transition-all ${
            canSubmit 
            ? 'gradient-button text-white shadow-xl shadow-blue-200' 
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isReinstall || isUpgrade ? '选好了，下一步' : '下一步'}
        </button>
      </div>
    </div>
  );
};
