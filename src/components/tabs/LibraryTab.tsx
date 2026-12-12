import React, { useState, useEffect } from 'react';
import { KNOWLEDGE_MODULES } from '../../data/knowledgeModules';
import { NUCLEI_META } from '../../data/nucleiAndSyllabus';
import { NucleusId, ProgressiveQuestion, SkillKey, TabId } from '../../types';
import { EngineeringVisualizer } from '../visualizers/EngineeringVisualizers';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Compass,
  FlaskConical,
  Layers,
  Sigma,
  Target,
  XCircle,
} from 'lucide-react';

interface Props {
  selectedNucleus: NucleusId;
  onSelectNucleus: (n: NucleusId) => void;
  completedSteps: Record<string, boolean>;
  onToggleStep: (stepKey: string) => void;
  onRecordAnswer: (payload: {
    questionId: string;
    source: 'modulo';
    nucleus: NucleusId;
    topicId: string;
    selectedIndex: number;
    correct: boolean;
    skills: SkillKey[];
    errorSummaryIfWrong?: { title: string; summary: string; fullExplanation: string };
  }) => void;
  onNavigate: (tab: TabId) => void;
}

const LEVEL_LABELS: Record<ProgressiveQuestion['level'], { title: string; subtitle: string; badgeClass: string }> = {
  basico: {
    title: 'Nível 1 — Básico (Reconhecimento Conceitual)',
    subtitle: 'Fixação de definições, grandezas e relações fundamentais.',
    badgeClass: 'text-emerald-700',
  },
  intermediario: {
    title: 'Nível 2 — Intermediário (Aplicação & Cálculo)',
    subtitle: 'Integração de dados operacionais, unidades e fórmulas.',
    badgeClass: 'text-[#0E4D64]',
  },
  avancado: {
    title: 'Nível 3 — Avançado (Padrão Decisório 2026)',
    subtitle: 'Diagnóstico em cenários industriais e múltiplas etapas.',
    badgeClass: 'text-amber-700',
  },
};

