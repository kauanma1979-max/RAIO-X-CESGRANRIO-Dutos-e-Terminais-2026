import React, { useState, useMemo, useEffect } from 'react';
import { SIMULATOR_QUESTIONS } from '../../data/simulatorQuestions';
import { NUCLEI_META } from '../../data/nucleiAndSyllabus';
import { NucleusId, SimulatorQuestion, SkillKey, TabId } from '../../types';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';

interface Props {
  onRecordAnswer: (payload: {
    questionId: string;
    source: 'simulador';
    mode: SimulatorQuestion['mode'];
    nucleus: NucleusId;
    topicId: string;
    selectedIndex: number;
    correct: boolean;
    skills: SkillKey[];
    errorSummaryIfWrong?: { title: string; summary: string; fullExplanation: string };
  }) => void;
  onNavigate: (tab: TabId) => void;
  onOpenLibrary: (nucleus: NucleusId) => void;
}

const MODE_META: Record<
  SimulatorQuestion['mode'],
  { title: string; subtitle: string; badge: string }
> = {
  '2023': {
    title: 'Modo 2023 — Estilo Direto e Delimitado',
    subtitle: 'Reconhecimento conceitual, fórmulas diretas e cálculos em etapa única (questões inéditas no perfil 2023).',
    badge: 'Perfil 2023',
  },
  '2026': {
    title: 'Modo 2026 — Situação-Problema Industrial',
    subtitle: 'Contextualização operacional, seleção de dados, diagnóstico e decisão técnica (questões inéditas no perfil 2026).',
    badge: 'Perfil 2026',
  },
  evolutivo: {
    title: 'Modo Evolutivo — Progressão em 3 Estágios',
    subtitle: 'O mesmo tema evolui do conceito direto (Estágio 1) ao diagnóstico operacional integrado (Estágio 3).',
    badge: 'Progressão 1 → 3',
  },
};

