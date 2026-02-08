
import React from 'react';
import { User } from '../types';

interface NavigationProps {
  user: User | null;
  activeTab: string;
  setActiveTab: (tab: any) => void;
  onLogout: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, activeTab, setActiveTab, onLogout }) => {
  return (
    <nav className="bg-white border-b sticky top-0 z-40 px-4">
      <div className="container mx-auto max-w-5xl flex justify-between items-center h-16">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
          <span className="font-bold text-xl text-gray-800 hidden sm:block">AlertaVagas <span className="text-blue-600">Pro</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <button 
            onClick={() => setActiveTab('home')}
            className={`${activeTab === 'home' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'} h-16 px-1 hover:text-blue-500 transition-colors`}
          >
            Início
          </button>
          {user && (
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`${activeTab === 'dashboard' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'} h-16 px-1 hover:text-blue-500 transition-colors`}
            >
              Painel
            </button>
          )}
          <button 
            onClick={() => setActiveTab('spec')}
            className={`${activeTab === 'spec' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'} h-16 px-1 hover:text-blue-500 transition-colors`}
          >
            Especificações
          </button>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-gray-800 leading-tight">{user.name}</p>
                <p className="text-xs text-blue-600 font-medium uppercase tracking-wider">Plano {user.plan.toUpperCase()}</p>
              </div>
              <img src={user.avatar} alt="Avatar" className="w-10 h-10 rounded-full border border-gray-200" />
              <button 
                onClick={onLogout}
                className="text-gray-400 hover:text-red-500 transition-colors p-2"
                title="Sair"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setActiveTab('home')}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Entrar
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
