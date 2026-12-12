import React, { useMemo, useState } from 'react';
import { NUCLEI_META, SYLLABUS_TOPICS } from '../../data/nucleiAndSyllabus';
import {
  AnswerRecord,
  NucleusId,
  SkillKey,
  TabId,
  TopicReviewState,
} from '../../types';
import {
  Activity,
  Award,
  BarChart3,
  CheckCircle2,
  Compass,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';

interface Props {
  answers: AnswerRecord[];
  topicStates: Record<string, TopicReviewState>;
  onResetProgress: () => void;
  onNavigate: (tab: TabId) => void;
  onOpenLibrary: (nucleus: NucleusId) => void;
}

const SKILL_LABELS: Record<SkillKey, { name: string; desc: string }> = {
  conhecimentoTeorico: {
    name: '1. Conhecimento Teórico',
    desc: 'Domínio dos princípios físicos, químicos, elétricos e normativos.',
  },
  interpretacaoEnunciados: {
    name: '2. Interpretação de Enunciados',
    desc: 'Separação entre contextualização industrial e comando real da questão.',
  },
  identificacaoDados: {
    name: '3. Identificação de Dados Relevantes',
    desc: 'Extração precisa de variáveis, condições operacionais e restrições.',
  },
  aplicacaoFormulas: {
    name: '4. Aplicação de Fórmulas e Unidades',
    desc: 'Conversão correta de unidades (cm²→m², °C→K, MPa, mca) e modelagem.',
  },
  raciocinioMultiEtapas: {
    name: '5. Raciocínio em Múltiplas Etapas',
    desc: 'Encadeamento de 2 ou mais leis/cálculos (ex.: estequiometria + Clapeyron).',
  },
  diagnosticoOperacional: {
    name: '6. Diagnóstico de Situação Operacional',
    desc: 'Decisão técnica em bombas, malhas de controle, tubulações e SMS.',
  },
  analiseAlternativas: {
    name: '7. Análise de Alternativas (Distratores)',
    desc: 'Detecção de inversões de sinal, erros de grandeza e armadilhas clássicas.',
  },
};

export const PerformanceTab: React.FC<Props> = ({
  answers,
  topicStates,
  onResetProgress,
  onNavigate,
  onOpenLibrary,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const totals = useMemo(() => {
    const total = answers.length;
    const correct = answers.filter((a) => a.correct).length;
    const wrong = total - correct;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, correct, wrong, accuracy };
  }, [answers]);

  const byMode = useMemo(() => {
    const mode2023 = answers.filter((a) => a.mode === '2023');
    const mode2026 = answers.filter((a) => a.mode === '2026');
    const modeEvo = answers.filter((a) => a.mode === 'evolutivo');
    const lab = answers.filter((a) => a.source === 'laboratorio');
    const lib = answers.filter((a) => a.source === 'modulo');
    const gen = answers.filter((a) => a.source === 'gerador');
    const calc = (list: AnswerRecord[]) => ({
      total: list.length,
      correct: list.filter((a) => a.correct).length,
      pct: list.length > 0 ? Math.round((list.filter((a) => a.correct).length / list.length) * 100) : null,
    });
    return {
      mode2023: calc(mode2023),
      mode2026: calc(mode2026),
      modeEvo: calc(modeEvo),
      lab: calc(lab),
      lib: calc(lib),
      gen: calc(gen),
    };
  }, [answers]);

  const byNucleus = useMemo(() => {
    return NUCLEI_META.map((n) => {
      const list = answers.filter((a) => a.nucleus === n.id);
      const correct = list.filter((a) => a.correct).length;
      const pct = list.length > 0 ? Math.round((correct / list.length) * 100) : null;
      return {
        nucleus: n,
        total: list.length,
        correct,
        wrong: list.length - correct,
        pct,
      };
    });
  }, [answers]);

  const skillStats = useMemo(() => {
    return (Object.keys(SKILL_LABELS) as SkillKey[]).map((sk) => {
      const list = answers.filter((a) => a.skills.includes(sk));
      const correct = list.filter((a) => a.correct).length;
      const pct = list.length > 0 ? Math.round((correct / list.length) * 100) : null;
      return {
        key: sk,
        meta: SKILL_LABELS[sk],
        total: list.length,
        correct,
        pct,
      };
    });
  }, [answers]);

  const masteredTopics = useMemo(
    () => SYLLABUS_TOPICS.filter((t) => topicStates[t.id]?.status === 'dominado'),
    [topicStates]
  );

  const weakTopics = useMemo(() => {
    return SYLLABUS_TOPICS.map((t) => {
      const list = answers.filter((a) => a.topicId === t.id);
      const wrong = list.filter((a) => !a.correct).length;
      return { topic: t, total: list.length, wrong, status: topicStates[t.id]?.status };
    })
      .filter((x) => x.wrong > 0 || x.status === 'precisa_revisar')
      .sort((a, b) => b.wrong - a.wrong);
  }, [answers, topicStates]);

  // Chronological cumulative accuracy points
  const timelinePoints = useMemo(() => {
    if (answers.length === 0) return [];
    let accCorrect = 0;
    return answers.map((a, idx) => {
      if (a.correct) accCorrect++;
      const pct = Math.round((accCorrect / (idx + 1)) * 100);
      return { index: idx + 1, pct, correct: a.correct };
    });
  }, [answers]);

  return (
    <div className="space-y-6">
      {/* Header + Reset Action */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
            Meu Desempenho & Diagnóstico Padrão 2026
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Métricas reais baseadas exclusivamente nas questões resolvidas por você na Biblioteca, Laboratório e Simulador. Questões não respondidas não contam como erro.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-red-700 border border-slate-200 rounded-lg hover:border-red-200 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Resetar Progresso
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
              <span className="text-xs text-red-900 font-medium">Confirmar limpeza total?</span>
              <button
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 bg-red-600 text-white text-xs font-semibold rounded"
              >
                Sim, apagar
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 text-xs text-slate-600 hover:text-slate-900"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Top KPI Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Questões Respondidas</div>
          <div className="font-mono text-3xl font-bold text-[#0B192C] mt-1 tabular-nums">
            {totals.total}
          </div>
          <div className="text-xs text-slate-500 mt-1">Total acumulado</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Acertos</div>
          <div className="font-mono text-3xl font-bold text-emerald-700 mt-1 tabular-nums">
            {totals.correct}
          </div>
          <div className="text-xs text-emerald-700 mt-1">Resoluções corretas</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Erros Registrados</div>
          <div className="font-mono text-3xl font-bold text-red-700 mt-1 tabular-nums">
            {totals.wrong}
          </div>
          <div className="text-xs text-slate-500 mt-1">Convertidos em Notas Laranja</div>
        </div>
        <div className="bg-[#0B192C] text-white rounded-xl p-5">
          <div className="text-xs text-slate-300">Aproveitamento Geral</div>
          <div className="font-mono text-3xl font-bold text-sky-300 mt-1 tabular-nums">
            {totals.total > 0 ? `${totals.accuracy}%` : '—'}
          </div>
          <div className="text-xs text-slate-300 mt-1">
            Tópicos dominados: {masteredTopics.length}/{SYLLABUS_TOPICS.length}
          </div>
        </div>
      </section>

      {totals.total === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-4">
          <Activity className="w-8 h-8 text-[#0E4D64] mx-auto" />
          <div className="space-y-1">
            <h2 className="font-display font-bold text-lg text-[#0B192C]">
              Ainda não há questões respondidas
            </h2>
            <p className="text-sm text-slate-600 max-w-lg mx-auto">
              Resolva questões no Simulador CESGRANRIO, no Laboratório da Prova 2026.3 ou nos treinos progressivos da Biblioteca para alimentar seu mapa de acertos e diagnóstico de habilidades.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('simulator')}
              className="px-4 py-2 bg-[#0E4D64] text-white text-xs font-semibold rounded-lg hover:bg-[#0B3B4E]"
            >
              Ir para o Simulador
            </button>
            <button
              onClick={() => onNavigate('lab')}
              className="px-4 py-2 bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg hover:bg-slate-200"
            >
              Abrir Laboratório 2026.3
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Source & Mode Breakdown + Evolution Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#0E4D64]" />
                <h2 className="font-display font-semibold text-base text-[#0B192C]">
                  Acertos por Ambiente & Perfil
                </h2>
              </div>

              <div className="space-y-3 text-xs">
                {[
                  { label: 'Simulador — Modo 2023 (Direto)', stat: byMode.mode2023 },
                  { label: 'Simulador — Modo 2026 (Operacional)', stat: byMode.mode2026 },
                  { label: 'Simulador — Modo Evolutivo', stat: byMode.modeEvo },
                  { label: 'Gerador 2026 (Prompt Mestre)', stat: byMode.gen },
                  { label: 'Laboratório Oficial 2026.3 (Q21–Q60)', stat: byMode.lab },
                  { label: 'Biblioteca (Treino em 3 Níveis)', stat: byMode.lib },
                ].map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex justify-between font-medium text-slate-700">
                      <span>{row.label}</span>
                      <span className="font-mono tabular-nums">
                        {row.stat.total > 0
                          ? `${row.stat.correct}/${row.stat.total} (${row.stat.pct}%)`
                          : 'Sem tentativas'}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0E4D64]"
                        style={{ width: `${row.stat.pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Chronological Evolution SVG Chart */}
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#0E4D64]" />
                  <h2 className="font-display font-semibold text-base text-[#0B192C]">
                    Evolução do Aproveitamento ao Longo das Questões
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {timelinePoints.length} registro(s)
                </span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <svg viewBox="0 0 460 155" className="w-full">
                  {[0, 25, 50, 75, 100].map((v) => {
                    const y = 130 - (v / 100) * 105;
                    return (
                      <g key={v}>
                        <line x1="38" y1={y} x2="440" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                        <text x="32" y={y + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-500">
                          {v}%
                        </text>
                      </g>
                    );
                  })}
                  {timelinePoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#0E4D64"
                      strokeWidth="2.5"
                      points={timelinePoints
                        .map((pt, idx) => {
                          const x =
                            45 +
                            (idx / Math.max(1, timelinePoints.length - 1)) * 385;
                          const y = 130 - (pt.pct / 100) * 105;
                          return `${x},${y}`;
                        })
                        .join(' ')}
                    />
                  )}
                  {timelinePoints.map((pt, idx) => {
                    const x =
                      timelinePoints.length === 1
                        ? 235
                        : 45 + (idx / Math.max(1, timelinePoints.length - 1)) * 385;
                    const y = 130 - (pt.pct / 100) * 105;
                    return (
                      <circle
                        key={pt.index}
                        cx={x}
                        cy={y}
                        r="4"
                        fill={pt.correct ? '#059669' : '#DC2626'}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                    );
                  })}
                </svg>
              </div>
            </section>
          </div>

          {/* MINHA PREPARAÇÃO PARA QUESTÕES NO PADRÃO 2026 (7 Skills) */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Target className="w-5 h-5 text-[#0E4D64]" />
              <div>
                <h2 className="font-display font-bold text-lg text-[#0B192C]">
                  MINHA PREPARAÇÃO PARA QUESTÕES NO PADRÃO 2026
                </h2>
                <p className="text-xs text-slate-500">
                  Diagnóstico detalhado das 7 habilidades cognitivas exigidas nas questões contextualizadas e integradas da CESGRANRIO.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillStats.map((sk) => (
                <div key={sk.key} className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900">{sk.meta.name}</span>
                    <span className="font-mono text-xs font-bold text-[#0E4D64] tabular-nums">
                      {sk.pct !== null ? `${sk.pct}% (${sk.correct}/${sk.total})` : 'Sem dados'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{sk.meta.desc}</p>
                  <div className="h-2 bg-white border border-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        sk.pct === null
                          ? 'bg-slate-200'
                          : sk.pct >= 75
                          ? 'bg-emerald-600'
                          : sk.pct >= 50
                          ? 'bg-amber-500'
                          : 'bg-red-600'
                      }`}
                      style={{ width: `${sk.pct ?? 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Breakdown by Nucleus + Mastered / Weak Topics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#0E4D64]" />
                <h2 className="font-display font-semibold text-base text-[#0B192C]">
                  Desempenho por Núcleo Temático
                </h2>
              </div>
              <div className="space-y-3">
                {byNucleus.map((row) => (
                  <div key={row.nucleus.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800">{row.nucleus.shortName}</span>
                      <span className="font-mono text-slate-600 tabular-nums">
                        {row.total > 0
                          ? `${row.correct}/${row.total} acertos (${row.pct}%)`
                          : 'Não praticado'}
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${row.pct ?? 0}%`,
                          backgroundColor: row.nucleus.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700" />
                <h2 className="font-display font-semibold text-base text-[#0B192C]">
                  Pontos Fortes & Pontos a Reforçar
                </h2>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="font-semibold text-emerald-800 mb-1.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Assuntos Dominados ({masteredTopics.length})</span>
                  </div>
                  {masteredTopics.length === 0 ? (
                    <p className="text-slate-500">
                      Acerte sequências consistentes nos tópicos para promovê-los a Dominados.
                    </p>
                  ) : (
                    <ul className="space-y-1 text-slate-700">
                      {masteredTopics.slice(0, 5).map((t) => (
                        <li key={t.id}>• {t.code}: {t.name}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <div className="font-semibold text-red-800 mb-1.5">
                    Dificuldades Recorrentes ({weakTopics.length})
                  </div>
                  {weakTopics.length === 0 ? (
                    <p className="text-slate-500">Nenhuma dificuldade recorrente registrada até o momento.</p>
                  ) : (
                    <ul className="space-y-2">
                      {weakTopics.slice(0, 5).map((w) => (
                        <li
                          key={w.topic.id}
                          className="flex items-center justify-between gap-2 bg-red-50/60 border border-red-200 rounded px-2.5 py-1.5"
                        >
                          <span className="text-slate-800">
                            {w.topic.code} · {w.wrong} erro(s)
                          </span>
                          <button
                            onClick={() => onOpenLibrary(w.topic.nucleus)}
                            className="font-semibold text-[#0E4D64] hover:underline shrink-0"
                          >
                            Estudar →
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          </div>
        </>
      )}
    </div>
  );
};
