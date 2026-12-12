import React, { useState, useMemo } from 'react';
import { SIMULATOR_QUESTIONS } from '../../data/simulatorQuestions';
import { NUCLEI_META } from '../../data/nucleiAndSyllabus';
import {
  CompletedSimuladoRecord,
  GeneratedMasterQuestion,
  NucleusId,
  SkillKey,
} from '../../types';
import {
  CheckCircle2,
  ClipboardCheck,
  Flag,
  Play,
  RotateCcw,
  Star,
  XCircle,
} from 'lucide-react';

interface UnifiedSimItem {
  id: string;
  title: string;
  discipline: string;
  subject: string;
  difficulty: string;
  nucleus: NucleusId;
  topicId: string;
  skills: SkillKey[];
  reasoningType: string;
  statement: string;
  alternatives: string[];
  correctIndex: number;
  explanation: string;
  stepByStep: string[];
  alternativeAnalysis: string[];
  trapUsed: string;
  conceptToReview: string;
}

interface Props {
  generatedQuestions: GeneratedMasterQuestion[];
  completedSimulados: CompletedSimuladoRecord[];
  onRecordAnswer: (payload: {
    questionId: string;
    source: 'simulador' | 'gerador';
    mode: '2026';
    nucleus: NucleusId;
    topicId: string;
    selectedIndex: number;
    correct: boolean;
    skills: SkillKey[];
    errorSummaryIfWrong?: { title: string; summary: string; fullExplanation: string };
  }) => void;
  onSaveSimulado: (record: CompletedSimuladoRecord) => void;
  onJumpToGenerator: () => void;
}

