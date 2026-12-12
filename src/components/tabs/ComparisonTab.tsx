import React, { useState } from 'react';
import { EVOLUTION_EXAMPLES, NUCLEI_META } from '../../data/nucleiAndSyllabus';
import { NucleusId } from '../../types';
import { ArrowRightLeft, Layers } from 'lucide-react';

export const ComparisonTab: React.FC = () => {
  const [selectedNucleus, setSelectedNucleus] = useState<NucleusId>('instrumentacao');
  const active = NUCLEI_META.find((n) => n.id === selectedNucleus) || NUCLEI_META[0];

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              O que mudou entre 2023 e 2026 — Comparação por Núcleo
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Selecione qualquer um dos 8 núcleos para comparar o padrão de 2023.1 (referência do relatório comparativo) com a Prova 14 de 2026.3.
            </p>
          </div>
          <div className="text-xs text-slate-500">
            Fato documental (2026.3) · Interpretação pedagógica (comparativo)
          </div>
        </div>

        {/* Gráfico Comparativo por Núcleo (Incidência real 2026.3 + Densidade de Contextualização) */}
        <div className="mb-6 bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div className="text-xs font-semibold text-slate-700 mb-3">
            Distribuição auditada da Prova 14 (2026.3 — 40 questões) por Núcleo (clique para inspecionar)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {NUCLEI_META.map((n) => {
              const isSelected = n.id === selectedNucleus;
              return (
                <button
                  key={n.id}
                  onClick={() => setSelectedNucleus(n.id)}
                  className={`text-left p-3 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-[#0B192C] text-white border-[#0B192C]'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-[#0E4D64]'
                  }`}
                >
                  <div className="text-[11px] font-medium truncate opacity-80">{n.shortName}</div>
                  <div className="font-mono text-lg font-bold mt-1 tabular-nums">{n.questions2026.length} q</div>
                  <div className="text-[10px] opacity-75 truncate">
                    {n.questions2026.map((q) => `Q${q}`).join(' · ')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Experiência Lado a Lado do Núcleo Selecionado */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0E4D64] flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5" />
              {active.name}
            </h2>
            <span className="text-xs font-mono text-slate-600">
              2026.3: {active.questions2026.map((q) => `Q${q}`).join(', ')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-2">
              <div className="text-xs font-semibold text-slate-500">Como apareceu em 2023 (Referência Comparativa)</div>
              <p className="text-sm text-slate-700 leading-relaxed">{active.summary2023}</p>
            </div>
            <div className="bg-sky-50/50 border border-sky-200 rounded-lg p-5 space-y-2">
              <div className="text-xs font-semibold text-[#0E4D64]">Como apareceu em 2026 (Fato Documental · Prova 14)</div>
              <p className="text-sm text-slate-800 leading-relaxed">{active.summary2026}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-semibold text-slate-500">Diferença na construção do enunciado</div>
              <p className="text-xs text-slate-700 leading-relaxed">{active.statementDifference}</p>
            </div>
            <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-semibold text-slate-500">Conhecimento necessário</div>
              <p className="text-xs text-slate-700 leading-relaxed">{active.requiredKnowledge}</p>
            </div>
            <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-semibold text-slate-500">Raciocínio exigido</div>
              <p className="text-xs text-slate-700 leading-relaxed">{active.requiredReasoning}</p>
            </div>
            <div className="border border-slate-200 rounded-lg p-4 space-y-1.5 md:col-span-2 lg:col-span-2">
              <div className="text-xs font-semibold text-slate-500">Exemplo concreto de cobrança</div>
              <p className="text-xs text-slate-700 leading-relaxed">{active.exampleComparison}</p>
            </div>
            <div className="bg-emerald-50/60 border border-emerald-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-semibold text-emerald-800">O que o candidato precisa aprender</div>
              <p className="text-xs text-emerald-900 leading-relaxed">{active.whatToLearn}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recurso Visual: EVOLUÇÃO DA COBRANÇA */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Layers className="w-5 h-5 text-[#0E4D64]" />
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B192C]">
              Evolução da Cobrança — Transformação do Mesmo Conhecimento
            </h2>
            <p className="text-xs text-slate-500">
              Três exemplos emblemáticos de como a CESGRANRIO elevou o nível de aplicação sem sair do núcleo programático.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {EVOLUTION_EXAMPLES.map((ex) => (
            <div key={ex.id} className="border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display font-bold text-base text-[#0B192C]">{ex.title}</h3>
                <span className="text-xs text-slate-500">{ex.nucleus}</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <div className="text-xs font-semibold text-slate-500 mb-1">Nível 1 · Padrão 2023 (Reconhecimento)</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{ex.pattern2023}</p>
                </div>
                <div className="bg-[#0B192C] text-white rounded-lg p-4">
                  <div className="text-xs font-semibold text-sky-300 mb-1">Nível 2 · Padrão 2026 (Aplicação Operacional)</div>
                  <p className="text-xs text-slate-200 leading-relaxed">{ex.pattern2026}</p>
                </div>
              </div>

              <div className="bg-violet-50/70 border border-violet-200 rounded-lg p-3.5 text-xs text-violet-950 leading-relaxed">
                <strong>Por que representam níveis diferentes do mesmo conhecimento:</strong> {ex.whyDifferent}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
