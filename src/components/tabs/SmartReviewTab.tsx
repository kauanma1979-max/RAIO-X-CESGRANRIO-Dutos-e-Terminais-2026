import React, { useState, useMemo } from 'react';
import { NUCLEI_META, SYLLABUS_TOPICS } from '../../data/nucleiAndSyllabus';
import {
  AnswerRecord,
  NucleusId,
  ReviewInterval,
  TopicReviewState,
  TopicStatus,
} from '../../types';
import { BookOpen, Clock, RefreshCw } from 'lucide-react';

interface Props {
  topicStates: Record<string, TopicReviewState>;
  answers: AnswerRecord[];
  onUpdateTopicReview: (topicId: string, patch: Partial<TopicReviewState>) => void;
  onOpenLibrary: (nucleus: NucleusId) => void;
}

const STATUS_META: Record<TopicStatus, { label: string; colorClass: string; bgClass: string }> = {
  nao_iniciado: {
    label: 'Não iniciado',
    colorClass: 'text-slate-700',
    bgClass: 'bg-slate-50 border-slate-200',
  },
  em_aprendizagem: {
    label: 'Em aprendizagem',
    colorClass: 'text-sky-800',
    bgClass: 'bg-sky-50 border-sky-200',
  },
  precisa_revisar: {
    label: 'Precisa revisar',
    colorClass: 'text-red-800',
    bgClass: 'bg-red-50 border-red-200',
  },
  em_consolidacao: {
    label: 'Em consolidação',
    colorClass: 'text-amber-800',
    bgClass: 'bg-amber-50 border-amber-200',
  },
  dominado: {
    label: 'Dominado',
    colorClass: 'text-emerald-800',
    bgClass: 'bg-emerald-50 border-emerald-200',
  },
};

const INTERVALS: ReviewInterval[] = ['24h', '7d', '15d', '30d'];

