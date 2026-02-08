
import React from 'react';

const ProductSpec: React.FC = () => {
  return (
    <div className="space-y-12 pb-20">
      <header className="border-b pb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Especificações do Produto</h1>
        <p className="text-xl text-gray-500">AlertaVagas Pro - Arquitetura Técnica e Comercial</p>
      </header>

      <section id="value-prop" className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">A) Proposta de Valor</h2>
        <div className="bg-white p-6 rounded-2xl border shadow-sm prose max-w-none">
          <p>
            O AlertaVagas Pro é uma plataforma de empregos hiper-especializada para profissionais de saúde regulamentados (inicialmente farmacêuticos) que resolve o problema da "velocidade de mercado" na contratação. Ao contrário de sites genéricos, ele fornece alertas em tempo real via Telegram/Push baseados em filtros granulares de turno e validação de registro profissional (CRF).
          </p>
          <ul className="list-disc pl-6 text-gray-700">
            <li><strong>Diferencial 1:</strong> Alertas via bot do Telegram para notificações imediatas.</li>
            <li><strong>Diferencial 2:</strong> Foco em profissões regulamentadas (validação de CRF).</li>
            <li><strong>Diferencial 3:</strong> Filtros baseados em estilo de vida (turnos específicos e raios de distância).</li>
          </ul>
        </div>
      </section>

      <section id="personas" className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">B) Personas e Jornadas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-blue-600 mb-2">Candidata: Paula, Farmacêutica</h3>
            <p className="text-sm text-gray-600 mb-4">Deseja um turno noturno mais próximo de casa para equilibrar a vida familiar. Frustrada com vagas irrelevantes.</p>
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Jornada Principal</div>
            <p className="text-sm">Cadastro -> Define preferências (Noturno + 5km) -> Conecta Telegram -> Recebe Alerta -> Candidatura Rápida.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-blue-600 mb-2">Recrutador: Roberto, Gerente de RH</h3>
            <p className="text-sm text-gray-600 mb-4">Precisa preencher uma vaga urgente em uma rede de drogarias. Busca velocidade e CRFs válidos.</p>
            <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Jornada Principal</div>
            <p className="text-sm">Login -> Postagem Rápida -> Assistente de IA -> Recebe candidatos verificados -> Chat via WhatsApp.</p>
          </div>
        </div>
      </section>

      <section id="architecture" className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">F) Arquitetura Sugerida</h2>
        <pre className="bg-gray-900 text-blue-400 p-6 rounded-2xl overflow-x-auto text-sm font-mono">
{`
[ App Cliente (React/Mobile) ]
          |
          v
[ Gateway de API / Load Balancer ]
          |
    +-----+-------------------+
    |                         |
[ Auth (JWT/OAuth) ]    [ Lógica de App (Node.js) ] --- [ Gemini AI ]
    |                         |
    +----------+--------------+
               |
    +----------+----------+-----------+
    |                     |           |
[ Postgres (DB) ]    [ Redis ]   [ Buscador (Meili) ]
    |                (Filas)          |
    +----------+----------+-----------+
               |
    +----------+----------+
    |                     |
[ Bot do Telegram ] [ Svc de Push/Email ]
`}
        </pre>
      </section>

      <section id="monetization" className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">I) Plano de Monetização</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-bold text-gray-900 mb-1">Gratuito</h3>
            <p className="text-3xl font-extrabold mb-4">R$ 0</p>
            <ul className="text-sm text-gray-600 space-y-2 mb-6">
              <li>• Busca em todas as vagas</li>
              <li>• 3 Alertas (Apenas no App)</li>
              <li>• Candidatura padrão</li>
            </ul>
            <div className="text-xs text-gray-400 font-bold uppercase">Entrada Básica</div>
          </div>
          <div className="bg-blue-600 p-6 rounded-2xl shadow-xl text-white transform scale-105">
            <h3 className="font-bold mb-1">Candidato PRO</h3>
            <p className="text-3xl font-extrabold mb-4">R$ 9,90 <span className="text-lg font-normal">/mês</span></p>
            <ul className="text-sm text-blue-100 space-y-2 mb-6">
              <li>• Alertas Ilimitados no Telegram</li>
              <li>• Melhorador de Currículo com IA</li>
              <li>• Destaque na lista de candidatos</li>
            </ul>
            <div className="text-xs text-blue-200 font-bold uppercase">Melhor Valor</div>
          </div>
          <div className="bg-gray-900 p-6 rounded-2xl border shadow-sm text-white">
            <h3 className="font-bold mb-1">Empresa</h3>
            <p className="text-3xl font-extrabold mb-4">R$ 49,00 <span className="text-lg font-normal">/vaga</span></p>
            <ul className="text-sm text-gray-400 space-y-2 mb-6">
              <li>• Publicações Ilimitadas</li>
              <li>• Ferramentas de Triagem ATS</li>
              <li>• Assistente de IA para Descrições</li>
            </ul>
            <div className="text-xs text-gray-500 font-bold uppercase">Para Negócios</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductSpec;