export const SimulatorTab: React.FC<Props> = ({
  onRecordAnswer,
  onNavigate,
  onOpenLibrary,
}) => {
  const [mode, setMode] = useState<SimulatorQuestion['mode']>('2026');
  const [nucleusFilter, setNucleusFilter] = useState<NucleusId | 'all'>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [submittedByQ, setSubmittedByQ] = useState<Record<string, boolean>>({});

  const questions = useMemo(() => {
    return SIMULATOR_QUESTIONS.filter((q) => {
      if (q.mode !== mode) return false;
      if (nucleusFilter !== 'all' && q.nucleus !== nucleusFilter) return false;
      return true;
    });
  }, [mode, nucleusFilter]);

  useEffect(() => {
    setActiveIdx(0);
  }, [mode, nucleusFilter]);

  const current: SimulatorQuestion | undefined = questions[activeIdx] || questions[0];

  const handleSubmit = () => {
    if (!current) return;
    const picked = selectedByQ[current.id];
    if (picked === undefined || submittedByQ[current.id]) return;
    const isCorrect = picked === current.correctIndex;
    setSubmittedByQ((prev) => ({ ...prev, [current.id]: true }));

    onRecordAnswer({
      questionId: current.id,
      source: 'simulador',
      mode: current.mode,
      nucleus: current.nucleus,
      topicId: current.topicId,
      selectedIndex: picked,
      correct: isCorrect,
      skills: current.skills,
      errorSummaryIfWrong: !isCorrect
        ? {
            title: `Erro no Simulador (${MODE_META[current.mode].badge}): ${current.skillEvaluated}`,
            summary: `Pegadinha: ${current.trapUsed}`,
            fullExplanation: `${current.commentedSolution.join(' ')} Revisar: ${current.knowledgeToReview}`,
          }
        : undefined,
    });
  };

  const handleRetryQuestion = (id: string) => {
    setSelectedByQ((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setSubmittedByQ((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const modeAnswered = questions.filter((q) => submittedByQ[q.id]).length;
  const modeCorrect = questions.filter(
    (q) => submittedByQ[q.id] && selectedByQ[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Header & Mode Selector */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              Simulador CESGRANRIO — Treinamento Inédito
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-3xl">
              Questões inéditas no estilo CESGRANRIO elaboradas para treinar as exigências observadas nos dois perfis de cobrança (sem alegar serem questões oficiais da prova 2023.1). O gabarito só é revelado após a confirmação.
            </p>
          </div>
          <div className="text-xs font-mono text-[#0E4D64] font-semibold tabular-nums">
            Sessão atual ({MODE_META[mode].badge}): {modeCorrect}/{modeAnswered} acertos
          </div>
        </div>

        {/* 3 Modes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(['2023', '2026', 'evolutivo'] as SimulatorQuestion['mode'][]).map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`text-left p-4 rounded-xl border transition-colors ${
                  active
                    ? 'bg-[#0B192C] text-white border-[#0B192C]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="font-display font-semibold text-sm">{MODE_META[m].title}</div>
                <p className={`text-xs mt-1 leading-relaxed ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                  {MODE_META[m].subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Filter + Item Navigator */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {questions.map((q, idx) => {
              const isCurrent = idx === activeIdx;
              const isSub = submittedByQ[q.id];
              const isRight = isSub && selectedByQ[q.id] === q.correctIndex;
              let btnStyle = 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
              if (isCurrent) {
                btnStyle = 'bg-[#0E4D64] text-white border-[#0E4D64]';
              } else if (isSub) {
                btnStyle = isRight
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-red-50 text-red-800 border-red-300';
              }
              return (
                <button
                  key={q.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-md border transition-colors tabular-nums ${btnStyle}`}
                >
                  #{idx + 1}
                  {q.evolutionStage ? ` (E${q.evolutionStage})` : ''}
                </button>
              );
            })}
          </div>

          <select
            value={nucleusFilter}
            onChange={(e) => setNucleusFilter(e.target.value as NucleusId | 'all')}
            className="px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
          >
            <option value="all">Todos os núcleos</option>
            {NUCLEI_META.map((n) => (
              <option key={n.id} value={n.id}>
                {n.shortName}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Active Simulator Question */}
      {!current ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
          <p className="text-sm font-medium text-slate-700">
            Nenhuma questão encontrada para este núcleo no {MODE_META[mode].badge}.
          </p>
          <button
            onClick={() => setNucleusFilter('all')}
            className="text-xs font-semibold text-[#0E4D64] underline"
          >
            Mostrar todos os núcleos neste modo
          </button>
        </div>
      ) : (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          {(() => {
            const nucleusName = NUCLEI_META.find((n) => n.id === current.nucleus)?.name || current.nucleus;
            const picked = selectedByQ[current.id];
            const isSubmitted = !!submittedByQ[current.id];
            const isCorrect = picked === current.correctIndex;

            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="text-xs font-mono text-[#0E4D64] font-semibold">
                    {MODE_META[current.mode].badge} · {nucleusName} · Dificuldade: {current.difficulty}
                    {current.evolutionStage ? ` · Estágio ${current.evolutionStage} de 3` : ''}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Cpu className="w-3.5 h-3.5 text-[#0E4D64]" />
                    <span>Habilidade: {current.skillEvaluated}</span>
                  </div>
                </div>

                <p className="text-base text-slate-900 leading-relaxed font-medium">
                  {current.stem}
                </p>

                <div className="space-y-2.5">
                  {current.alternatives.map((alt, idx) => {
                    const letter = String.fromCharCode(65 + idx);
                    const isSelected = picked === idx;
                    const isRightOpt = idx === current.correctIndex;

                    let optClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                    if (isSubmitted) {
                      if (isRightOpt) {
                        optClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                      } else if (isSelected && !isRightOpt) {
                        optClass = 'border-red-400 bg-red-50 text-red-900';
                      } else {
                        optClass = 'border-slate-200 bg-slate-50 text-slate-500';
                      }
                    } else if (isSelected) {
                      optClass = 'border-[#0E4D64] bg-[#F0F7FA] text-[#0B192C] font-medium';
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isSubmitted}
                        onClick={() =>
                          setSelectedByQ((prev) => ({ ...prev, [current.id]: idx }))
                        }
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${optClass}`}
                      >
                        <span className="font-mono font-bold shrink-0">{letter})</span>
                        <span>{alt}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-3">
                    {!isSubmitted ? (
                      <button
                        disabled={picked === undefined}
                        onClick={handleSubmit}
                        className="px-5 py-2.5 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        Confirmar Resposta e Ver Diagnóstico
                      </button>
                    ) : (
                      <button
                        onClick={() => handleRetryQuestion(current.id)}
                        className="px-4 py-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Refazer Questão
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      disabled={activeIdx <= 0}
                      onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                      className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
                    >
                      ← Anterior
                    </button>
                    <button
                      disabled={activeIdx >= questions.length - 1}
                      onClick={() => setActiveIdx((i) => Math.min(questions.length - 1, i + 1))}
                      className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
                    >
                      Próxima →
                    </button>
                  </div>
                </div>

                {/* Post-submission detailed feedback */}
                {isSubmitted && (
                  <div className="pt-4 border-t border-slate-200 space-y-4">
                    <div
                      className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                        isCorrect
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                          : 'bg-red-50 border-red-200 text-red-950'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-sm font-bold">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                            <span>
                              Resposta Correta! Gabarito: {String.fromCharCode(65 + current.correctIndex)}
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-red-700" />
                            <span>
                              Resposta Incorreta — Gabarito: {String.fromCharCode(65 + current.correctIndex)}. Uma Nota Laranja foi registrada no Caderno Visual.
                            </span>
                          </>
                        )}
                      </div>
                      {!isCorrect && (
                        <button
                          onClick={() => onNavigate('notes')}
                          className="text-xs font-semibold underline text-red-800"
                        >
                          Ver Nota Laranja →
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                        <div className="text-xs font-mono font-semibold text-[#0E4D64]">
                          RESOLUÇÃO COMENTADA
                        </div>
                        <ul className="space-y-1.5 text-sm text-slate-800">
                          {current.commentedSolution.map((step, i) => (
                            <li key={i} className="leading-relaxed">
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-amber-900">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>PEGADINHA UTILIZADA PELA BANCA</span>
                          </div>
                          <p className="text-sm text-amber-950 leading-relaxed">{current.trapUsed}</p>
                        </div>

                        <div className="bg-[#F0F7FA] border border-[#BAE6FD] rounded-xl p-4 space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0E4D64]">
                            <Layers className="w-3.5 h-3.5" />
                            <span>CONHECIMENTO QUE PRECISA SER REVISADO</span>
                          </div>
                          <p className="text-sm text-slate-900">{current.knowledgeToReview}</p>
                          <button
                            onClick={() => onOpenLibrary(current.nucleus)}
                            className="text-xs font-semibold text-[#0E4D64] hover:underline flex items-center gap-1"
                          >
                            Revisar módulo na Biblioteca
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700">
                        <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
                        <span>ANÁLISE DAS 5 ALTERNATIVAS</span>
                      </div>
                      <ul className="space-y-1.5 text-sm text-slate-800">
                        {current.alternativeAnalysis.map((line, i) => (
                          <li key={i} className="leading-relaxed">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </>
            );
          })()}
        </section>
      )}
    </div>
  );
};
