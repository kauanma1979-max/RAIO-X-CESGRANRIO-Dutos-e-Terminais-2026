import React, { useState, useMemo } from 'react';
import {
  ALL_60_QUESTIONS_2026,
  CESGRANRIO_2026_DNA,
  THEMATIC_MODULES_12,
} from '../../data/examCenterData';
import {
  AnswerRecord,
  CompletedSimuladoRecord,
  ExamDiscipline60,
  ExamQuestionAnalysis,
  ExamQuestionUserState,
  GeneratedMasterQuestion,
  NucleusId,
  SkillKey,
} from '../../types';
import { QuestionDiagram } from '../visualizers/QuestionDiagrams';
import { InteractiveSimulators4to20AndNpsh } from '../examCenter/InteractiveSimulators4to20AndNpsh';
import { ExamGeneratorSection } from '../examCenter/ExamGeneratorSection';
import { ExamSimuladoRunner } from '../examCenter/ExamSimuladoRunner';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Dna,
  FileSearch,
  Flag,
  LayoutGrid,
  Microscope,
  Search,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';

type SubTabId =
  | 'overview'
  | 'dna'
  | 'map60'
  | 'individual'
  | 'thematic'
  | 'generator'
  | 'simulados'
  | 'tools'
  | 'analytics';

interface Props {
  answers: AnswerRecord[];
  generatedQuestions: GeneratedMasterQuestion[];
  examQuestionStates: Record<number, ExamQuestionUserState>;
  completedSimulados: CompletedSimuladoRecord[];
  onUpdateExamQuestionState: (num: number, patch: Partial<ExamQuestionUserState>) => void;
  onAddGeneratedQuestions: (questions: GeneratedMasterQuestion[]) => void;
  onDeleteGeneratedQuestion: (id: string) => void;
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
}

const SUB_TABS: { id: SubTabId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'overview', label: '1. Visão geral', icon: Compass },
  { id: 'dna', label: '2. DNA CESGRANRIO', icon: Dna },
  { id: 'map60', label: '3. Mapa das 60 questões', icon: LayoutGrid },
  { id: 'individual', label: '4. Análise individual', icon: FileSearch },
  { id: 'thematic', label: '5. Conteúdo por disciplina', icon: BookOpen },
  { id: 'generator', label: '6. Gerador de questões', icon: Sparkles },
  { id: 'simulados', label: '7. Simulados', icon: ClipboardCheck },
  { id: 'tools', label: '8. Ferramentas interativas', icon: Wrench },
  { id: 'analytics', label: '9. Meu desempenho', icon: BarChart3 },
];

