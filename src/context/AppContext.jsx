import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [barbers, setBarbers] = useState([
    { id: 1, name: 'Carlos Santos', email: 'carlos@barberpro.com', role: 'Barbeiro', status: 'Ativo', permissions: ['dashboard', 'scheduler', 'clients'] },
    { id: 2, name: 'André Lima', email: 'andre@barberpro.com', role: 'Barbeiro', status: 'Ativo', permissions: ['scheduler', 'clients'] },
    { id: 3, name: 'Rafael Costa', email: 'rafael@barberpro.com', role: 'Barbeiro', status: 'Ativo', permissions: ['scheduler', 'clients'] },
  ]);

  const [appointments, setAppointments] = useState([
    { id: 1, customer: 'Vitor Machado', phone: '11999999999', service: 'Corte + Barba', barberId: 1, date: '2024-04-02', time: '09:00', status: 'Em progresso', price: 75 },
    { id: 2, customer: 'João Silva', phone: '11888888888', service: 'Degradê', barberId: 2, date: '2024-04-02', time: '10:00', status: 'Agendado', price: 50 },
    { id: 3, customer: 'Lucas Lima', phone: '11777777777', service: 'Corte Clássico', barberId: 3, date: '2024-04-02', time: '09:00', status: 'Finalizado', price: 50 },
    { id: 4, customer: 'Marcos Braz', phone: '11666666666', service: 'Barboterapia', barberId: 1, date: '2024-04-02', time: '11:00', status: 'Agendado', price: 35 },
  ]);

  const [services, setServices] = useState([
    { id: 1, name: 'Corte de Cabelo', price: 50, duration: '45 min' },
    { id: 2, name: 'Barba Completa', price: 35, duration: '30 min' },
    { id: 3, name: 'Corte + Barba', price: 75, duration: '1h 15 min' },
    { id: 4, name: 'Limpeza de Pele', price: 40, duration: '30 min' },
  ]);

  const addAppointment = (newApp) => {
    setAppointments([...appointments, { ...newApp, id: appointments.length + 1 }]);
  };

  const updateAppointmentStatus = (id, status) => {
    setAppointments(appointments.map(app => app.id === id ? { ...app, status } : app));
  };

  const addBarber = (newBarber) => {
    setBarbers([...barbers, { ...newBarber, id: barbers.length + 1, status: 'Ativo', permissions: ['scheduler', 'clients'] }]);
  };

  const updateBarberPermissions = (id, permissions) => {
    setBarbers(barbers.map(b => b.id === id ? { ...b, permissions } : b));
  };

  const getFinancialStats = () => {
    const finished = appointments.filter(app => app.status === 'Finalizado');
    const revenue = finished.reduce((sum, app) => sum + app.price, 0);
    const expenses = 4200; // Mock fixed expenses
    return {
      revenue,
      expenses,
      profit: revenue - expenses,
      count: appointments.length,
      averageTicket: revenue / (finished.length || 1)
    };
  };

  return (
    <AppContext.Provider value={{
      barbers,
      appointments,
      services,
      addAppointment,
      updateAppointmentStatus,
      addBarber,
      updateBarberPermissions,
      getFinancialStats
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