export const ExamSimuladoRunner: React.FC<Props> = ({
  generatedQuestions,
  completedSimulados,
  onRecordAnswer,
  onSaveSimulado,
  onJumpToGenerator,
}) => {
  const [sourceChoice, setSourceChoice] = useState<'generated' | 'builtin2026' | 'combined'>(
    generatedQuestions.length > 0 ? 'generated' : 'builtin2026'
  );
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionItems, setSessionItems] = useState<UnifiedSimItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [flaggedReview, setFlaggedReview] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const availablePools = useMemo(() => {
    const genPool: UnifiedSimItem[] = generatedQuestions.map((g) => ({
      id: g.id,
      title: `${g.discipline} — ${g.subject}`,
      discipline: g.discipline,
      subject: g.subject,
      difficulty: g.difficulty,
      nucleus: g.nucleus,
      topicId: `gen_${g.nucleus}`,
      skills: g.skills,
      reasoningType: g.reasoningType,
      statement: g.statement,
      alternatives: g.alternatives,
      correctIndex: g.correctIndex,
      explanation: g.technicalJustification,
      stepByStep: g.stepByStepResolution,
      alternativeAnalysis: g.distractorReasons,
      trapUsed: g.trapUsed,
      conceptToReview: g.centralConcept,
    }));

    const builtinPool: UnifiedSimItem[] = SIMULATOR_QUESTIONS.filter(
      (s) => s.mode === '2026' || s.mode === 'evolutivo'
    ).map((s) => {
      const nucName = NUCLEI_META.find((n) => n.id === s.nucleus)?.shortName || s.nucleus;
      return {
        id: s.id,
        title: `${nucName} — ${s.skillEvaluated}`,
        discipline: nucName,
        subject: s.skillEvaluated,
        difficulty: s.difficulty,
        nucleus: s.nucleus,
        topicId: s.topicId,
        skills: s.skills,
        reasoningType: s.skillEvaluated,
        statement: s.stem,
        alternatives: s.alternatives,
        correctIndex: s.correctIndex,
        explanation: s.commentedSolution.join(' '),
        stepByStep: s.commentedSolution,
        alternativeAnalysis: s.alternativeAnalysis,
        trapUsed: s.trapUsed,
        conceptToReview: s.knowledgeToReview,
      };
    });

    return { genPool, builtinPool };
  }, [generatedQuestions]);

  const startSession = () => {
    const items =
      sourceChoice === 'generated'
        ? availablePools.genPool
        : sourceChoice === 'builtin2026'
        ? availablePools.builtinPool
        : [...availablePools.genPool, ...availablePools.builtinPool];

    if (items.length === 0) return;
    setSessionItems(items);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setFinished(false);
    setSessionActive(true);
  };

  const handleFinishAndCorrect = () => {
    if (finished) return;
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    sessionItems.forEach((item) => {
      const picked = selectedAnswers[item.id];
      if (picked === undefined) {
        unansweredCount++;
        return; // Questões não respondidas NUNCA contam como erro
      }
      const isCorrect = picked === item.correctIndex;
      if (isCorrect) correctCount++;
      else wrongCount++;

      onRecordAnswer({
        questionId: item.id,
        source: item.id.startsWith('gen_') ? 'gerador' : 'simulador',
        mode: '2026',
        nucleus: item.nucleus,
        topicId: item.topicId,
        selectedIndex: picked,
        correct: isCorrect,
        skills: item.skills,
        errorSummaryIfWrong: !isCorrect
          ? {
              title: `Erro em Simulado (${item.discipline}): ${item.subject}`,
              summary: `Pegadinha: ${item.trapUsed}`,
              fullExplanation: `${item.explanation} Revisar: ${item.conceptToReview}`,
            }
          : undefined,
      });
    });

    onSaveSimulado({
      id: `sim_${Date.now()}`,
      title:
        sourceChoice === 'generated'
          ? 'Simulado Gerador Padrão 2026'
          : sourceChoice === 'builtin2026'
          ? 'Simulado Derivado Prova 14 (2026.3)'
          : 'Simulado Misto Completo',
      createdAt: Date.now(),
      questionIds: sessionItems.map((i) => i.id),
      selectedAnswers,
      correctCount,
      wrongCount,
      unansweredCount,
    });

    setFinished(true);
  };

  const summary = useMemo(() => {
    if (!finished) return null;
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const byDiscipline: Record<string, { totalAnswered: number; correct: number }> = {};
    const byDifficulty: Record<string, { totalAnswered: number; correct: number }> = {};

    sessionItems.forEach((item) => {
      const picked = selectedAnswers[item.id];
      if (picked === undefined) {
        unanswered++;
        return;
      }
      const ok = picked === item.correctIndex;
      if (ok) correct++;
      else wrong++;

      if (!byDiscipline[item.discipline]) {
        byDiscipline[item.discipline] = { totalAnswered: 0, correct: 0 };
      }
      byDiscipline[item.discipline].totalAnswered++;
      if (ok) byDiscipline[item.discipline].correct++;

      if (!byDifficulty[item.difficulty]) {
        byDifficulty[item.difficulty] = { totalAnswered: 0, correct: 0 };
      }
      byDifficulty[item.difficulty].totalAnswered++;
      if (ok) byDifficulty[item.difficulty].correct++;
    });

    const answered = correct + wrong;
    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { correct, wrong, unanswered, answered, pct, byDiscipline, byDifficulty };
  }, [finished, sessionItems, selectedAnswers]);

  if (!sessionActive) {
    return (
      <div className="space-y-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="font-display font-bold text-lg text-[#0B192C]">
              Central de Simulados — Padrão CESGRANRIO 2026
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Responda sem visualizar o gabarito até clicar em &ldquo;FINALIZAR E CORRIGIR&rdquo;. Questões deixadas em branco não são contabilizadas como erro.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setSourceChoice('generated')}
              className={`text-left p-4 rounded-xl border transition-colors ${
                sourceChoice === 'generated'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="font-semibold text-sm">Questões Geradas (Prompt Mestre)</div>
              <div className="font-mono text-xs mt-1 text-sky-400">
                {availablePools.genPool.length} questão(ões) disponível(is)
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSourceChoice('builtin2026')}
              className={`text-left p-4 rounded-xl border transition-colors ${
                sourceChoice === 'builtin2026'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="font-semibold text-sm">Simulado Derivado da Prova 14</div>
              <div className="font-mono text-xs mt-1 text-sky-400">
                {availablePools.builtinPool.length} questão(ões) no padrão 2026
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSourceChoice('combined')}
              className={`text-left p-4 rounded-xl border transition-colors ${
                sourceChoice === 'combined'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="font-semibold text-sm">Simulado Misto Completo</div>
              <div className="font-mono text-xs mt-1 text-sky-400">
                {availablePools.genPool.length + availablePools.builtinPool.length} questão(ões) no total
              </div>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {sourceChoice === 'generated' && availablePools.genPool.length === 0 ? (
              <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-4 py-2.5 rounded-lg flex items-center gap-3">
                <span>Você ainda não gerou questões no Gerador de Alta Exigência.</span>
                <button
                  type="button"
                  onClick={onJumpToGenerator}
                  className="font-bold underline text-[#0E4D64]"
                >
                  Ir para o Gerador →
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={startSession}
                className="px-5 py-2.5 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg flex items-center gap-2 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>Iniciar Simulado Agora</span>
              </button>
            )}
          </div>
        </section>

        {completedSimulados.length > 0 && (
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="font-display font-semibold text-base text-[#0B192C]">
              Histórico de Simulados Finalizados ({completedSimulados.length})
            </h3>
            <div className="divide-y divide-slate-100">
              {completedSimulados.slice(0, 6).map((sim) => {
                const answered = sim.correctCount + sim.wrongCount;
                const pct = answered > 0 ? Math.round((sim.correctCount / answered) * 100) : 0;
                return (
                  <div key={sim.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">{sim.title}</div>
                      <div className="text-slate-500">
                        {new Date(sim.createdAt).toLocaleString('pt-BR')} · {sim.questionIds.length} questões
                      </div>
                    </div>
                    <div className="font-mono text-slate-700 tabular-nums">
                      {sim.correctCount} acertos · {sim.wrongCount} erros · {sim.unansweredCount} em branco ·{' '}
                      <strong className="text-[#0E4D64]">{answered > 0 ? `${pct}%` : '—'}</strong>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  const currentItem = sessionItems[currentIdx];

  return (
    <div className="space-y-6">
      {/* Navigation Strip + Finish CTA */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono text-slate-600 tabular-nums">
            Respondidas: {Object.keys(selectedAnswers).length} / {sessionItems.length} · Não respondidas:{' '}
            {sessionItems.length - Object.keys(selectedAnswers).length}
          </div>

          <div className="flex items-center gap-2">
            {!finished ? (
              <button
                type="button"
                onClick={handleFinishAndCorrect}
                className="px-4 py-2 bg-[#0B192C] hover:bg-slate-800 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 transition-colors"
              >
                <ClipboardCheck className="w-4 h-4 text-sky-300" />
                <span>FINALIZAR E CORRIGIR</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSessionActive(false)}
                className="px-4 py-2 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Voltar à Seleção de Simulados
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {sessionItems.map((item, idx) => {
            const answered = selectedAnswers[item.id] !== undefined;
            const isCurrent = idx === currentIdx;
            const isCorrect = finished && answered && selectedAnswers[item.id] === item.correctIndex;
            const isWrong = finished && answered && selectedAnswers[item.id] !== item.correctIndex;

            let cls = 'bg-slate-50 text-slate-600 border-slate-200';
            if (isCurrent) {
              cls = 'bg-[#0E4D64] text-white border-[#0E4D64]';
            } else if (finished) {
              if (isCorrect) cls = 'bg-emerald-50 text-emerald-800 border-emerald-300';
              else if (isWrong) cls = 'bg-red-50 text-red-800 border-red-300';
            } else if (answered) {
              cls = 'bg-sky-50 text-[#0E4D64] border-sky-300 font-semibold';
            }

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`px-2.5 py-1.5 text-xs font-mono rounded-md border tabular-nums ${cls}`}
              >
                {idx + 1}
                {flaggedReview[item.id] ? '*' : ''}
              </button>
            );
          })}
        </div>
      </section>

      {/* Post-Finish Summary Dashboard */}
      {finished && summary && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <h3 className="font-display font-bold text-lg text-[#0B192C]">
              Resultado Geral do Simulado
            </h3>
            <span className="font-mono text-sm font-bold text-[#0E4D64] tabular-nums">
              Aproveitamento (sobre respondidas): {summary.answered > 0 ? `${summary.pct}%` : '—'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5">
              <div className="text-xs text-emerald-800">Acertos</div>
              <div className="font-mono text-2xl font-bold text-emerald-900 tabular-nums">{summary.correct}</div>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3.5">
              <div className="text-xs text-red-800">Erros</div>
              <div className="font-mono text-2xl font-bold text-red-900 tabular-nums">{summary.wrong}</div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
              <div className="text-xs text-slate-600">Não respondidas</div>
              <div className="font-mono text-2xl font-bold text-slate-800 tabular-nums">{summary.unanswered}</div>
            </div>
            <div className="bg-[#0B192C] text-white rounded-lg p-3.5">
              <div className="text-xs text-slate-300">Aproveitamento</div>
              <div className="font-mono text-2xl font-bold text-sky-300 tabular-nums">
                {summary.answered > 0 ? `${summary.pct}%` : '—'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
              <div className="font-semibold text-[#0B192C]">Desempenho por Disciplina</div>
              {Object.entries(summary.byDiscipline).map(([disc, st]) => (
                <div key={disc} className="flex justify-between font-mono">
                  <span className="font-sans text-slate-700">{disc}</span>
                  <span>
                    {st.correct}/{st.totalAnswered} ({Math.round((st.correct / st.totalAnswered) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
              <div className="font-semibold text-[#0B192C]">Desempenho por Dificuldade</div>
              {Object.entries(summary.byDifficulty).map(([diff, st]) => (
                <div key={diff} className="flex justify-between font-mono">
                  <span className="font-sans text-slate-700">{diff}</span>
                  <span>
                    {st.correct}/{st.totalAnswered} ({Math.round((st.correct / st.totalAnswered) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Active Question View */}
      {currentItem && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="text-xs font-mono text-[#0E4D64] font-semibold">
              QUESTÃO {currentIdx + 1} DE {sessionItems.length} · {currentItem.discipline} · {currentItem.difficulty}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setFavorites((prev) => ({ ...prev, [currentItem.id]: !prev[currentItem.id] }))
                }
                className={`px-2.5 py-1.5 rounded-md border text-xs flex items-center gap-1 ${
                  favorites[currentItem.id]
                    ? 'bg-amber-500 text-white border-amber-500'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>Favorita</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setFlaggedReview((prev) => ({
                    ...prev,
                    [currentItem.id]: !prev[currentItem.id],
                  }))
                }
                className={`px-2.5 py-1.5 rounded-md border text-xs flex items-center gap-1 ${
                  flaggedReview[currentItem.id]
                    ? 'bg-[#0E4D64] text-white border-[#0E4D64]'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Revisar</span>
              </button>
            </div>
          </div>

          <p className="text-base text-slate-900 leading-relaxed font-medium">
            {currentItem.statement}
          </p>

          <div className="space-y-2.5">
            {currentItem.alternatives.map((alt, altIdx) => {
              const letter = String.fromCharCode(65 + altIdx);
              const picked = selectedAnswers[currentItem.id];
              const isSelected = picked === altIdx;
              const isRight = altIdx === currentItem.correctIndex;

              let cls = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
              if (finished) {
                if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                else if (isSelected && !isRight) cls = 'border-red-400 bg-red-50 text-red-900';
              } else if (isSelected) {
                cls = 'border-[#0E4D64] bg-[#F0F7FA] text-[#0B192C] font-medium';
              }

              return (
                <button
                  key={altIdx}
                  type="button"
                  disabled={finished}
                  onClick={() =>
                    setSelectedAnswers((prev) => ({ ...prev, [currentItem.id]: altIdx }))
                  }
                  className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${cls}`}
                >
                  <span className="font-mono font-bold shrink-0">({letter})</span>
                  <span>{alt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={currentIdx <= 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              ← Anterior
            </button>
            <button
              type="button"
              disabled={currentIdx >= sessionItems.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(sessionItems.length - 1, i + 1))}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              Próxima →
            </button>
          </div>

          {/* 5.1. Correção Comentada Completa (8 campos) após Finalizar */}
          {finished && (
            <div className="pt-5 border-t border-slate-200 space-y-4">
              {(() => {
                const picked = selectedAnswers[currentItem.id];
                const isUnanswered = picked === undefined;
                const isRight = picked === currentItem.correctIndex;
                return (
                  <div
                    className={`p-4 rounded-xl border text-sm font-semibold flex items-center gap-2 ${
                      isUnanswered
                        ? 'bg-slate-50 border-slate-200 text-slate-700'
                        : isRight
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-red-50 border-red-200 text-red-900'
                    }`}
                  >
                    {isUnanswered ? (
                      <span>
                        Questão deixada em branco (não contabilizada como erro). Gabarito: (
                        {String.fromCharCode(65 + currentItem.correctIndex)})
                      </span>
                    ) : isRight ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                        <span>
                          Acertou! Escolhida: ({String.fromCharCode(65 + picked)}) · Correta: (
                          {String.fromCharCode(65 + currentItem.correctIndex)})
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-red-700" />
                        <span>
                          Errou — Escolhida: ({String.fromCharCode(65 + picked)}) · Correta: (
                          {String.fromCharCode(65 + currentItem.correctIndex)})
                        </span>
                      </>
                    )}
                  </div>
                );
              })()}

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 text-sm">
                <div>
                  <div className="text-xs font-mono font-semibold text-[#0E4D64] uppercase">
                    4. Explicação Detalhada
                  </div>
                  <p className="text-slate-800 leading-relaxed mt-1">{currentItem.explanation}</p>
                </div>

                {currentItem.stepByStep.length > 0 && (
                  <div>
                    <div className="text-xs font-mono font-semibold text-[#0E4D64] uppercase">
                      5. Resolução Passo a Passo
                    </div>
                    <ol className="space-y-1 text-slate-800 mt-1">
                      {currentItem.stepByStep.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div>
                  <div className="text-xs font-mono font-semibold text-red-800 uppercase">
                    6. Análise das Cinco Alternativas
                  </div>
                  <ul className="space-y-1 text-slate-800 mt-1">
                    {currentItem.alternativeAnalysis.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200">
                  <div>
                    <strong>7. Pegadinha identificada:</strong> {currentItem.trapUsed}
                  </div>
                  <div>
                    <strong>8. Conceito a revisar:</strong> {currentItem.conceptToReview}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