export const LibraryTab: React.FC<Props> = ({
  selectedNucleus,
  onSelectNucleus,
  completedSteps,
  onToggleStep,
  onRecordAnswer,
  onNavigate,
}) => {
  const [activeModuleId, setActiveModuleId] = useState<string>(
    KNOWLEDGE_MODULES.find((m) => m.nucleus === selectedNucleus)?.id || KNOWLEDGE_MODULES[0].id
  );
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const match = KNOWLEDGE_MODULES.find((m) => m.nucleus === selectedNucleus);
    if (match) setActiveModuleId(match.id);
  }, [selectedNucleus]);

  const mod = KNOWLEDGE_MODULES.find((m) => m.id === activeModuleId) || KNOWLEDGE_MODULES[0];
  const nucleusMeta = NUCLEI_META.find((n) => n.id === mod.nucleus)!;

  const sectionKeys = [
    `${mod.id}_A`,
    `${mod.id}_B`,
    `${mod.id}_C`,
    `${mod.id}_D`,
    `${mod.id}_E`,
    `${mod.id}_F`,
  ];
  const completedCount = sectionKeys.filter((k) => completedSteps[k]).length;

  const handleConfirmQuestion = (q: ProgressiveQuestion) => {
    const picked = selectedAnswers[q.id];
    if (picked === undefined) return;
    const isCorrect = picked === q.correctIndex;
    setSubmitted((prev) => ({ ...prev, [q.id]: true }));
    onRecordAnswer({
      questionId: q.id,
      source: 'modulo',
      nucleus: mod.nucleus,
      topicId: mod.id,
      selectedIndex: picked,
      correct: isCorrect,
      skills: q.skills,
      errorSummaryIfWrong: !isCorrect
        ? {
            title: `Erro no módulo: ${nucleusMeta.shortName} (${q.level})`,
            summary: q.stem.slice(0, 140) + (q.stem.length > 140 ? '...' : ''),
            fullExplanation: q.explanation,
          }
        : undefined,
    });
  };

  return (
    <div className="space-y-6">
      {/* Module Selector Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              Biblioteca Progressiva de Conhecimentos
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-3xl">
              Trilha didática estruturada da base conceitual à tomada de decisão operacional no padrão CESGRANRIO 2026.3, com simuladores interativos e treinamento em 3 níveis.
            </p>
          </div>
          <div className="text-xs font-mono text-[#0E4D64] font-semibold tabular-nums">
            Etapas concluídas neste módulo: {completedCount} / 6
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {KNOWLEDGE_MODULES.map((m) => {
            const meta = NUCLEI_META.find((n) => n.id === m.nucleus)!;
            const active = m.id === mod.id;
            return (
              <button
                key={m.id}
                onClick={() => {
                  setActiveModuleId(m.id);
                  onSelectNucleus(m.nucleus);
                }}
                className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B192C] text-white border-[#0B192C]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {meta.shortName}
              </button>
            );
          })}
        </div>
      </section>

      {/* Module Title Banner */}
      <section className="bg-[#0B192C] text-white rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-sky-300 uppercase tracking-wider">
            {nucleusMeta.name} · Questões 2026.3: {nucleusMeta.questions2026.map((q) => `Q${q}`).join(', ')}
          </div>
          <h2 className="font-display text-xl font-bold mt-1">{mod.title}</h2>
          <p className="text-sm text-slate-300 mt-1">{mod.subtitle}</p>
        </div>
        <button
          onClick={() => onNavigate('lab')}
          className="px-4 py-2 bg-[#0E4D64] hover:bg-[#13627F] text-white text-xs font-semibold rounded-lg border border-sky-400/30 transition-colors whitespace-nowrap shrink-0"
        >
          Ver questões oficiais no Laboratório
        </button>
      </section>

      {/* Interactive Engineering Visualizer */}
      <EngineeringVisualizer id={mod.visualizerId} />

      {/* A. Fundamentos */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#0E4D64]" />
            <h3 className="font-display font-semibold text-base text-[#0B192C]">
              A. Fundamentos Essenciais
            </h3>
          </div>
          <button
            onClick={() => onToggleStep(`${mod.id}_A`)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
              completedSteps[`${mod.id}_A`]
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {completedSteps[`${mod.id}_A`] ? 'Fundamentos Revisados' : 'Marcar como Estudado'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mod.fundamentals.map((f, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2.5">
              <h4 className="font-semibold text-sm text-slate-900">{f.heading}</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{f.body}</p>
              <div className="pt-2 border-t border-slate-200 text-xs text-[#0E4D64] font-medium">
                Ponto-chave: {f.keyTakeaway}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* B. Entendendo na Prática */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#0E4D64]" />
            <h3 className="font-display font-semibold text-base text-[#0B192C]">
              B. Entendendo na Prática (Dutos e Terminais)
            </h3>
          </div>
          <button
            onClick={() => onToggleStep(`${mod.id}_B`)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
              completedSteps[`${mod.id}_B`]
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {completedSteps[`${mod.id}_B`] ? 'Prática Revisada' : 'Marcar como Estudado'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mod.practicalApplications.map((p, idx) => (
            <div key={idx} className="border border-slate-200 rounded-lg p-4 space-y-2">
              <div className="text-xs font-mono text-[#0E4D64] font-semibold">
                Equipamento / Sistema: {p.equipment}
              </div>
              <h4 className="font-semibold text-sm text-slate-900">{p.scenario}</h4>
              <p className="text-sm text-slate-700 leading-relaxed">{p.explanation}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C. Como a CESGRANRIO Cobra */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0E4D64]" />
            <h3 className="font-display font-semibold text-base text-[#0B192C]">
              C. Como a CESGRANRIO Cobra (2023 × 2026)
            </h3>
          </div>
          <button
            onClick={() => onToggleStep(`${mod.id}_C`)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
              completedSteps[`${mod.id}_C`]
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {completedSteps[`${mod.id}_C`] ? 'Estilo Revisado' : 'Marcar como Estudado'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mod.cesgranrioExamples.map((ex, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-4 border space-y-2 ${
                ex.year === '2023'
                  ? 'bg-slate-50 border-slate-200'
                  : 'bg-[#F0F7FA] border-[#BAE6FD]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className={ex.year === '2023' ? 'text-slate-700' : 'text-[#0E4D64]'}>
                  Padrão {ex.year} · {ex.reference}
                </span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{ex.description}</p>
              <div className="text-xs text-slate-600 pt-1">
                <strong>Exigência cognitiva:</strong> {ex.cognitiveDemand}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* D. Pontos de Atenção */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <h3 className="font-display font-semibold text-base text-[#0B192C]">
              D. Pontos de Atenção e Pegadinhas Frequentes
            </h3>
          </div>
          <button
            onClick={() => onToggleStep(`${mod.id}_D`)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
              completedSteps[`${mod.id}_D`]
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {completedSteps[`${mod.id}_D`] ? 'Alertas Revisados' : 'Marcar como Estudado'}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mod.attentionPoints.map((pt, idx) => (
            <div key={idx} className="bg-red-50/50 border border-red-200 rounded-lg p-4 space-y-2">
              <div className="text-sm font-semibold text-red-800">{pt.trap}</div>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong>Por que acontece:</strong> {pt.whyItHappens}
              </p>
              <p className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded p-2 leading-relaxed">
                <strong>Como evitar na prova:</strong> {pt.howToAvoid}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* E. Fórmulas e Relações */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Sigma className="w-4 h-4 text-[#0E4D64]" />
            <h3 className="font-display font-semibold text-base text-[#0B192C]">
              E. Fórmulas, Unidades e Exemplo Resolvido
            </h3>
          </div>
          <button
            onClick={() => onToggleStep(`${mod.id}_E`)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
              completedSteps[`${mod.id}_E`]
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {completedSteps[`${mod.id}_E`] ? 'Fórmulas Revisadas' : 'Marcar como Estudado'}
          </button>
        </div>
        <div className="space-y-3">
          {mod.formulas.map((f, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-sm text-slate-900">{f.name}</span>
                <span className="font-mono text-xs text-slate-500">Unidades: {f.units}</span>
              </div>
              <div className="bg-[#0B192C] text-sky-200 font-mono text-sm px-3 py-2 rounded">
                {f.expression}
              </div>
              <div className="text-xs text-slate-600">
                <strong>Variáveis:</strong> {f.variables}
              </div>
              <div className="text-xs text-slate-800 bg-white border border-slate-200 rounded p-2.5">
                <strong>Exemplo aplicado:</strong> {f.workedExample}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* F. Treinamento em 3 Níveis */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#0E4D64]" />
            <div>
              <h3 className="font-display font-semibold text-base text-[#0B192C]">
                F. Treinamento Progressivo (Básico → Intermediário → Avançado)
              </h3>
              <p className="text-xs text-slate-500">
                Resolva os 3 níveis para consolidar teoria, cálculo e diagnóstico operacional. Suas respostas atualizam a Revisão Inteligente e o Meu Desempenho.
              </p>
            </div>
          </div>
          <button
            onClick={() => onToggleStep(`${mod.id}_F`)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors shrink-0 ${
              completedSteps[`${mod.id}_F`]
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {completedSteps[`${mod.id}_F`] ? 'Treino Concluído' : 'Marcar como Treinado'}
          </button>
        </div>

        <div className="space-y-5">
          {mod.trainingQuestions.map((q) => {
            const levelMeta = LEVEL_LABELS[q.level];
            const picked = selectedAnswers[q.id];
            const isSubmitted = submitted[q.id];
            const isCorrect = picked === q.correctIndex;

            return (
              <div key={q.id} className="border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className={`text-xs font-semibold ${levelMeta.badgeClass}`}>
                      {levelMeta.title}
                    </div>
                    <div className="text-xs text-slate-500">{levelMeta.subtitle}</div>
                  </div>
                  <FlaskConical className="w-4 h-4 text-slate-400" />
                </div>

                <p className="text-sm text-slate-900 leading-relaxed font-medium">{q.stem}</p>

                <div className="space-y-2">
                  {q.alternatives.map((alt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = picked === idx;
                    const isRightOption = idx === q.correctIndex;

                    let optStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                    if (isSubmitted) {
                      if (isRightOption) {
                        optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (isSelected && !isRightOption) {
                        optStyle = 'border-red-400 bg-red-50 text-red-900';
                      } else {
                        optStyle = 'border-slate-200 bg-slate-50 text-slate-500';
                      }
                    } else if (isSelected) {
                      optStyle = 'border-[#0E4D64] bg-[#F0F7FA] text-[#0B192C] font-medium';
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isSubmitted}
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors flex items-start gap-2.5 ${optStyle}`}
                      >
                        <span className="font-mono font-semibold shrink-0">{letter})</span>
                        <span>{alt}</span>
                      </button>
                    );
                  })}
                </div>

                {!isSubmitted ? (
                  <button
                    disabled={picked === undefined}
                    onClick={() => handleConfirmQuestion(q)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#0E4D64] text-white hover:bg-[#0B3B4E] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Confirmar Resposta
                  </button>
                ) : (
                  <div
                    className={`rounded-lg p-4 border space-y-1.5 text-xs ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-red-50 border-red-200 text-red-950'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold text-sm">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          <span>Resposta Correta ({String.fromCharCode(65 + q.correctIndex)})</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-red-700" />
                          <span>
                            Incorreta — Gabarito oficial deste treino: {String.fromCharCode(65 + q.correctIndex)}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="leading-relaxed text-slate-800">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