export const SmartReviewTab: React.FC<Props> = ({
  topicStates,
  answers,
  onUpdateTopicReview,
  onOpenLibrary,
}) => {
  const [statusFilter, setStatusFilter] = useState<TopicStatus | 'all'>('all');
  const [intervalFilter, setIntervalFilter] = useState<ReviewInterval | 'all'>('all');
  const [nucleusFilter, setNucleusFilter] = useState<NucleusId | 'all'>('all');

  const now = Date.now();

  const statusCounts = useMemo(() => {
    const counts: Record<TopicStatus, number> = {
      nao_iniciado: 0,
      em_aprendizagem: 0,
      precisa_revisar: 0,
      em_consolidacao: 0,
      dominado: 0,
    };
    for (const t of SYLLABUS_TOPICS) {
      const st = topicStates[t.id]?.status || 'nao_iniciado';
      counts[st]++;
    }
    return counts;
  }, [topicStates]);

  const enrichedTopics = useMemo(() => {
    return SYLLABUS_TOPICS.map((t) => {
      const state = topicStates[t.id] || {
        status: 'nao_iniciado' as TopicStatus,
        interval: '24h' as ReviewInterval,
        nextReviewAt: 0,
      };
      const topicAnswers = answers.filter((a) => a.topicId === t.id);
      const correctCount = topicAnswers.filter((a) => a.correct).length;
      const wrongCount = topicAnswers.filter((a) => !a.correct).length;
      const isDue =
        state.status !== 'nao_iniciado' && state.nextReviewAt > 0 && state.nextReviewAt <= now;

      return {
        topic: t,
        state,
        attempts: topicAnswers.length,
        correctCount,
        wrongCount,
        isDue,
      };
    });
  }, [topicStates, answers, now]);

  const filtered = useMemo(() => {
    return enrichedTopics.filter((item) => {
      if (statusFilter !== 'all' && item.state.status !== statusFilter) return false;
      if (intervalFilter !== 'all' && item.state.interval !== intervalFilter) return false;
      if (nucleusFilter !== 'all' && item.topic.nucleus !== nucleusFilter) return false;
      return true;
    });
  }, [enrichedTopics, statusFilter, intervalFilter, nucleusFilter]);

  const urgentItems = enrichedTopics.filter(
    (item) => item.state.status === 'precisa_revisar' || item.isDue
  );

  return (
    <div className="space-y-6">
      {/* Header & Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              Revisão Inteligente & Repetição Espaçada
            </h1>
            <p className="text-xs text-slate-600 mt-1 max-w-3xl">
              Agenda de consolidação nos ciclos de 24h, 7d, 15d e 30d. Tópicos sem questões respondidas permanecem em &ldquo;Não iniciado&rdquo; e nunca são contabilizados como erro.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#0E4D64] font-semibold tabular-nums">
            <Clock className="w-4 h-4" />
            <span>Revisões prioritárias agora: {urgentItems.length}</span>
          </div>
        </div>

        {/* 5 Status Buckets */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {(Object.keys(STATUS_META) as TopicStatus[]).map((stKey) => {
            const meta = STATUS_META[stKey];
            const active = statusFilter === stKey;
            return (
              <button
                key={stKey}
                onClick={() => setStatusFilter((cur) => (cur === stKey ? 'all' : stKey))}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  active
                    ? 'ring-2 ring-[#0B192C] border-[#0B192C] bg-white'
                    : `${meta.bgClass} hover:brightness-95`
                }`}
              >
                <div className={`text-xs font-semibold ${meta.colorClass}`}>{meta.label}</div>
                <div className="font-mono text-2xl font-bold text-[#0B192C] mt-1 tabular-nums">
                  {statusCounts[stKey]}
                </div>
                <div className="text-[11px] text-slate-500">tópicos do edital</div>
              </button>
            );
          })}
        </div>

        {/* Interval & Nucleus Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Ciclo de repetição:</span>
            <button
              onClick={() => setIntervalFilter('all')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md border ${
                intervalFilter === 'all'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              Todos
            </button>
            {INTERVALS.map((iv) => (
              <button
                key={iv}
                onClick={() => setIntervalFilter((cur) => (cur === iv ? 'all' : iv))}
                className={`px-2.5 py-1.5 text-xs font-mono font-medium rounded-md border ${
                  intervalFilter === iv
                    ? 'bg-[#0E4D64] text-white border-[#0E4D64]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {iv}
              </button>
            ))}
          </div>

          <select
            value={nucleusFilter}
            onChange={(e) => setNucleusFilter(e.target.value as NucleusId | 'all')}
            className="px-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-white text-slate-700"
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

      {/* Urgent Review Strip */}
      {urgentItems.length > 0 && (
        <section className="bg-red-50/70 border border-red-200 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-red-900">
            <RefreshCw className="w-4 h-4 text-red-700" />
            <span>Fila Prioritária de Revisão (Erros Recentes ou Prazo Vencido)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {urgentItems.map(({ topic, state, wrongCount }) => (
              <div
                key={topic.id}
                className="bg-white border border-red-200 rounded-lg p-3.5 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="text-[11px] font-mono text-red-700 font-semibold">
                    {topic.code} · Ciclo {state.interval} · Erros registrados: {wrongCount}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5">{topic.name}</div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <button
                    onClick={() => onOpenLibrary(topic.nucleus)}
                    className="text-xs font-semibold text-[#0E4D64] hover:underline"
                  >
                    Revisar módulo →
                  </button>
                  <button
                    onClick={() =>
                      onUpdateTopicReview(topic.id, {
                        status: 'em_consolidacao',
                        interval: '7d',
                      })
                    }
                    className="text-xs font-medium text-emerald-700 hover:underline"
                  >
                    Marcar revisado (7d)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Full Topics Review Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-display font-semibold text-base text-[#0B192C]">
            Controle de Consolidação dos {SYLLABUS_TOPICS.length} Tópicos
          </h2>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            Exibindo {filtered.length} tópicos
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {filtered.map(({ topic, state, attempts, correctCount, wrongCount }) => {
            const nucleusName = NUCLEI_META.find((n) => n.id === topic.nucleus)?.shortName || topic.nucleus;
            const accuracy = attempts > 0 ? Math.round((correctCount / attempts) * 100) : null;

            return (
              <div
                key={topic.id}
                className="px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center hover:bg-slate-50/60 transition-colors"
              >
                <div className="lg:col-span-5 space-y-1">
                  <div className="text-[11px] font-mono text-slate-500">
                    {topic.code} · {nucleusName} · Prioridade {topic.priority}
                  </div>
                  <div className="font-semibold text-sm text-slate-900">{topic.name}</div>
                </div>

                <div className="lg:col-span-2 text-xs font-mono tabular-nums">
                  {attempts === 0 ? (
                    <span className="text-slate-400">Sem tentativas (0 erros)</span>
                  ) : (
                    <span className="text-slate-700">
                      {correctCount}/{attempts} acertos ({accuracy}%) · {wrongCount} erro(s)
                    </span>
                  )}
                </div>

                <div className="lg:col-span-2">
                  <select
                    value={state.status}
                    onChange={(e) =>
                      onUpdateTopicReview(topic.id, { status: e.target.value as TopicStatus })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-white text-slate-800"
                  >
                    {(Object.keys(STATUS_META) as TopicStatus[]).map((k) => (
                      <option key={k} value={k}>
                        {STATUS_META[k].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <select
                    value={state.interval}
                    onChange={(e) =>
                      onUpdateTopicReview(topic.id, {
                        interval: e.target.value as ReviewInterval,
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs font-mono border border-slate-200 rounded-lg bg-white text-slate-800"
                  >
                    {INTERVALS.map((iv) => (
                      <option key={iv} value={iv}>
                        Ciclo: {iv}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-1 flex justify-end">
                  <button
                    onClick={() => onOpenLibrary(topic.nucleus)}
                    className="p-2 text-[#0E4D64] hover:bg-slate-100 rounded-lg transition-colors"
                    title="Abrir na Biblioteca de Conhecimentos"
                  >
                    <BookOpen className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