export const ExamAnalysisTab: React.FC<Props> = ({
  answers,
  generatedQuestions,
  examQuestionStates,
  completedSimulados,
  onUpdateExamQuestionState,
  onAddGeneratedQuestions,
  onDeleteGeneratedQuestion,
  onRecordAnswer,
  onSaveSimulado,
}) => {
  const [subTab, setSubTab] = useState<SubTabId>('overview');

  // Filtros preservados do Mapa das 60 questões
  const [discFilter, setDiscFilter] = useState<ExamDiscipline60 | 'all'>('all');
  const [diffFilter, setDiffFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search60, setSearch60] = useState('');

  // Questão selecionada na Análise Individual (preserva posição do Mapa)
  const [selectedQNum, setSelectedQNum] = useState<number>(26);
  const [showRefText, setShowRefText] = useState(false);

  // Módulo temático ativo (Seção 3.5)
  const [activeThematicId, setActiveThematicId] = useState<string>(THEMATIC_MODULES_12[2].id);

  // Indicadores reais da Visão Geral (Seção 3.1)
  const indicators = useMemo(() => {
    const vals = Object.values(examQuestionStates);
    const analyzed = vals.filter((s) => s.analyzed).length;
    const studied = vals.filter((s) => s.studied).length;
    const reviewed = vals.filter((s) => s.reviewStatus === 'dominado').length;
    const favorited = vals.filter((s) => s.favorited).length;
    const needsReinforcement = vals.filter(
      (s) => s.flaggedForReview || s.reviewStatus === 'revisar'
    ).length;

    const simTotalCorrect = completedSimulados.reduce((acc, s) => acc + s.correctCount, 0);
    const simTotalWrong = completedSimulados.reduce((acc, s) => acc + s.wrongCount, 0);
    const simAnswered = simTotalCorrect + simTotalWrong;
    const simAccuracy =
      simAnswered > 0 ? Math.round((simTotalCorrect / simAnswered) * 100) : null;

    return {
      analyzed,
      studied,
      reviewed,
      favorited,
      needsReinforcement,
      simCount: completedSimulados.length,
      simAccuracy,
      simAnswered,
    };
  }, [examQuestionStates, completedSimulados]);

  const filtered60 = useMemo(() => {
    const q = search60.trim().toLowerCase();
    return ALL_60_QUESTIONS_2026.filter((item) => {
      const st = examQuestionStates[item.number];
      if (discFilter !== 'all' && item.discipline !== discFilter) return false;
      if (diffFilter !== 'all' && item.estimatedDifficulty !== diffFilter) return false;
      if (statusFilter === 'studied' && !st?.studied) return false;
      if (statusFilter === 'favorited' && !st?.favorited) return false;
      if (statusFilter === 'review' && !st?.flaggedForReview && st?.reviewStatus !== 'revisar') {
        return false;
      }
      if (!q) return true;
      return (
        `q${item.number}` === q ||
        String(item.number) === q ||
        item.subject.toLowerCase().includes(q) ||
        item.statement.toLowerCase().includes(q) ||
        item.centralConcept.toLowerCase().includes(q)
      );
    });
  }, [discFilter, diffFilter, statusFilter, search60, examQuestionStates]);

  const activeQuestion: ExamQuestionAnalysis =
    ALL_60_QUESTIONS_2026.find((q) => q.number === selectedQNum) || ALL_60_QUESTIONS_2026[0];

  const activeQState: ExamQuestionUserState = examQuestionStates[activeQuestion.number] || {
    analyzed: false,
    studied: false,
    favorited: false,
    flaggedForReview: false,
    reviewStatus: 'nao_iniciado',
    personalNote: '',
  };

  const openIndividualAnalysis = (num: number) => {
    setSelectedQNum(num);
    if (!examQuestionStates[num]?.analyzed) {
      onUpdateExamQuestionState(num, { analyzed: true });
    }
    setSubTab('individual');
  };

  const activeThematic =
    THEMATIC_MODULES_12.find((m) => m.id === activeThematicId) || THEMATIC_MODULES_12[0];

  // Diagnóstico de desempenho real (Seção 5.2)
  const performanceDiag = useMemo(() => {
    const simOrGenAnswers = answers.filter(
      (a) => a.source === 'simulador' || a.source === 'gerador' || a.source === 'laboratorio'
    );
    const byNucleus: Record<string, { answered: number; correct: number; wrong: number }> = {};
    const byTopic: Record<string, { answered: number; wrong: number }> = {};
    const bySkill: Record<string, { answered: number; wrong: number }> = {};

    simOrGenAnswers.forEach((a) => {
      if (!byNucleus[a.nucleus]) byNucleus[a.nucleus] = { answered: 0, correct: 0, wrong: 0 };
      byNucleus[a.nucleus].answered++;
      if (a.correct) byNucleus[a.nucleus].correct++;
      else byNucleus[a.nucleus].wrong++;

      if (!byTopic[a.topicId]) byTopic[a.topicId] = { answered: 0, wrong: 0 };
      byTopic[a.topicId].answered++;
      if (!a.correct) byTopic[a.topicId].wrong++;

      a.skills.forEach((sk) => {
        if (!bySkill[sk]) bySkill[sk] = { answered: 0, wrong: 0 };
        bySkill[sk].answered++;
        if (!a.correct) bySkill[sk].wrong++;
      });
    });

    const disciplineList = Object.entries(byNucleus).map(([id, st]) => ({
      id,
      pct: Math.round((st.correct / st.answered) * 100),
      ...st,
    }));
    const bestDisciplines = [...disciplineList].sort((a, b) => b.pct - a.pct);
    const hardestDisciplines = [...disciplineList].sort((a, b) => a.pct - b.pct);
    const mostErrorTopics = Object.entries(byTopic)
      .filter(([, st]) => st.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong);
    const mostErrorSkills = Object.entries(bySkill)
      .filter(([, st]) => st.wrong > 0)
      .sort((a, b) => b[1].wrong - a[1].wrong);

    const unmasteredVeryHard = generatedQuestions.filter((gq) => {
      if (gq.difficulty !== 'muito difícil') return false;
      const gqAns = answers.filter((a) => a.questionId === gq.id);
      return gqAns.length === 0 || !gqAns[gqAns.length - 1].correct;
    });

    const flaggedQuestions = ALL_60_QUESTIONS_2026.filter(
      (q) =>
        examQuestionStates[q.number]?.flaggedForReview ||
        examQuestionStates[q.number]?.reviewStatus === 'revisar'
    );

    return {
      totalAnswered: simOrGenAnswers.length,
      bestDisciplines,
      hardestDisciplines,
      mostErrorTopics,
      mostErrorSkills,
      unmasteredVeryHard,
      flaggedQuestions,
    };
  }, [answers, generatedQuestions, examQuestionStates]);

  return (
    <div className="space-y-6">
      {/* Header + Internal Sub-navigation (Etapa 9) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-xs font-mono text-[#0E4D64] font-semibold">
              CENTRAL DE ANÁLISE DA PROVA · TRANSPETRO 2026.3 · PROVA 14 · ÊNFASE 4 — DUTOS E TERMINAIS
            </div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C] mt-0.5">
              Análise da Prova 2026 & Treinamento de Alta Exigência
            </h1>
          </div>
          <div className="text-xs font-mono text-slate-600 tabular-nums">
            60 questões mapeadas · {indicators.studied} estudadas · {generatedQuestions.length} geradas
          </div>
        </div>

        <nav className="flex flex-wrap gap-1.5 pt-1" aria-label="Navegação interna da Central de Análise">
          {SUB_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0B192C] text-white border-[#0B192C]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </nav>
      </section>

      {/* 3.1 VISÃO GERAL */}
      {subTab === 'overview' && (
        <div className="space-y-6">
          <section className="bg-[#0B192C] text-white rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="text-xs font-mono text-sky-300 uppercase">Ficha Técnica Documental</div>
              <h2 className="font-display text-xl font-bold">
                TRANSPETRO 2026.3 — Prova 14 (Ênfase 4: Dutos e Terminais)
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Banca: <strong>Fundação CESGRANRIO</strong> · Nível Médio — Júnior · Total de <strong>60 questões objetivas</strong> distribuídas em 10 de Língua Portuguesa (Q1–Q10), 10 de Matemática (Q11–Q20) e 40 de Conhecimentos Específicos (Q21–Q60).
              </p>
            </div>
            <div className="lg:col-span-5 grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3">
                <div className="text-[11px] text-slate-300">Português</div>
                <div className="font-mono text-2xl font-bold text-white tabular-nums">10</div>
                <div className="text-[10px] text-slate-400">Q1–Q10</div>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 rounded-lg p-3">
                <div className="text-[11px] text-slate-300">Matemática</div>
                <div className="font-mono text-2xl font-bold text-white tabular-nums">10</div>
                <div className="text-[10px] text-slate-400">Q11–Q20</div>
              </div>
              <div className="bg-[#0E4D64] border border-sky-400/30 rounded-lg p-3">
                <div className="text-[11px] text-sky-200">Específicos</div>
                <div className="font-mono text-2xl font-bold text-sky-300 tabular-nums">40</div>
                <div className="text-[10px] text-sky-200">Q21–Q60</div>
              </div>
            </div>
          </section>

          {/* Indicadores dinâmicos alimentados pelos dados reais do usuário */}
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Questões Analisadas</div>
              <div className="font-mono text-2xl font-bold text-[#0B192C] mt-1 tabular-nums">
                {indicators.analyzed} / 60
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Questões Estudadas</div>
              <div className="font-mono text-2xl font-bold text-emerald-700 mt-1 tabular-nums">
                {indicators.studied} / 60
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Revisadas (Dominadas)</div>
              <div className="font-mono text-2xl font-bold text-[#0E4D64] mt-1 tabular-nums">
                {indicators.reviewed} / 60
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Favoritas</div>
              <div className="font-mono text-2xl font-bold text-amber-600 mt-1 tabular-nums">
                {indicators.favorited}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Precisam de Reforço</div>
              <div className="font-mono text-2xl font-bold text-red-700 mt-1 tabular-nums">
                {indicators.needsReinforcement}
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-4">
              <div className="text-xs text-slate-500">Desempenho Simulados</div>
              <div className="font-mono text-2xl font-bold text-[#0B192C] mt-1 tabular-nums">
                {indicators.simAccuracy !== null ? `${indicators.simAccuracy}%` : '—'}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {indicators.simCount} simulado(s) · {indicators.simAnswered} resp.
              </div>
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setSubTab('map60')}
              className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-1.5 transition-colors"
            >
              <div className="font-display font-bold text-sm text-[#0B192C]">Explorar Mapa das 60 Questões →</div>
              <p className="text-xs text-slate-600">
                Filtre Português, Matemática e Específicos por assunto, dificuldade e status de revisão.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('generator')}
              className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-1.5 transition-colors"
            >
              <div className="font-display font-bold text-sm text-[#0E4D64]">Gerar Questões Padrão 2026 →</div>
              <p className="text-xs text-slate-600">
                Crie blocos de 5 a 20 questões inéditas com narrativa industrial, diagnóstico e cálculo em etapas.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setSubTab('tools')}
              className="bg-white hover:bg-slate-50 border border-slate-200 rounded-xl p-5 text-left space-y-1.5 transition-colors"
            >
              <div className="font-display font-bold text-sm text-[#0B192C]">Abrir Simuladores 4–20 mA e NPSH →</div>
              <p className="text-xs text-slate-600">
                Pratique interpolação de laços industriais e cálculo rigoroso de margem contra cavitação.
              </p>
            </button>
          </section>
        </div>
      )}

      {/* 3.2 DNA DA CESGRANRIO 2026 */}
      {subTab === 'dna' && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="font-display font-bold text-lg text-[#0B192C]">
                  DNA da CESGRANRIO 2026 — Mecanismos de Cobrança Observados
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  <strong>Aviso metodológico:</strong> A classificação dos 5 mecanismos abaixo constitui uma <strong>interpretação pedagógica</strong> das 60 questões analisadas, e não uma taxonomia oficial publicada pela Fundação CESGRANRIO.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {CESGRANRIO_2026_DNA.mechanisms.map((mech) => {
                const pct = Math.round((mech.count / 60) * 100);
                return (
                  <div key={mech.name} className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                      <span>{mech.name}</span>
                      <span className="font-mono text-xs text-[#0E4D64] tabular-nums">
                        {mech.count} / 60 questões ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 bg-white border border-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0E4D64]" style={{ width: `${pct}%` }} />
                    </div>
                    <p className="text-xs text-slate-600">{mech.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="font-display font-bold text-base text-[#0B192C]">
              11 Características Estruturais Identificadas na Prova 14
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {CESGRANRIO_2026_DNA.observedFeatures.map((feat, i) => (
                <div
                  key={i}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 text-sm text-slate-800 flex items-start gap-2.5"
                >
                  <span className="font-mono text-xs font-bold text-[#0E4D64] shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 3.3 MAPA DAS 60 QUESTÕES */}
      {subTab === 'map60' && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-lg text-[#0B192C]">
                Mapa Navegável das 60 Questões (Q1–Q60)
              </h2>
              <p className="text-xs text-slate-600">
                Clique em qualquer questão para abrir sua análise individual completa em 12 campos. Seus filtros permanecem salvos ao retornar.
              </p>
            </div>
            <span className="text-xs font-mono text-[#0E4D64] font-semibold tabular-nums">
              Exibindo {filtered60.length} / 60 questões
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search60}
                onChange={(e) => setSearch60(e.target.value)}
                placeholder="Buscar nº (ex.: 26), assunto ou conceito..."
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={discFilter}
                onChange={(e) => setDiscFilter(e.target.value as ExamDiscipline60 | 'all')}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="all">Todas (Q1–Q60)</option>
                <option value="Português">Português (Q1–Q10)</option>
                <option value="Matemática">Matemática (Q11–Q20)</option>
                <option value="Conhecimentos Específicos">Específicos (Q21–Q60)</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={diffFilter}
                onChange={(e) => setDiffFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="all">Todas as dificuldades</option>
                <option value="Básica">Básica</option>
                <option value="Intermediária">Intermediária</option>
                <option value="Difícil">Difícil</option>
                <option value="Muito difícil">Muito difícil</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
              >
                <option value="all">Todos status</option>
                <option value="studied">Estudadas</option>
                <option value="favorited">Favoritas</option>
                <option value="review">Para revisar</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {filtered60.map((q) => {
              const st = examQuestionStates[q.number];
              return (
                <button
                  key={q.number}
                  type="button"
                  onClick={() => openIndividualAnalysis(q.number)}
                  className="text-left bg-slate-50 hover:bg-[#F0F7FA] border border-slate-200 hover:border-[#0E4D64] rounded-xl p-4 transition-colors flex flex-col justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="font-bold text-[#0E4D64]">
                        Q{q.number} · {q.discipline}
                      </span>
                      <span className="text-slate-500">{q.estimatedDifficulty}</span>
                    </div>
                    <div className="font-semibold text-sm text-slate-900 line-clamp-2">{q.subject}</div>
                    <div className="text-xs text-slate-600">{q.chargingType}</div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/80">
                    <span>
                      {st?.studied ? 'Estudada' : 'Não estudada'}
                      {st?.favorited ? ' · ★' : ''}
                      {q.consistencyFlag ? ' · ⚠ Conferir' : ''}
                    </span>
                    <span className="text-[#0E4D64] font-semibold">Analisar →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 3.4 ANÁLISE INDIVIDUAL DAS QUESTÕES (12 CAMPOS) */}
      {subTab === 'individual' && (
        <div className="space-y-5">
          {/* Strip para voltar ao mapa ou navegar entre Q1–Q60 */}
          <section className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSubTab('map60')}
              className="px-3 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
            >
              ← Voltar ao Mapa das 60 Questões (filtros preservados)
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeQuestion.number <= 1}
                onClick={() => openIndividualAnalysis(activeQuestion.number - 1)}
                className="px-3 py-1.5 text-xs border border-slate-200 rounded-md disabled:opacity-40"
              >
                ← Q{Math.max(1, activeQuestion.number - 1)}
              </button>
              <select
                value={activeQuestion.number}
                onChange={(e) => openIndividualAnalysis(Number(e.target.value))}
                className="px-3 py-1.5 text-xs font-mono border border-slate-200 rounded-md bg-white"
              >
                {ALL_60_QUESTIONS_2026.map((q) => (
                  <option key={q.number} value={q.number}>
                    Q{q.number} — {q.discipline}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={activeQuestion.number >= 60}
                onClick={() => openIndividualAnalysis(activeQuestion.number + 1)}
                className="px-3 py-1.5 text-xs border border-slate-200 rounded-md disabled:opacity-40"
              >
                Q{Math.min(60, activeQuestion.number + 1)} →
              </button>
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">
                  QUESTÃO {activeQuestion.number} · {activeQuestion.discipline} · {activeQuestion.estimatedDifficulty} ·{' '}
                  {activeQuestion.chargingType}
                </div>
                <h2 className="font-display text-lg font-bold text-[#0B192C] mt-1">
                  {activeQuestion.subject}
                </h2>
              </div>

              {/* Controles persistentes de estudo */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateExamQuestionState(activeQuestion.number, {
                      studied: !activeQState.studied,
                      analyzed: true,
                    })
                  }
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1.5 ${
                    activeQState.studied
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{activeQState.studied ? 'Estudada' : 'Marcar Estudada'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateExamQuestionState(activeQuestion.number, {
                      favorited: !activeQState.favorited,
                    })
                  }
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1 ${
                    activeQState.favorited
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span>Favorita</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateExamQuestionState(activeQuestion.number, {
                      flaggedForReview: !activeQState.flaggedForReview,
                    })
                  }
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border flex items-center gap-1 ${
                    activeQState.flaggedForReview
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>Reforço / Revisar</span>
                </button>
                <select
                  value={activeQState.reviewStatus}
                  onChange={(e) =>
                    onUpdateExamQuestionState(activeQuestion.number, {
                      reviewStatus: e.target.value as ExamQuestionUserState['reviewStatus'],
                    })
                  }
                  className="px-2.5 py-1.5 text-xs border border-slate-200 rounded-lg bg-white"
                >
                  <option value="nao_iniciado">Status: Não iniciado</option>
                  <option value="em_estudo">Status: Em estudo</option>
                  <option value="revisar">Status: Precisa revisar</option>
                  <option value="dominado">Status: Dominado</option>
                </select>
              </div>
            </div>

            {activeQuestion.consistencyFlag && (
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex items-start gap-2.5 text-xs text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Ponto Sinalizado para Conferência Documental</div>
                  <p className="mt-0.5 leading-relaxed">{activeQuestion.consistencyFlag}</p>
                </div>
              </div>
            )}

            {activeQuestion.referenceText && (
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700">
                    Texto Base de Língua Portuguesa (Q1–Q10)
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowRefText((v) => !v)}
                    className="text-xs font-semibold text-[#0E4D64] underline"
                  >
                    {showRefText ? 'Ocultar texto base' : 'Ler texto completo'}
                  </button>
                </div>
                {showRefText && (
                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-800 leading-relaxed pt-2 border-t border-slate-200">
                    {activeQuestion.referenceText}
                  </pre>
                )}
              </div>
            )}

            {/* 1. Enunciado + Alternativas */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-semibold text-[#0E4D64]">
                1. ENUNCIADO E ALTERNATIVAS DA PROVA 14
              </div>
              <p className="text-base text-slate-900 leading-relaxed">{activeQuestion.statement}</p>
              {activeQuestion.givenData && (
                <div className="bg-slate-50 border border-slate-200 rounded px-3.5 py-2 text-xs font-mono text-slate-700">
                  <strong>Dados:</strong> {activeQuestion.givenData}
                </div>
              )}
              <QuestionDiagram type={activeQuestion.visualType} />
              <div className="space-y-1.5 text-sm text-slate-800">
                {activeQuestion.alternatives.map((alt, i) => (
                  <div
                    key={i}
                    className={`px-3.5 py-2 rounded-lg border ${
                      i === activeQuestion.referenceAnswerIndex
                        ? 'bg-emerald-50/70 border-emerald-300 font-medium text-emerald-950'
                        : 'bg-slate-50/60 border-slate-200'
                    }`}
                  >
                    <span className="font-mono font-bold mr-2">
                      ({String.fromCharCode(65 + i)})
                    </span>
                    <span>{alt}</span>
                  </div>
                ))}
              </div>
              <div className="text-[11px] text-slate-500">
                Nota metodológica: a marcação em verde indica a <strong>resolução técnica de referência</strong> calculada sobre os dados do caderno (não substitui consulta ao gabarito oficial divulgado pela CESGRANRIO).
              </div>
            </div>

            {/* Campos 2 a 12 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">2. ASSUNTO COBRADO</div>
                <p className="text-slate-800">
                  {activeQuestion.subject} — {activeQuestion.subsubject}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">3. CONCEITO CENTRAL</div>
                <p className="text-slate-800">{activeQuestion.centralConcept}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">4. O QUE A BANCA EXIGE</div>
                <p className="text-slate-800">{activeQuestion.whatBancaDemands}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">5. MÉTODO DE RESOLUÇÃO</div>
                <p className="text-slate-800">{activeQuestion.resolutionMethod}</p>
              </div>
            </div>

            <div className="bg-[#0B192C] text-white rounded-xl p-4 space-y-1">
              <div className="text-xs font-mono font-semibold text-sky-300">6. FÓRMULA APLICÁVEL</div>
              <p className="text-sm font-mono text-white">{activeQuestion.applicableFormula}</p>
            </div>

            <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-2">
              <div className="text-xs font-mono font-semibold text-emerald-800">
                7. DESENVOLVIMENTO PASSO A PASSO
              </div>
              <ol className="space-y-1.5 text-sm text-slate-900">
                {activeQuestion.stepByStep.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">8. INTERPRETAÇÃO TÉCNICA</div>
                <p className="text-slate-800">{activeQuestion.technicalInterpretation}</p>
              </div>
              <div className="bg-red-50/50 border border-red-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-red-800">9. PEGADINHA</div>
                <p className="text-slate-800">{activeQuestion.trap}</p>
              </div>
              <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-amber-900">10. ERRO COMUM</div>
                <p className="text-slate-800">{activeQuestion.commonError}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">11. RELAÇÃO COM OUTROS CONTEÚDOS</div>
                <p className="text-slate-800">{activeQuestion.crossTopicRelations}</p>
              </div>
            </div>

            <div className="bg-[#F0F7FA] border border-[#BAE6FD] rounded-xl p-4 space-y-1 text-sm">
              <div className="text-xs font-mono font-semibold text-[#0E4D64]">12. ESTRATÉGIA DE ESTUDO</div>
              <p className="text-slate-900">{activeQuestion.studyStrategy}</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                Anotação Pessoal nesta Questão (salva automaticamente)
              </label>
              <textarea
                rows={2}
                value={activeQState.personalNote}
                onChange={(e) =>
                  onUpdateExamQuestionState(activeQuestion.number, {
                    personalNote: e.target.value,
                  })
                }
                placeholder="Registre observações, cálculos alternativos ou pontos de atenção..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
              />
            </div>
          </section>
        </div>
      )}

      {/* 3.5 ORGANIZAÇÃO TEMÁTICA (12 MÓDULOS) */}
      {subTab === 'thematic' && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="font-display font-bold text-lg text-[#0B192C]">
              Organização Temática por Disciplina (12 Módulos Navegáveis)
            </h2>
            <div className="flex flex-wrap gap-2">
              {THEMATIC_MODULES_12.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveThematicId(m.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    m.id === activeThematic.id
                      ? 'bg-[#0B192C] text-white border-[#0B192C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {m.name} ({m.questionNumbers.length})
                </button>
              ))}
            </div>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="border-b border-slate-100 pb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-xl text-[#0B192C]">{activeThematic.name}</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Questões relacionadas: {activeThematic.questionNumbers.map((n) => `Q${n}`).join(', ')}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeThematic.questionNumbers.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => openIndividualAnalysis(num)}
                    className="px-2.5 py-1 text-xs font-mono font-semibold bg-[#F0F7FA] text-[#0E4D64] border border-[#BAE6FD] rounded hover:bg-sky-100"
                  >
                    Abrir Q{num}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-[#0E4D64]">CONCEITOS ESSENCIAIS</div>
                <ul className="space-y-1 text-slate-800 list-disc pl-4">
                  {activeThematic.essentialConcepts.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#0B192C] text-white rounded-lg p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-sky-300">FÓRMULAS E RELAÇÕES</div>
                <ul className="space-y-1 font-mono text-xs text-slate-100">
                  {activeThematic.formulas.map((f, i) => (
                    <li key={i}>• {f}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50/50 border border-red-200 rounded-lg p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-red-800">PEGADINHAS TÍPICAS</div>
                <ul className="space-y-1 text-slate-800 list-disc pl-4">
                  {activeThematic.traps.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-50/50 border border-amber-200 rounded-lg p-4 space-y-2">
                <div className="text-xs font-mono font-semibold text-amber-900">PONTOS DE ATENÇÃO</div>
                <ul className="space-y-1 text-slate-800 list-disc pl-4">
                  {activeThematic.attentionPoints.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs font-mono font-semibold text-[#0E4D64] mb-1">EXEMPLOS NA PROVA 14</div>
                <p className="text-slate-800">{activeThematic.examples}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs font-mono font-semibold text-[#0E4D64] mb-1">RELAÇÕES ENTRE ASSUNTOS</div>
                <p className="text-slate-800">{activeThematic.crossRelations}</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ETAPA 4: GERADOR DE QUESTÕES */}
      {subTab === 'generator' && (
        <ExamGeneratorSection
          generatedQuestions={generatedQuestions}
          onAddQuestions={onAddGeneratedQuestions}
          onDeleteQuestion={onDeleteGeneratedQuestion}
          onRecordAnswer={onRecordAnswer}
          onStartSimulado={() => setSubTab('simulados')}
        />
      )}

      {/* ETAPA 5: SIMULADOS */}
      {subTab === 'simulados' && (
        <ExamSimuladoRunner
          generatedQuestions={generatedQuestions}
          completedSimulados={completedSimulados}
          onRecordAnswer={onRecordAnswer}
          onSaveSimulado={onSaveSimulado}
          onJumpToGenerator={() => setSubTab('generator')}
        />
      )}

      {/* ETAPA 6: FERRAMENTAS INTERATIVAS (4-20 mA + NPSH) */}
      {subTab === 'tools' && <InteractiveSimulators4to20AndNpsh />}

      {/* ETAPA 5.2: MEU DESEMPENHO (DIAGNÓSTICO REAL) */}
      {subTab === 'analytics' && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Microscope className="w-5 h-5 text-[#0E4D64]" />
              <div>
                <h2 className="font-display font-bold text-lg text-[#0B192C]">
                  Diagnóstico de Desempenho — Baseado Apenas em Respostas Reais
                </h2>
                <p className="text-xs text-slate-600">
                  Questões não respondidas não entram no cálculo de erro. Total de respostas registradas até aqui:{' '}
                  <strong className="font-mono">{performanceDiag.totalAnswered}</strong>.
                </p>
              </div>
            </div>

            {performanceDiag.totalAnswered === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center space-y-2">
                <p className="text-sm text-slate-700">
                  Responda questões nos Simulados ou no Gerador de Alta Exigência para visualizar disciplinas fortes, tópicos com mais erros e habilidades a reforçar.
                </p>
                <button
                  type="button"
                  onClick={() => setSubTab('simulados')}
                  className="px-4 py-2 bg-[#0E4D64] text-white text-xs font-semibold rounded-lg"
                >
                  Iniciar Simulado
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-emerald-900">Disciplinas com Melhor Desempenho</div>
                  {performanceDiag.bestDisciplines.map((d) => (
                    <div key={d.id} className="flex justify-between font-mono text-slate-800">
                      <span>{d.id}</span>
                      <span>
                        {d.correct}/{d.answered} ({d.pct}%)
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-red-900">Disciplinas com Maior Dificuldade</div>
                  {performanceDiag.hardestDisciplines.map((d) => (
                    <div key={d.id} className="flex justify-between font-mono text-slate-800">
                      <span>{d.id}</span>
                      <span>
                        {d.wrong} erro(s) · {d.pct}% acerto
                      </span>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-[#0B192C]">Assuntos com Mais Erros</div>
                  {performanceDiag.mostErrorTopics.length === 0 ? (
                    <p className="text-slate-500">Nenhum erro registrado até o momento.</p>
                  ) : (
                    performanceDiag.mostErrorTopics.slice(0, 5).map(([topic, st]) => (
                      <div key={topic} className="flex justify-between font-mono text-slate-800">
                        <span>{topic}</span>
                        <span>{st.wrong} erro(s)</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                  <div className="font-bold text-[#0B192C]">Tipos de Raciocínio com Mais Erros</div>
                  {performanceDiag.mostErrorSkills.length === 0 ? (
                    <p className="text-slate-500">Nenhum erro registrado até o momento.</p>
                  ) : (
                    performanceDiag.mostErrorSkills.slice(0, 5).map(([sk, st]) => (
                      <div key={sk} className="flex justify-between font-mono text-slate-800">
                        <span>{sk}</span>
                        <span>{st.wrong} erro(s)</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
              <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2">
                <div className="font-bold text-amber-900">
                  Questões Muito Difíceis Geradas Ainda Não Dominadas ({performanceDiag.unmasteredVeryHard.length})
                </div>
                {performanceDiag.unmasteredVeryHard.length === 0 ? (
                  <p className="text-slate-600">Nenhuma pendente.</p>
                ) : (
                  <ul className="space-y-1 text-slate-800">
                    {performanceDiag.unmasteredVeryHard.slice(0, 5).map((q) => (
                      <li key={q.id}>• {q.discipline}: {q.subject}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
                <div className="font-bold text-[#0B192C]">
                  Questões da Prova 14 Marcadas para Revisão ({performanceDiag.flaggedQuestions.length})
                </div>
                {performanceDiag.flaggedQuestions.length === 0 ? (
                  <p className="text-slate-600">Nenhuma marcada no momento.</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {performanceDiag.flaggedQuestions.map((q) => (
                      <button
                        key={q.number}
                        type="button"
                        onClick={() => openIndividualAnalysis(q.number)}
                        className="px-2 py-1 bg-white border border-slate-200 rounded font-mono text-[#0E4D64] hover:bg-sky-50"
                      >
                        Q{q.number}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
