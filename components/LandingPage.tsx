
import React from 'react';
import { UserRole } from '../types';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="space-y-24 py-12">
      <section className="flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
        <div className="lg:w-1/2 space-y-8">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full font-bold text-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
            A #1 para Profissionais de Saúde Regulamentados
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Pare de procurar.<br />
            Comece a <span className="text-blue-600">combinar.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-xl">
            Alertas em tempo real para vagas farmacêuticas. Seja notificado via Telegram no segundo em que uma vaga corresponder ao seu turno, salário e localização.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => onLogin(UserRole.CANDIDATE)}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-200"
            >
              Sou Candidato
            </button>
            <button 
              onClick={() => onLogin(UserRole.EMPLOYER)}
              className="px-8 py-4 bg-white text-gray-800 border-2 rounded-2xl font-bold text-lg hover:bg-gray-50 transition"
            >
              Sou Recrutador
            </button>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500 justify-center lg:justify-start">
            <span className="flex items-center gap-1">✅ Plano Gratuito Disponível</span>
            <span className="flex items-center gap-1">✅ Alertas em Tempo Real</span>
          </div>
        </div>
        <div className="lg:w-1/2 relative">
          <div className="absolute -inset-4 bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
          <img src="https://picsum.photos/seed/medical/800/600" alt="Preview do Painel" className="rounded-3xl shadow-2xl border-8 border-white" />
          <div className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.45 12.15l-2.42-2.42 2.42-2.42c.39-.39.39-1.02 0-1.41s-1.02-.39-1.41 0l-2.42 2.42-2.42-2.42c-.39-.39-1.02-.39-1.41 0s-.39 1.02 0 1.41l2.42 2.42-2.42 2.42c-.39.39-.39 1.02 0 1.41s1.02.39 1.41 0l2.42-2.42 2.42 2.42c.39.39 1.02.39 1.41 0s.39-1.02 0-1.41z" /></svg>
            </div>
            <div>
              <p className="font-bold text-sm">Nova Vaga Encontrada!</p>
              <p className="text-xs text-gray-500">Farmacêutico Noturno - R$ 6k</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white p-12 rounded-3xl border shadow-sm">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold text-gray-900">Por que profissionais especializados nos amam</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Portais de emprego tradicionais são genéricos demais. Nós focamos nas necessidades específicas das profissões regulamentadas.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-xl font-bold">Alertas Ultra-rápidos</h3>
            <p className="text-gray-600 leading-relaxed">Não espere por e-mails diários. Receba alertas no Telegram em até 60 segundos após a publicação da vaga.</p>
          </div>
          <div className="space-y-4">
            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
            </div>
            <h3 className="text-xl font-bold">Filtros de Turno e Salário</h3>
            <p className="text-gray-600 leading-relaxed">Busque especificamente por plantões noturnos, finais de semana ou pisos salariais essenciais para o seu estilo de vida.</p>
          </div>
          <div className="space-y-4">
            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-xl font-bold">Candidatura em 1 Clique</h3>
            <p className="text-gray-600 leading-relaxed">Currículo salvo e CRF pré-verificado para candidaturas na velocidade da luz.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
