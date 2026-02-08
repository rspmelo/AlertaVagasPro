
import React, { useState } from 'react';
import { User, Job } from '../types';

const MOCK_JOBS: Job[] = [
  {
    id: 'j-1',
    employerId: 'e-1',
    employerName: 'Drogaria FarmaPlus',
    title: 'Farmacêutico Gerente',
    location: 'São Paulo, SP',
    salary: 6500,
    shift: 'Day',
    description: 'Cargo de farmacêutico líder com foco em gestão de estoque e serviços clínicos.',
    createdAt: new Date().toISOString(),
    requirements: ['Graduação em Farmácia', '3+ anos de experiência', 'CRF Ativo'],
    tags: ['Gestão', 'Clínico']
  },
  {
    id: 'j-2',
    employerId: 'e-2',
    employerName: 'Hospital da Cidade',
    title: 'Farmacêutico Hospitalar',
    location: 'Rio de Janeiro, RJ',
    salary: 5800,
    shift: 'Night',
    description: 'Preparação de dose unitária e participação em rounds multidisciplinares.',
    createdAt: new Date().toISOString(),
    requirements: ['Graduação em Farmácia', 'Residência hospitalar preferencial'],
    tags: ['Hospitalar', 'Plantão Noturno']
  }
];

interface CandidateDashboardProps {
  user: User;
}

const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'alerts' | 'profile'>('feed');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <div className="flex flex-col items-center text-center mb-6">
            <img src={user.avatar} className="w-20 h-20 rounded-full border-4 border-blue-50 mb-4" />
            <h3 className="font-bold text-lg">{user.name}</h3>
            <p className="text-gray-500 text-sm">Farmacêutica</p>
          </div>
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('feed')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition ${activeTab === 'feed' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
              Feed de Vagas
            </button>
            <button 
              onClick={() => setActiveTab('alerts')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition ${activeTab === 'alerts' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              Alertas Inteligentes
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition ${activeTab === 'profile' ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              Meu Perfil
            </button>
          </nav>
        </div>
      </div>

      <div className="lg:col-span-3 space-y-6">
        {activeTab === 'feed' && (
          <>
            <div className="bg-white p-4 rounded-2xl border shadow-sm flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 w-full">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </span>
                  <input type="text" placeholder="Buscar cargos ou palavras-chave..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition" />
                </div>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <select className="px-3 py-2 border border-gray-200 rounded-xl bg-white text-sm outline-none focus:ring-2 focus:ring-blue-100">
                  <option>Qualquer Localidade</option>
                  <option>São Paulo, SP</option>
                  <option>Rio de Janeiro, RJ</option>
                  <option>Belo Horizonte, MG</option>
                </select>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-700 transition shadow-md whitespace-nowrap">
                  Buscar
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 px-1">Vagas Recomendadas</h2>
              {MOCK_JOBS.map(job => (
                <div key={job.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 group-hover:bg-blue-100 transition-colors -z-0"></div>
                  <div className="relative z-10 flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase mb-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z" /></svg>
                        {job.employerName}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          R$ {job.salary.toLocaleString('pt-BR')}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          Turno: {job.shift === 'Day' ? 'Diurno' : 'Noturno'}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col justify-end gap-2 md:items-end">
                      <button className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100 whitespace-nowrap">
                        Candidatura Rápida
                      </button>
                      <button className="px-6 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-semibold hover:bg-gray-100 transition whitespace-nowrap">
                        Ver Detalhes
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'alerts' && (
          <div className="bg-white p-8 rounded-2xl border shadow-sm space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Alertas de Vagas</h2>
                <p className="text-gray-500">Seja notificado no instante em que uma vaga compatível for publicada.</p>
              </div>
              <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white cursor-pointer hover:scale-105 transition">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15.27-.42.44-.73.44-.15 0-.3-.04-.44-.12-1.33-.77-2.9-1.21-4.47-1.21-1.57 0-3.14.44-4.47 1.21-.14.08-.29.12-.44.12-.31 0-.58-.17-.73-.44-.18-.33-.07-.73.26-.92 1.57-.91 3.42-1.42 5.38-1.42s3.81.51 5.38 1.42c.33.19.44.59.26.92zm1.11 3.03c-.19.33-.59.44-.92.26-1.54-.89-3.35-1.39-5.27-1.39s-3.73.5-5.27 1.39c-.33.19-.73.07-.92-.26-.19-.33-.07-.73.26-.92 1.83-1.06 3.99-1.64 6.32-1.64s4.49.58 6.32 1.64c.33.19.44.59.26.92zm.65 3.32c-.22.38-.68.51-1.06.29-1.85-1.07-4.04-1.67-6.34-1.67s-4.49.6-6.34 1.67c-.38.22-.84.09-1.06-.29s-.09-.84.29-1.06c2.14-1.24 4.67-1.92 7.33-1.92s5.19.68 7.33 1.92c.38.22.51.68.29 1.06z" /></svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-blue-900">Integração com Telegram</h4>
                <p className="text-sm text-blue-700">Conecte sua conta ao @AlertaVagasBot para receber alertas em tempo real.</p>
              </div>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-xl font-bold shadow-sm hover:shadow transition">
                Conectar Bot
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-2xl flex justify-between items-center group hover:border-blue-200 transition">
                <div>
                  <h4 className="font-bold">Farmacêutico em São Paulo</h4>
                  <p className="text-sm text-gray-500">Turno Diurno • Min R$ 5.000 • Raio de 10km</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                  <button className="p-2 text-gray-400 hover:text-red-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white p-8 rounded-2xl border shadow-sm text-center">
            <h2 className="text-2xl font-bold mb-4">Configurações de Perfil</h2>
            <p className="text-gray-500 mb-8">Gerencie seus documentos, número do CRF e histórico profissional.</p>
            <div className="max-w-md mx-auto space-y-4">
              <div className="p-4 border-2 border-dashed border-gray-200 rounded-2xl hover:border-blue-400 cursor-pointer transition">
                <p className="text-sm font-medium text-gray-600">Carregar Currículo (PDF)</p>
                <p className="text-xs text-gray-400">Clique para selecionar ou arraste o arquivo</p>
              </div>
              <div className="text-left space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase">Número do CRF</label>
                <input type="text" placeholder="Ex: 12345-SP" className="w-full px-4 py-2 border rounded-xl" />
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold">Salvar Alterações</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateDashboard;
