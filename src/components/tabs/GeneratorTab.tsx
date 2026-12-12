import React, { useState } from 'react';
import {
  DISTRACTOR_CATALOG,
  MASTER_PROMPT_FULL_TEXT,
  PROMPT_MODELS,
} from '../../data/masterPromptText';
import { NUCLEI_META } from '../../data/nucleiAndSyllabus';
import {
  GeneratedMasterQuestion,
  NucleusId,
  SkillKey,
  TabId,
} from '../../types';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  FileText,
  Layers,
  Loader2,
  RotateCcw,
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
  onOpenLibrary: (nucleus: NucleusId) => void;
  onNavigate: (tab: TabId) => void;
}

export const GeneratorTab: React.FC<Props> = ({
  generatedQuestions,
  onAddQuestions,
  onDeleteQuestion,
  onRecordAnswer,
  onOpenLibrary,
  onNavigate,
}) => {
  const [quantity, setQuantity] = useState<number>(2);
  const [nucleus, setNucleus] = useState<string>('equilibrado');
  const [topicFocus, setTopicFocus] = useState<string>('');
  const [modelType, setModelType] = useState<string>('misto');
  const [lengthProfile, setLengthProfile] = useState<string>('misto');
  const [difficultyProfile, setDifficultyProfile] = useState<string>('misto');
  const [displayMode, setDisplayMode] = useState<'simulado' | 'administrativo'>('simulado');

  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [showPromptSpec, setShowPromptSpec] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [submittedByQ, setSubmittedByQ] = useState<Record<string, boolean>>({});
  const [revealedAdminByQ, setRevealedAdminByQ] = useState<Record<string, boolean>>({});

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(MASTER_PROMPT_FULL_TEXT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setShowPromptSpec(true);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quantity,
          nucleus,
          topicFocus,
          modelType,
          lengthProfile,
          difficultyProfile,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          data.error || `Falha na geração (HTTP ${response.status}). Verifique a configuração do servidor.`
        );
      }

      if (!Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error('Nenhuma questão foi retornada pelo gerador.');
      }

      onAddQuestions(data.questions);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Erro ao conectar com o serviço de geração de questões.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleConfirmAnswer = (q: GeneratedMasterQuestion) => {
    const picked = selectedByQ[q.id];
    if (picked === undefined || submittedByQ[q.id]) return;
    const isCorrect = picked === q.correctIndex;
    setSubmittedByQ((prev) => ({ ...prev, [q.id]: true }));

    onRecordAnswer({
      questionId: q.id,
      source: 'gerador',
      mode: '2026',
      nucleus: q.nucleus,
      topicId: `gen_${q.nucleus}`,
      selectedIndex: picked,
      correct: isCorrect,
      skills: q.skills,
      errorSummaryIfWrong: !isCorrect
        ? {
            title: `Erro no Gerador 2026: ${q.subject} (${q.difficulty})`,
            summary: `Pegadinha: ${q.trapUsed}`,
            fullExplanation: `${q.technicalJustification} ${q.stepByStepResolution.join(' ')}`,
          }
        : undefined,
    });
  };

  const handleResetQuestion = (id: string) => {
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

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="bg-[#0B192C] text-white rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="text-xs font-mono text-sky-300 uppercase tracking-wider">
              Prompt Mestre · Padrão CESGRANRIO | Transpetro 2026.3 | Prova 14 (Q21–Q60)
            </div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-white">
              Gerador de Questões de Alta Exigência — Dutos e Terminais
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Elabora questões inéditas com narrativa técnica contextualizada, múltiplas condições operacionais, integração conceitual e distratores calibrados a partir de erros reais — mantendo gabarito e memória técnica separados até sua resposta.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowPromptSpec((v) => !v)}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-100 flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-sky-300" />
              <span>{showPromptSpec ? 'Ocultar Arquitetura do Prompt' : 'Ver Arquitetura do Prompt Mestre'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="px-3.5 py-2 rounded-lg bg-[#0E4D64] hover:bg-[#13627F] text-xs font-semibold text-white flex items-center gap-1.5 transition-colors"
            >
              {copiedPrompt ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <ClipboardCopy className="w-3.5 h-3.5" />}
              <span>{copiedPrompt ? 'Prompt Copiado' : 'Copiar Prompt Mestre'}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Prompt Mestre Architecture */}
        {showPromptSpec && (
          <div className="bg-slate-900/90 border border-slate-700 rounded-xl p-5 space-y-5 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/70 border border-slate-700 rounded-lg p-3.5 space-y-1.5">
                <div className="font-semibold text-sky-300">Metas Editoriais de Extensão</div>
                <p className="text-slate-300">• 20% Médios (70–110 palavras)</p>
                <p className="text-slate-300">• 50% Longos (110–170 palavras)</p>
                <p className="text-slate-300">• 30% Muito Longos (170–230 palavras)</p>
              </div>
              <div className="bg-slate-800/70 border border-slate-700 rounded-lg p-3.5 space-y-1.5">
                <div className="font-semibold text-sky-300">Controle de Dificuldade</div>
                <p className="text-slate-300">• 20% Intermediárias (aplicação direta)</p>
                <p className="text-slate-300">• 50% Difíceis (condições + múltiplas etapas)</p>
                <p className="text-slate-300">• 30% Muito Difíceis (integração + decisão)</p>
              </div>
              <div className="bg-slate-800/70 border border-slate-700 rounded-lg p-3.5 space-y-1.5">
                <div className="font-semibold text-sky-300">Auditoria Interna em 5 Pilares</div>
                <p className="text-slate-300">1. Conteúdo programático válido</p>
                <p className="text-slate-300">2. Enunciado sem ambiguidades</p>
                <p className="text-slate-300">3. Cálculo e unidades consistentes</p>
                <p className="text-slate-300">4. Alternativas plausíveis e equilibradas</p>
                <p className="text-slate-300">5. Originalidade genuína (zero cópia)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-semibold text-sky-300">5 Modelos de Construção (A–E)</div>
                <ul className="space-y-1 text-slate-300">
                  {PROMPT_MODELS.filter((m) => m.id !== 'misto').map((m) => (
                    <li key={m.id}>
                      <strong className="text-white">{m.label}:</strong> {m.desc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-semibold text-sky-300">14 Padrões de Distratores CESGRANRIO</div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-slate-300">
                  {DISTRACTOR_CATALOG.map((item, i) => (
                    <li key={i} className="truncate" title={item}>
                      {i + 1}. {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Generator Parameter Form */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display font-bold text-base text-[#0B192C]">
                Configurar Lote de Questões Inéditas
              </h2>
              <p className="text-xs text-slate-500">
                Defina disciplina, quantidade, modelo estrutural de enunciado, extensão e modo de exibição.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setDisplayMode('simulado')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  displayMode === 'simulado'
                    ? 'bg-[#0B192C] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Modo Simulado (Oculta Gabarito)
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('administrativo')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  displayMode === 'administrativo'
                    ? 'bg-[#0E4D64] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Modo Estudo (Memória Técnica Acessível)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Quantidade de Questões</span>
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800"
              >
                <option value={1}>1 questão inédita</option>
                <option value={2}>2 questões inéditas</option>
                <option value={3}>3 questões inéditas</option>
                <option value={5}>5 questões inéditas (bloco completo)</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Matriz Temática (Q21–Q60)</span>
              <select
                value={nucleus}
                onChange={(e) => setNucleus(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800"
              >
                <option value="equilibrado">Distribuição Equilibrada (Todos os núcleos)</option>
                {NUCLEI_META.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.shortName}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Assunto / Subassunto Específico (opcional)</span>
              <input
                type="text"
                value={topicFocus}
                onChange={(e) => setTopicFocus(e.target.value)}
                placeholder="Ex.: Cavitação e NPSH, 4–20 mA, Pureza..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:border-[#0E4D64]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Modelo de Construção do Enunciado</span>
              <select
                value={modelType}
                onChange={(e) => setModelType(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800"
              >
                {PROMPT_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Extensão dos Enunciados</span>
              <select
                value={lengthProfile}
                onChange={(e) => setLengthProfile(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800"
              >
                <option value="misto">Misto (20% médios · 50% longos · 30% muito longos)</option>
                <option value="medio">Médio (~70 a 110 palavras)</option>
                <option value="longo">Longo (~110 a 170 palavras)</option>
                <option value="muito_longo">Muito Longo (~170 a 230 palavras)</option>
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-slate-700">Nível de Dificuldade</span>
              <select
                value={difficultyProfile}
                onChange={(e) => setDifficultyProfile(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-800"
              >
                <option value="misto">Misto (20% intermed. · 50% difíceis · 30% muito difíceis)</option>
                <option value="intermediaria">Intermediária</option>
                <option value="dificil">Difícil</option>
                <option value="muito_dificil">Muito Difícil</option>
              </select>
            </label>
          </div>

          {apiError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-xs text-red-900">
              <AlertTriangle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-semibold">Não foi possível gerar o lote de questões</div>
                <p className="leading-relaxed">{apiError}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-500">
              As questões geradas são salvas automaticamente no seu histórico local e integradas à Revisão Inteligente e Meu Desempenho.
            </span>
            <button
              type="submit"
              disabled={isGenerating}
              className="px-5 py-2.5 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg disabled:opacity-60 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Elaborando e auditando questões...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Gerar {quantity} Questão(ões) no Padrão 2026</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Generated Questions Feed */}
      {generatedQuestions.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-[#0E4D64] mx-auto" />
          <h3 className="font-display font-bold text-base text-[#0B192C]">
            Nenhuma questão gerada nesta sessão ainda
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto">
            Escolha a quantidade, o núcleo temático e o modelo acima para criar questões inéditas com narrativa industrial, múltiplas condições operacionais e memória técnica auditada.
          </p>
        </section>
      ) : (
        <section className="space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              Banco gerado pelo Prompt Mestre:{' '}
              <strong className="font-mono text-[#0B192C] tabular-nums">
                {generatedQuestions.length} questão(ões)
              </strong>
            </span>
          </div>

          {generatedQuestions.map((q, idx) => {
            const qNum = generatedQuestions.length - idx;
            const picked = selectedByQ[q.id];
            const isSubmitted = !!submittedByQ[q.id];
            const isCorrect = picked === q.correctIndex;
            const showAnswerAndMemory =
              isSubmitted || (displayMode === 'administrativo' && !!revealedAdminByQ[q.id]);

            return (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
              >
                {/* Section 13 Header Format */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono font-bold text-[#0E4D64]">
                      QUESTÃO {qNum} — {q.discipline.toUpperCase()} · {q.modelUsed} · ~{q.approximateWordCount} palavras
                    </div>
                    <div className="text-sm text-slate-800">
                      <strong>Assunto:</strong> {q.subject} · <strong>Subassunto:</strong> {q.subsubject} ·{' '}
                      <strong>Dificuldade:</strong> {q.difficulty}
                    </div>
                    <div className="text-xs text-slate-600">
                      <strong>Habilidade principal:</strong> {q.mainSkill}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteQuestion(q.id)}
                    className="p-2 text-slate-400 hover:text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                    title="Remover questão gerada"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Enunciado */}
                <div className="space-y-2">
                  <div className="text-xs font-mono font-semibold text-slate-500 uppercase">Enunciado</div>
                  <p className="text-base text-slate-900 leading-relaxed">{q.statement}</p>
                </div>

                {/* Alternativas (A)-(E) */}
                <div className="space-y-2.5">
                  <div className="text-xs font-mono font-semibold text-slate-500 uppercase">Alternativas</div>
                  {q.alternatives.map((alt, altIdx) => {
                    const letter = String.fromCharCode(65 + altIdx);
                    const isSelected = picked === altIdx;
                    const isRightOpt = altIdx === q.correctIndex;

                    let optClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                    if (isSubmitted || showAnswerAndMemory) {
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
                        key={altIdx}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => setSelectedByQ((prev) => ({ ...prev, [q.id]: altIdx }))}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${optClass}`}
                      >
                        <span className="font-mono font-bold shrink-0">({letter})</span>
                        <span>{alt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {!isSubmitted ? (
                      <button
                        type="button"
                        disabled={picked === undefined}
                        onClick={() => handleConfirmAnswer(q)}
                        className="px-4 py-2 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        Confirmar Resposta
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleResetQuestion(q.id)}
                        className="px-3.5 py-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Refazer
                      </button>
                    )}

                    {displayMode === 'administrativo' && !isSubmitted && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedAdminByQ((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="px-3.5 py-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded-lg"
                      >
                        {revealedAdminByQ[q.id]
                          ? 'Ocultar Gabarito e Memória Técnica'
                          : 'Abrir Gabarito e Memória Técnica (Separado)'}
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLibrary(q.nucleus)}
                    className="text-xs font-semibold text-[#0E4D64] hover:underline flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Revisar núcleo na Biblioteca
                  </button>
                </div>

                {/* Section 14 Separated Gabarito & Memória Técnica */}
                {showAnswerAndMemory && (
                  <div className="pt-5 border-t border-slate-200 space-y-4">
                    {isSubmitted && (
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
                                Correta! Gabarito Oficial: ({String.fromCharCode(65 + q.correctIndex)})
                              </span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-red-700" />
                              <span>
                                Incorreta — Gabarito: ({String.fromCharCode(65 + q.correctIndex)}). Erro salvo como Nota Laranja no Caderno Visual.
                              </span>
                            </>
                          )}
                        </div>
                        {!isCorrect && (
                          <button
                            type="button"
                            onClick={() => onNavigate('notes')}
                            className="text-xs font-semibold underline text-red-800"
                          >
                            Ver Nota Laranja →
                          </button>
                        )}
                      </div>
                    )}

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                        <div className="text-xs font-mono font-bold text-[#0B192C]">
                          GABARITO & MEMÓRIA TÉCNICA SEPARADA (SEÇÃO 14) · ID: {q.id}
                        </div>
                        <div className="text-xs font-mono font-bold text-emerald-700">
                          Alternativa Correta: ({String.fromCharCode(65 + q.correctIndex)})
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-1.5">
                          <div className="font-semibold text-[#0E4D64] uppercase">Justificativa Técnica</div>
                          <p className="text-sm text-slate-800 leading-relaxed">{q.technicalJustification}</p>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 space-y-1">
                          <div className="font-semibold text-amber-900 uppercase">Pegadinha Utilizada</div>
                          <p className="text-sm text-amber-950 leading-relaxed">{q.trapUsed}</p>
                        </div>
                      </div>

                      {q.stepByStepResolution.length > 0 && (
                        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5">
                          <div className="text-xs font-semibold text-[#0E4D64] uppercase">
                            Resolução Passo a Passo
                          </div>
                          <ol className="space-y-1 text-sm text-slate-800">
                            {q.stepByStepResolution.map((step, sIdx) => (
                              <li key={sIdx} className="leading-relaxed">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {q.distractorReasons.length > 0 && (
                        <div className="bg-white border border-slate-200 rounded-lg p-4 space-y-1.5">
                          <div className="text-xs font-semibold text-red-800 uppercase">
                            Análise das 5 Alternativas e Motivo dos Distratores
                          </div>
                          <ul className="space-y-1 text-sm text-slate-800">
                            {q.distractorReasons.map((reason, rIdx) => (
                              <li key={rIdx} className="leading-relaxed">
                                {reason}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-white border border-slate-200 rounded-lg p-3.5">
                        <div className="space-y-1">
                          <div>
                            <strong>Conceito Central:</strong> {q.centralConcept}
                          </div>
                          <div>
                            <strong>Conceitos Correlatos:</strong> {q.relatedConcepts.join(', ')}
                          </div>
                          <div>
                            <strong>Referência Programática:</strong> {q.syllabusReference}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div>
                            <strong>Tipo de Raciocínio Exigido:</strong> {q.reasoningType}
                          </div>
                          <div className="flex items-start gap-1.5 text-emerald-800 pt-1">
                            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                              <strong>Auditoria Interna (Seção 15):</strong> {q.auditSummary}
                            </span>
                          </div>
                        </div>
                      </div>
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
