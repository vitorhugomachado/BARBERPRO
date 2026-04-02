import React from 'react';
import { TrendingUp, Users, Calendar, Banknote, Clock, User, Scissors } from 'lucide-react';
import { useApp } from '../context/AppContext';

const StatCard = ({ title, value, icon, trend }) => (
  <div className="glass-card">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
      <div style={{ background: 'rgba(0,0,0,0.02)', padding: '10px', borderRadius: '12px', color: '#000' }}>
        {icon}
      </div>
      <span style={{ fontSize: '0.8rem', color: trend > 0 ? '#10b981' : '#ef4444', fontWeight: 600 }}>
        {trend > 0 ? '+' : ''}{trend}%
      </span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>{title}</span>
      <span style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Outfit' }}>{value}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const { barbers, appointments } = useApp();

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const getAppointment = (barberId, time) => {
    return appointments.find(app => String(app.barberId) === String(barberId) && app.time === time);
  };

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Painel Geral</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Visão panorâmica da barbearia hoje, 02 de Abril.</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={18} /> Histórico
          </button>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} /> Novo Agendamento
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        <StatCard title="Clientes Hoje" value={appointments.length} icon={<Users size={20} />} trend={12} />
        <StatCard title="Ocupação Geral" value="85%" icon={<Calendar size={20} />} trend={8} />
        <StatCard title="Receita Estimada" value={`R$ ${appointments.reduce((sum, a) => sum + a.price, 0)}`} icon={<Banknote size={20} />} trend={15} />
        <StatCard title="Ticket Médio" value="R$ 85,00" icon={<TrendingUp size={20} />} trend={-2} />
      </div>

      {/* Multi-Barber Agenda Grid */}
      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.01)' }}>
          <div style={{ width: '100px', padding: '1.5rem', borderRight: '1px solid var(--border-color)', fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            HORÁRIO
          </div>
          {barbers.map(barber => (
            <div key={barber.id} style={{ flex: 1, padding: '1.5rem', textAlign: 'center', borderRight: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', background: 'rgba(0,0,0,0.04)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                  {barber.name.charAt(0)}
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{barber.name}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ overflowY: 'auto', maxHeight: '600px' }}>
          {timeSlots.map(time => (
            <div key={time} style={{ display: 'flex', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ width: '100px', padding: '1.5rem', borderRight: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                {time}
              </div>
              {barbers.map((barber, idx) => {
                const app = getAppointment(barber.id, time);
                return (
                  <div 
                    key={idx} 
                    style={{ 
                      flex: 1, 
                      padding: '10px', 
                      minHeight: '80px', 
                      position: 'relative', 
                      borderRight: '1px solid var(--border-color)',
                      background: app ? (app.status === 'Em progresso' ? 'rgba(37, 99, 235, 0.02)' : 'transparent') : 'transparent'
                    }}
                  >
                    {app ? (
                      <div className="fade-in" style={{ 
                        height: '100%', 
                        padding: '12px', 
                        borderRadius: '12px', 
                        background: app.status === 'Finalizado' ? '#f9fafb' : '#fff',
                        border: app.status === 'Em progresso' ? '1px solid rgba(37, 99, 235, 0.2)' : '1px solid var(--border-color)',
                        boxShadow: app.status === 'Em progresso' ? '0 4px 12px rgba(37, 99, 235, 0.08)' : '0 2px 4px rgba(0,0,0,0.02)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between'
                      }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                            <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{app.customer}</span>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: app.status === 'Em progresso' ? '#2563eb' : app.status === 'Finalizado' ? '#10b981' : '#e5e7eb' }}></div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                            <Scissors size={10} /> {app.service}
                          </div>
                        </div>
                        {app.status === 'Em progresso' && (
                          <div style={{ fontSize: '0.7rem', color: '#2563eb', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <div className="pulse" /> Em atendimento
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="hover-visible" style={{ position: 'absolute', inset: '10px', border: '1px dashed var(--border-color)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', opacity: 0 }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>+ Disponível</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#2563eb' }}></div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Em atendimento</span>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#10b981' }}></div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Finalizado</span>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: '#e5e7eb' }}></div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Agendado</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
