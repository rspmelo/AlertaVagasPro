
import React, { useState, useEffect } from 'react';
import { User, UserRole, SubscriptionPlan, Job } from './types';
import Navigation from './components/Navigation';
import CandidateDashboard from './components/CandidateDashboard';
import EmployerDashboard from './components/EmployerDashboard';
import ProductSpec from './components/ProductSpec';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'spec'>('home');

  const handleLogin = (role: UserRole) => {
    setCurrentUser({
      id: 'u-1',
      email: role === UserRole.CANDIDATE ? 'farmaceutica.ana@exemplo.com.br' : 'rh@saudecorp.com.br',
      name: role === UserRole.CANDIDATE ? 'Dra. Ana Silva' : 'SaúdeCorp RH',
      role: role,
      plan: SubscriptionPlan.FREE,
      avatar: `https://picsum.photos/seed/${role}/100/100`
    });
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <Navigation 
        user={currentUser} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout}
      />
      
      <main className="container mx-auto max-w-5xl px-4 py-8">
        {activeTab === 'home' && !currentUser && (
          <LandingPage onLogin={handleLogin} />
        )}
        
        {activeTab === 'dashboard' && currentUser?.role === UserRole.CANDIDATE && (
          <CandidateDashboard user={currentUser} />
        )}

        {activeTab === 'dashboard' && currentUser?.role === UserRole.EMPLOYER && (
          <EmployerDashboard user={currentUser} />
        )}

        {activeTab === 'spec' && (
          <ProductSpec />
        )}

        {activeTab === 'home' && currentUser && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">Bem-vinda de volta, {currentUser.name}!</h1>
            <p className="text-gray-600 mb-8">Acesse seu painel para gerenciar suas vagas e candidaturas.</p>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition"
            >
              Ir para o Painel
            </button>
          </div>
        )}
      </main>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center h-16 z-50">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          <span className="text-xs">Início</span>
        </button>
        <button onClick={() => setActiveTab('dashboard')} className={`flex flex-col items-center ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          <span className="text-xs">Painel</span>
        </button>
        <button onClick={() => setActiveTab('spec')} className={`flex flex-col items-center ${activeTab === 'spec' ? 'text-blue-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          <span className="text-xs">Spec</span>
        </button>
      </div>
    </div>
  );
};

export default App;
