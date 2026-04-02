import React, { useState } from 'react';
import { Scissors, Calendar, Clock, Check, ChevronRight, User, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';

const PublicBooking = () => {
  const { barbers, services, addAppointment } = useApp();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [clientInfo, setClientInfo] = useState({ name: '', phone: '' });

  const renderProgressBar = () => (
    <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '3rem' }}>
      {[1, 2, 3, 4, 5].map(s => (
        <div key={s} style={{ 
          height: '4px', 
          width: '40px', 
          borderRadius: '2px', 
          background: step >= s ? '#000' : 'rgba(0,0,0,0.05)',
          transition: 'all 0.3s ease'
        }}></div>
      ))}
    </div>
  );

  const handleFinishBooking = () => {
    addAppointment({
      customer: clientInfo.name,
      phone: clientInfo.phone,
      service: selectedService.name,
      barberId: selectedBarber.id,
      date: new Date().toISOString().split('T')[0],
      time: selectedTime,
      status: 'Agendado',
      price: selectedService.price
    });
    setStep(5);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>O que vamos fazer hoje?</h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {services.map(s => (
                <div 
                  key={s.id} 
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    cursor: 'pointer',
                    border: selectedService?.id === s.id ? '2px solid #000' : '1px solid var(--border-color)',
                    padding: '1.25rem'
                  }}
                  onClick={() => { setSelectedService(s); setStep(2); }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{s.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{s.duration}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>R$ {s.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Escolha seu barbeiro</h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              {barbers.map(b => (
                <div 
                  key={b.id} 
                  className="glass-card" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1.5rem',
                    cursor: 'pointer',
                    border: selectedBarber?.id === b.id ? '2px solid #000' : '1px solid var(--border-color)',
                    padding: '1.25rem'
                  }}
                  onClick={() => { setSelectedBarber(b); setStep(3); }}
                >
                  <div style={{ width: '60px', height: '60px', background: 'rgba(0,0,0,0.04)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 700 }}>
                    {b.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{b.name}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{b.role}</p>
                  </div>
                  <ChevronRight size={20} style={{ marginLeft: 'auto', color: 'var(--text-secondary)' }} />
                </div>
              ))}
            </div>
            <button className="btn-secondary" style={{ marginTop: '2rem' }} onClick={() => setStep(1)}>Voltar</button>
          </div>
        );
      case 3:
        return (
          <div className="fade-in">
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                {['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'].map(t => (
                  <button 
                  key={t}
                  className="btn-secondary" 
                  style={{ padding: '12px 0', fontSize: '0.9rem' }}
                  onClick={() => { setSelectedTime(t); setStep(4); }}
                >
                  {t}
                </button>
                ))}
              </div>
            </div>
            <button className="btn-secondary" style={{ marginTop: '2rem' }} onClick={() => setStep(2)}>Voltar</button>
          </div>
        );
      case 4:
        return (
          <div className="fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Só mais um detalhe...</h2>
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>Seu Nome</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input 
                    type="text" 
                    placeholder="Como podemos te chamar?"
                    style={{
                      width: '100%',
                      padding: '12px 12px 12px 40px',
                      borderRadius: '10px',
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                    value={clientInfo.name}
                    onChange={(e) => setClientInfo({ ...clientInfo, name: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>WhatsApp</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input 
                    type="tel" 
                    placeholder="(00) 00000-0000"
                    style={{
                      width: '100%',
                      padding: '12px 12px 12px 40px',
                      borderRadius: '10px',
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                    value={clientInfo.phone}
                    onChange={(e) => setClientInfo({ ...clientInfo, phone: e.target.value })}
                  />
                </div>
              </div>
              <button 
                className="btn-primary" 
                style={{ width: '100%', padding: '14px' }}
                disabled={!clientInfo.name || !clientInfo.phone}
                onClick={() => setStep(5)}
              >
                Finalizar Agendamento
              </button>
            </div>
            <button className="btn-secondary" style={{ marginTop: '2rem' }} onClick={() => setStep(3)}>Voltar</button>
          </div>
        );
      case 5:
        return (
          <div className="fade-in" style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ background: '#ecfdf5', color: '#10b981', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
              <Check size={40} />
            </div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Pronto, {clientInfo.name.split(' ')[0]}!</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Seu agendamento foi realizado com sucesso.</p>
            
            <div className="glass-card" style={{ display: 'inline-block', textAlign: 'left', minWidth: '320px', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Serviço</span>
                <span style={{ fontWeight: 600 }}>{selectedService?.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Barbeiro</span>
                <span style={{ fontWeight: 600 }}>{selectedBarber?.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Data</span>
                <span style={{ fontWeight: 600 }}>05 de Abril, às {selectedTime}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Valor</span>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{selectedService?.price}</span>
              </div>
            </div>
            
            <div>
              <button className="btn-primary" onClick={() => {
                setStep(1);
                setClientInfo({ name: '', phone: '' });
                setSelectedService(null);
                setSelectedBarber(null);
                setSelectedTime(null);
              }}>
                Fazer outro agendamento
              </button>
            </div>
          </div>
        );
      default: return null;
    }
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#fcfcfc',
      padding: '4rem 2rem'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ background: '#000', color: '#fff', padding: '12px', borderRadius: '14px', width: 'fit-content', margin: '0 auto 1.5rem' }}>
            <Scissors size={24} />
          </div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>BarberPro</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Reserva de horários online - Simples e rápido.</p>
        </header>

        {step < 5 && renderProgressBar()}

        {renderStep()}
      </div>
    </div>
  );
};

export default PublicBooking;
