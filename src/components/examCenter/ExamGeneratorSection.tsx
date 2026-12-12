import React, { useState } from 'react';
import { PROMPT_MODELS } from '../../data/masterPromptText';
import { GeneratedMasterQuestion, NucleusId, SkillKey } from '../../types';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Play,
  ShieldCheck,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';

interface Props {
  generatedQuestions: GeneratedMasterQuestion[];
  onAddQuestions: (questions: GeneratedMasterQuestion[]) => void;
  onDeleteQuestion: (id: string) => void;
  onRecordAnswer: (payload: {
    questionId: string;
    source: 'gerador';
    mode: '2026';
    nucleus: NucleusId;
    topicId: string;
    selectedIndex: number;
    correct: boolean;
    skills: SkillKey[];
    errorSummaryIfWrong?: { title: string; summary: string; fullExplanation: string };
  }) => void;
  onStartSimulado: () => void;
}

const DISCIPLINES_9 = [
  { id: 'todas', label: 'Todas (Distribuição Equilibrada)' },
  { id: 'quimica', label: 'Química' },
  { id: 'mecanica', label: 'Mecânica' },
  { id: 'hidraulica', label: 'Hidráulica' },
  { id: 'instrumentacao', label: 'Instrumentação e Controle' },
  { id: 'metrologia', label: 'Metrologia' },
  { id: 'termodinamica', label: 'Termodinâmica' },
  { id: 'eletricidade', label: 'Eletricidade' },
  { id: 'magnetismo_radiacao', label: 'Magnetismo e Radiação' },
  { id: 'escoamento_bombas', label: 'Escoamento e Bombas' },
];

