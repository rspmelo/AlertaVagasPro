
import React, { useState } from 'react';
import { User, Job, Application } from '../types';
import { generateJobDescription } from '../services/geminiService';

const MOCK_APPLICANTS: Application[] = [
  { id: 'a-1', jobId: 'j-1', candidateId: 'c-1', candidateName: 'Lucas Silva', status: 'pending', appliedAt: new Date().toISOString() },
  { id: 'a-2', jobId: 'j-1', candidateId: 'c-2', candidateName: 'Mariana Costa', status: 'reviewed', appliedAt: new Date().toISOString() }
];

interface EmployerDashboardProps {
  user: User;
}

const EmployerDashboard: React.FC<EmployerDashboardProps> = ({ user }) => {
  const [isPosting, setIsPosting] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', location: '', requirements: '', salary: 0 });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedDesc, setGeneratedDesc] = useState('');

  const handleAIDescription = async () => {
    if (!newJob.title) return;
    setIsGenerating(true);
    const desc = await generateJobDescription(newJob.title, newJob.requirements.split(','));
    setGeneratedDesc(desc || '');
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Console do Empregador</h1>
          <p className="text-gray-500">Gerencie suas publicações e revise novos talentos.</p>
        </div>
        <button 
          onClick={() => setIsPosting(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-100"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Publicar Vaga
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="font-bold text-lg">Vagas Ativas</h3>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">2 Online</span>
            </div>
            <div className="divide-y">
              <div className="p-6 hover:bg-gray-50 transition">
                <div className="flex justify-between mb-2">
                  <h4 className="font-bold text-blue-600">Farmacêutico Gerente</h4>
                  <span className="text-xs text-gray-400">Postada há 2 dias</span>
                </div>
                <div className="flex gap-4 text-sm text-gray-500 mb-4">
                  <span>São Paulo, SP</span>
                  <span>R$ 6.500</span>
                  <span className="flex items-center gap-1"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg> 12 Candidatos</span>
                </div>
                <div className="flex gap-2">
                  <button className="text-sm font-bold text-blue-600 hover:underline">Ver Candidatos</button>
                  <button className="text-sm font-bold text-gray-400 hover:underline">Editar</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-lg mb-4">Estatísticas Rápidas</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-blue-600 font-bold text-2xl">24</p>
                <p className="text-blue-800 text-xs font-semibold">VISITAS ESTA SEMANA</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl">
                <p className="text-green-600 font-bold text-2xl">12</p>
                <p className="text-green-800 text-xs font-semibold">NOVOS CANDIDATOS</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-2xl text-white shadow-xl shadow-blue-100">
            <h3 className="font-bold text-lg mb-2">Upgrade para Empresa Pro</h3>
            <p className="text-sm text-blue-100 mb-6">Desbloqueie vagas em destaque, candidatos ilimitados e ferramentas de triagem com IA.</p>
            <button className="w-full bg-white text-blue-600 py-2.5 rounded-xl font-bold hover:bg-blue-50 transition">
              Fazer Upgrade
            </button>
          </div>
        </div>
      </div>

      {isPosting && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-2xl font-bold">Publicar Nova Vaga</h2>
              <button onClick={() => setIsPosting(false)} className="text-gray-400 hover:text-gray-600 p-2"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg></button>
            </div>
            <div className="p-8 space-y-6 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Título do Cargo</label>
                  <input value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} type="text" placeholder="Ex: Farmacêutico Clínico" className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Localização</label>
                  <input value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} type="text" placeholder="Cidade, Estado" className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 uppercase tracking-wide">Requisitos (separados por vírgula)</label>
                <textarea value={newJob.requirements} onChange={e => setNewJob({...newJob, requirements: e.target.value})} placeholder="CRF ativo, Especialização em Oncologia..." className="w-full px-4 py-3 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition h-20" />
              </div>

              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-blue-900 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" clipRule="evenodd" /></svg>
                    Assistente de IA
                  </h4>
                  <button 
                    disabled={isGenerating || !newJob.title}
                    onClick={handleAIDescription}
                    className="text-sm font-bold text-blue-600 bg-white px-3 py-1 rounded-lg border shadow-sm hover:shadow transition disabled:opacity-50"
                  >
                    {isGenerating ? 'Gerando...' : 'Gerar Descrição Mágica'}
                  </button>
                </div>
                {generatedDesc && (
                  <div className="text-sm text-blue-800 bg-white/50 p-4 rounded-xl border border-blue-200">
                    {generatedDesc}
                  </div>
                )}
              </div>
            </div>
            <div className="p-6 border-t flex gap-4">
              <button className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">Publicar Vaga</button>
              <button onClick={() => setIsPosting(false)} className="px-8 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition">Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployerDashboard;
