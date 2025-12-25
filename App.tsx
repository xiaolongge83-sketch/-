
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ConfigPage } from './pages/ConfigPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { SuccessPage } from './pages/SuccessPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { ConsultationOrder, ConfigInfo, OrderStatus, AppointmentInfo } from './types';

type AppStep = 'HOME' | 'CONFIG' | 'APPOINTMENT' | 'SUCCESS';

const App: React.FC = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [step, setStep] = useState<AppStep>('HOME');
  const [selectedService, setSelectedService] = useState<string>('');
  const [currentConfig, setCurrentConfig] = useState<ConfigInfo>({
    cpu: '', motherboard: '', gpu: '', ram: '', storage: '', power: '', case: '', cooling: ''
  });
  const [currentOrder, setCurrentOrder] = useState<ConsultationOrder | null>(null);

  // 模拟订单持久化存储
  const [orders, setOrders] = useState<ConsultationOrder[]>(() => {
    const saved = localStorage.getItem('pc_workshop_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
      setIsAdminMode(true);
    } else {
      setIsAdminMode(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('pc_workshop_orders', JSON.stringify(orders));
  }, [orders]);

  const handleStartService = (serviceType: string) => {
    setSelectedService(serviceType);
    setStep('CONFIG');
  };

  const handleSubmitConfig = (config: ConfigInfo) => {
    setCurrentConfig(config);
    setStep('APPOINTMENT');
  };

  const handleSubmitAppointment = (appointment: AppointmentInfo) => {
    const newOrder: ConsultationOrder = {
      id: `ORD-${Date.now()}`,
      partsInfo: currentConfig,
      images: [], // 不再使用图片，保留空数组以维持类型兼容
      appointment,
      serviceType: selectedService,
      status: OrderStatus.PENDING,
      createTime: Date.now()
    };
    
    setOrders(prev => [newOrder, ...prev]);
    setCurrentOrder(newOrder);
    setStep('SUCCESS');
  };

  if (isAdminMode) {
    return (
      <Layout isAdmin={true}>
        <AdminDashboard 
          orders={orders} 
          setOrders={setOrders} 
          onBack={() => {
            window.location.href = window.location.pathname;
          }} 
        />
      </Layout>
    );
  }

  return (
    <Layout isAdmin={false}>
      {step === 'HOME' && <HomePage onStart={handleStartService} />}
      {step === 'CONFIG' && (
        <ConfigPage 
          selectedService={selectedService}
          onSubmit={handleSubmitConfig} 
          onBack={() => setStep('HOME')}
        />
      )}
      {step === 'APPOINTMENT' && (
        <AppointmentPage 
          onSubmit={handleSubmitAppointment} 
          onBack={() => setStep('CONFIG')}
        />
      )}
      {step === 'SUCCESS' && <SuccessPage order={currentOrder!} onReturn={() => setStep('HOME')} />}
    </Layout>
  );
};

export default App;