export const ExamGeneratorSection: React.FC<Props> = ({
  generatedQuestions,
  onAddQuestions,
  onDeleteQuestion,
  onRecordAnswer,
  onStartSimulado,
}) => {
  const [quantity, setQuantity] = useState<5 | 10 | 15 | 20>(5);
  const [discipline, setDiscipline] = useState<string>('todas');
  const [difficulty, setDifficulty] = useState<'intermediaria' | 'dificil' | 'muito_dificil' | 'misto'>('misto');
  const [lengthProfile, setLengthProfile] = useState<'media' | 'longa' | 'muito_longa' | 'misto'>('misto');
  const [chargingType, setChargingType] = useState<string>('mista');
  const [trainingMode, setTrainingMode] = useState<'simulado' | 'comentado' | 'revisao'>('simulado');
  const [modelType, setModelType] = useState<string>('misto');

  const [isGenerating, setIsGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [apiError, setApiError] = useState<string | null>(null);
  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [submittedByQ, setSubmittedByQ] = useState<Record<string, boolean>>({});

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setIsGenerating(true);

    try {
      const batchSize = 5;
      const totalBatches = Math.ceil(quantity / batchSize);
      const accumulated: GeneratedMasterQuestion[] = [];
      const avoidTopics = generatedQuestions.slice(0, 10).map((q) => q.subject);

      for (let b = 0; b < totalBatches; b++) {
        const currentCount = Math.min(batchSize, quantity - b * batchSize);
        setProgressMsg(
          `Gerando e auditando bloco ${b + 1} de ${totalBatches} (${accumulated.length}/${quantity} prontas)...`
        );

        const response = await fetch('/api/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            quantity: currentCount,
            nucleus: discipline,
            modelType,
            lengthProfile,
            difficultyProfile: difficulty,
            chargingType,
            trainingMode,
            avoidTopics: [...avoidTopics, ...accumulated.map((a) => a.subject)],
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(
            data.error || `Falha no bloco ${b + 1} (HTTP ${response.status}).`
          );
        }

        if (Array.isArray(data.questions)) {
          accumulated.push(...data.questions);
        }
      }

      if (accumulated.length === 0) {
        throw new Error('Nenhuma questão retornada pelo gerador.');
      }

      onAddQuestions(accumulated);
      setProgressMsg('');
    } catch (err: unknown) {
      setApiError(err instanceof Error ? err.message : 'Erro ao gerar questões.');
      setProgressMsg('');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleConfirm = (q: GeneratedMasterQuestion) => {
    const picked = selectedByQ[q.id];
    if (picked === undefined || submittedByQ[q.id]) return;
    const ok = picked === q.correctIndex;
    setSubmittedByQ((prev) => ({ ...prev, [q.id]: true }));
    onRecordAnswer({
      questionId: q.id,
      source: 'gerador',
      mode: '2026',
      nucleus: q.nucleus,
      topicId: `gen_${q.nucleus}`,
      selectedIndex: picked,
      correct: ok,
      skills: q.skills,
      errorSummaryIfWrong: !ok
        ? {
            title: `Erro Gerador 2026: ${q.subject}`,
            summary: `Pegadinha: ${q.trapUsed}`,
            fullExplanation: `${q.technicalJustification} ${q.stepByStepResolution.join(' ')}`,
          }
        : undefined,
    });
  };

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-mono font-semibold text-[#0E4D64]">
              GERADOR DE QUESTÕES — PADRÃO CESGRANRIO 2026
            </div>
            <h2 className="font-display font-bold text-lg text-[#0B192C] mt-0.5">
              Elaboração de Questões Inéditas de Alta Exigência (Modelos A–E)
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-3xl">
              Gera questões inéditas contextualizadas em dutos, terminais, instrumentação e bombas usando meta editorial 20/50/30 de extensão e dificuldade, com auditoria automática antes da exibição.
            </p>
          </div>
          {generatedQuestions.length > 0 && (
            <button
              type="button"
              onClick={onStartSimulado}
              className="px-4 py-2 bg-[#0B192C] hover:bg-slate-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5 text-sky-300" />
              <span>Abrir Simulado com Geradas ({generatedQuestions.length})</span>
            </button>
          )}
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Quantidade de Questões</span>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value) as 5 | 10 | 15 | 20)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value={5}>5 questões</option>
                <option value={10}>10 questões</option>
                <option value={15}>15 questões</option>
                <option value={20}>20 questões</option>
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Disciplina</span>
              <select
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                {DISCIPLINES_9.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Dificuldade</span>
              <select
                value={difficulty}
                onChange={(e) =>
                  setDifficulty(
                    e.target.value as 'intermediaria' | 'dificil' | 'muito_dificil' | 'misto'
                  )
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="misto">Mista (20% intermed. · 50% difícil · 30% muito difícil)</option>
                <option value="intermediaria">Intermediária</option>
                <option value="dificil">Difícil</option>
                <option value="muito_dificil">Muito difícil</option>
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Extensão dos Enunciados</span>
              <select
                value={lengthProfile}
                onChange={(e) =>
                  setLengthProfile(
                    e.target.value as 'media' | 'longa' | 'muito_longa' | 'misto'
                  )
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="misto">Mista (20% média · 50% longa · 30% muito longa)</option>
                <option value="media">Média (70–110 palavras)</option>
                <option value="longa">Longa (110–170 palavras)</option>
                <option value="muito_longa">Muito longa (170–230 palavras)</option>
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Tipo de Cobrança</span>
              <select
                value={chargingType}
                onChange={(e) => setChargingType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="mista">Mista</option>
                <option value="Conceitual">Conceitual</option>
                <option value="Cálculo">Cálculo</option>
                <option value="Interpretação">Interpretação</option>
                <option value="Diagnóstico operacional">Diagnóstico operacional</option>
                <option value="Integração de assuntos">Integração de assuntos</option>
                <option value="Diagramas e gráficos">Diagramas e gráficos</option>
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Modo de Treinamento</span>
              <select
                value={trainingMode}
                onChange={(e) =>
                  setTrainingMode(e.target.value as 'simulado' | 'comentado' | 'revisao')
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="simulado">Simulado (oculta gabarito até responder)</option>
                <option value="comentado">Treinamento comentado (auditoria visível)</option>
                <option value="revisao">Questões para revisão</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700">Modelo de Construção (A–E)</span>
              <select
                value={modelType}
                onChange={(e) => setModelType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                {PROMPT_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full md:w-auto px-5 py-2.5 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg disabled:opacity-60 flex items-center justify-center gap-2 transition-colors"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{progressMsg || 'Gerando questões...'}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Gerar {quantity} Questões Inéditas (Padrão 2026)</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {apiError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2.5 text-xs text-red-900">
              <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Erro na geração externa</div>
                <p>{apiError}</p>
              </div>
            </div>
          )}
        </form>
      </section>

      {/* Display Generated Questions according to trainingMode */}
      {generatedQuestions.length > 0 && (
        <section className="space-y-4">
          <div className="text-xs font-mono text-slate-600">
            Histórico persistido: {generatedQuestions.length} questão(ões) gerada(s) · Modo atual:{' '}
            <strong>{trainingMode}</strong>
          </div>

          {generatedQuestions.map((q, idx) => {
            const picked = selectedByQ[q.id];
            const isSubmitted = !!submittedByQ[q.id];
            const showDetails = isSubmitted || trainingMode === 'comentado';
            const isRight = picked === q.correctIndex;

            return (
              <article key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs font-mono font-bold text-[#0E4D64]">
                      QUESTÃO #{generatedQuestions.length - idx} · {q.discipline} · {q.difficulty} · {q.modelUsed} · ~
                      {q.approximateWordCount} palavras
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">
                      {q.subject} ({q.subsubject})
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteQuestion(q.id)}
                    className="p-1.5 text-slate-400 hover:text-red-700 rounded"
                    title="Remover questão"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm lg:text-base text-slate-900 leading-relaxed">{q.statement}</p>

                <div className="space-y-2">
                  {q.alternatives.map((alt, aIdx) => {
                    const letter = String.fromCharCode(65 + aIdx);
                    const selected = picked === aIdx;
                    const rightOpt = aIdx === q.correctIndex;
                    let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                    if (showDetails) {
                      if (rightOpt) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                      else if (selected && !rightOpt) cls = 'border-red-400 bg-red-50 text-red-900';
                    } else if (selected) {
                      cls = 'border-[#0E4D64] bg-[#F0F7FA] text-[#0B192C] font-medium';
                    }

                    return (
                      <button
                        key={aIdx}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => setSelectedByQ((prev) => ({ ...prev, [q.id]: aIdx }))}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm flex items-start gap-2.5 ${cls}`}
                      >
                        <span className="font-mono font-bold shrink-0">({letter})</span>
                        <span>{alt}</span>
                      </button>
                    );
                  })}
                </div>

                {!isSubmitted && (
                  <button
                    type="button"
                    disabled={picked === undefined}
                    onClick={() => handleConfirm(q)}
                    className="px-4 py-2 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg disabled:opacity-40"
                  >
                    Confirmar Resposta
                  </button>
                )}

                {showDetails && (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-xs">
                    {isSubmitted && (
                      <div className={`flex items-center gap-1.5 font-bold text-sm ${isRight ? 'text-emerald-700' : 'text-red-700'}`}>
                        {isRight ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        <span>
                          {isRight
                            ? `Correta! Gabarito: (${String.fromCharCode(65 + q.correctIndex)})`
                            : `Incorreta — Gabarito: (${String.fromCharCode(65 + q.correctIndex)})`}
                        </span>
                      </div>
                    )}
                    <p className="text-sm text-slate-800 leading-relaxed">
                      <strong>Justificativa:</strong> {q.technicalJustification}
                    </p>
                    {q.stepByStepResolution.length > 0 && (
                      <ol className="space-y-1 text-slate-700">
                        {q.stepByStepResolution.map((s, sIdx) => (
                          <li key={sIdx}>{s}</li>
                        ))}
                      </ol>
                    )}
                    {q.distractorReasons.length > 0 && (
                      <ul className="space-y-1 text-slate-700 border-t border-slate-200 pt-2">
                        {q.distractorReasons.map((d, dIdx) => (
                          <li key={dIdx}>{d}</li>
                        ))}
                      </ul>
                    )}
                    <div className="flex items-start gap-1.5 text-emerald-800 pt-1">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>
                        <strong>Auditoria:</strong> {q.auditSummary} · <strong>Pegadinha:</strong> {q.trapUsed}
                      </span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
