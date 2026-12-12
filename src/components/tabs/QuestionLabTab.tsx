import React, { useState, useMemo, useEffect } from 'react';
import { OFFICIAL_QUESTIONS_2026 } from '../../data/questions2026';
import { NUCLEI_META } from '../../data/nucleiAndSyllabus';
import {
  CognitiveProfile,
  NucleusId,
  OfficialQuestion2026,
  SkillKey,
  StatementSegment,
} from '../../types';
import { QuestionDiagram } from '../visualizers/QuestionDiagrams';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Highlighter,
  Microscope,
  Search,
  XCircle,
} from 'lucide-react';

interface Props {
  selectedQuestionNumber: number;
  onSelectQuestionNumber: (num: number) => void;
  onRecordAnswer: (payload: {
    questionId: string;
    source: 'laboratorio';
    nucleus: NucleusId;
    topicId: string;
    selectedIndex: number;
    correct: boolean;
    skills: SkillKey[];
    errorSummaryIfWrong?: { title: string; summary: string; fullExplanation: string };
  }) => void;
}

const SEGMENT_LABELS: StatementSegment['label'][] = [
  'Contexto',
  'Dados Numéricos',
  'Condições Operacionais',
  'Palavra-Chave',
  'Núcleo da Pergunta',
];

const SEGMENT_DOT_COLORS: Record<StatementSegment['label'], string> = {
  Contexto: 'bg-sky-600',
  'Dados Numéricos': 'bg-indigo-600',
  'Condições Operacionais': 'bg-amber-600',
  'Palavra-Chave': 'bg-violet-600',
  'Núcleo da Pergunta': 'bg-emerald-600',
};

const PROFILE_LABELS: Record<CognitiveProfile, string> = {
  direta: 'Direta / Conceitual',
  contextualizada: 'Contextualizada',
  integrada: 'Integrada Multi-Etapa',
};

function renderHighlightedStatement(
  statement: string,
  segments: StatementSegment[],
  activeLabels: Set<StatementSegment['label']>
) {
  if (activeLabels.size === 0) return <span>{statement}</span>;

  // Match active segments non-overlapping in order of appearance
  type Span = { start: number; end: number; segment: StatementSegment };
  const spans: Span[] = [];

  for (const seg of segments) {
    if (!activeLabels.has(seg.label)) continue;
    const idx = statement.indexOf(seg.text);
    if (idx !== -1) {
      const overlaps = spans.some((s) => !(idx + seg.text.length <= s.start || idx >= s.end));
      if (!overlaps) {
        spans.push({ start: idx, end: idx + seg.text.length, segment: seg });
      }
    }
  }

  spans.sort((a, b) => a.start - b.start);
  if (spans.length === 0) return <span>{statement}</span>;

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  spans.forEach((sp, i) => {
    if (sp.start > cursor) {
      nodes.push(<span key={`plain_${i}`}>{statement.slice(cursor, sp.start)}</span>);
    }
    nodes.push(
      <mark
        key={`mark_${i}`}
        className={`px-1 py-0.5 rounded border ${sp.segment.colorClass} font-normal`}
        title={sp.segment.label}
      >
        {statement.slice(sp.start, sp.end)}
      </mark>
    );
    cursor = sp.end;
  });
  if (cursor < statement.length) {
    nodes.push(<span key="tail">{statement.slice(cursor)}</span>);
  }
  return <>{nodes}</>;
}

export const QuestionLabTab: React.FC<Props> = ({
  selectedQuestionNumber,
  onSelectQuestionNumber,
  onRecordAnswer,
}) => {
  const [nucleusFilter, setNucleusFilter] = useState<NucleusId | 'all'>('all');
  const [profileFilter, setProfileFilter] = useState<CognitiveProfile | 'all'>('all');
  const [search, setSearch] = useState('');

  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [showLabGuide, setShowLabGuide] = useState(true);
  const [activeSegments, setActiveSegments] = useState<Set<StatementSegment['label']>>(
    new Set(SEGMENT_LABELS)
  );

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    return OFFICIAL_QUESTIONS_2026.filter((item) => {
      if (nucleusFilter !== 'all' && item.nucleus !== nucleusFilter) return false;
      if (profileFilter !== 'all' && item.cognitiveProfile !== profileFilter) return false;
      if (!q) return true;
      return (
        `q${item.number}`.includes(q) ||
        String(item.number) === q ||
        item.title.toLowerCase().includes(q) ||
        item.statement.toLowerCase().includes(q) ||
        item.knowledgeTested.toLowerCase().includes(q)
      );
    });
  }, [nucleusFilter, profileFilter, search]);

  const currentQuestion: OfficialQuestion2026 =
    OFFICIAL_QUESTIONS_2026.find((q) => q.number === selectedQuestionNumber) ||
    filteredQuestions[0] ||
    OFFICIAL_QUESTIONS_2026[0];

  useEffect(() => {
    setPickedOption(null);
    setChecked(false);
  }, [currentQuestion.number]);

  const nucleusMeta = NUCLEI_META.find((n) => n.id === currentQuestion.nucleus)!;

  const toggleSegment = (label: StatementSegment['label']) => {
    setActiveSegments((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const handleCheckAnswer = () => {
    if (pickedOption === null) return;
    setChecked(true);
    const isCorrect = pickedOption === currentQuestion.correctIndex;
    onRecordAnswer({
      questionId: `q2026_${currentQuestion.number}`,
      source: 'laboratorio',
      nucleus: currentQuestion.nucleus,
      topicId: currentQuestion.topicId,
      selectedIndex: pickedOption,
      correct: isCorrect,
      skills: [
        'interpretacaoEnunciados',
        'identificacaoDados',
        currentQuestion.cognitiveProfile === 'integrada'
          ? 'raciocinioMultiEtapas'
          : 'conhecimentoTeorico',
        'analiseAlternativas',
      ],
      errorSummaryIfWrong: !isCorrect
        ? {
            title: `Erro na Q${currentQuestion.number} (2026.3): ${currentQuestion.title}`,
            summary: currentQuestion.formulaOrConcept,
            fullExplanation: currentQuestion.stepByStep.join(' '),
          }
        : undefined,
    });
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Question Selector */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              Laboratório de Questões — Prova 14 (2026.3)
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Todas as 40 questões específicas oficiais (Q21 a Q60) com anatomia de enunciado e resolução guiada em 7 etapas.
            </p>
          </div>
          <div className="text-xs font-mono text-[#0E4D64] font-semibold tabular-nums">
            Exibindo {filteredQuestions.length} / 40 questões
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por número (ex: 60), termo ou tema..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0E4D64]"
            />
          </div>
          <div className="md:col-span-4">
            <select
              value={nucleusFilter}
              onChange={(e) => setNucleusFilter(e.target.value as NucleusId | 'all')}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
            >
              <option value="all">Todos os núcleos (40 questões)</option>
              {NUCLEI_META.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.shortName} ({n.questions2026.length})
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={profileFilter}
              onChange={(e) => setProfileFilter(e.target.value as CognitiveProfile | 'all')}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
            >
              <option value="all">Todos os perfis cognitivos</option>
              <option value="direta">Direta / Conceitual</option>
              <option value="contextualizada">Contextualizada</option>
              <option value="integrada">Integrada Multi-Etapa</option>
            </select>
          </div>
        </div>

        {/* Question Number Grid */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {filteredQuestions.map((q) => {
            const active = q.number === currentQuestion.number;
            return (
              <button
                key={q.number}
                onClick={() => onSelectQuestionNumber(q.number)}
                className={`px-2.5 py-1.5 text-xs font-mono font-semibold rounded-md border transition-colors tabular-nums ${
                  active
                    ? 'bg-[#0B192C] text-white border-[#0B192C]'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Q{q.number}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Question + "Desmontando o Enunciado" */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-mono text-[#0E4D64] font-semibold">
              QUESTÃO {currentQuestion.number} · {nucleusMeta.name} · {PROFILE_LABELS[currentQuestion.cognitiveProfile]}
            </div>
            <h2 className="font-display text-lg lg:text-xl font-bold text-[#0B192C] mt-1">
              {currentQuestion.title}
            </h2>
          </div>

          <button
            onClick={() => setShowLabGuide((v) => !v)}
            className="px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            {showLabGuide ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showLabGuide ? 'Ocultar Guia em 7 Etapas' : 'Abrir Guia em 7 Etapas'}
          </button>
        </div>

        {/* DESMONTANDO O ENUNCIADO Toolbar */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B192C]">
              <Highlighter className="w-4 h-4 text-[#0E4D64]" />
              <span>DESMONTANDO O ENUNCIADO — Clique nos filtros para destacar as camadas do texto:</span>
            </div>
            <button
              onClick={() =>
                setActiveSegments(
                  activeSegments.size === SEGMENT_LABELS.length ? new Set() : new Set(SEGMENT_LABELS)
                )
              }
              className="text-xs text-[#0E4D64] font-medium hover:underline"
            >
              {activeSegments.size === SEGMENT_LABELS.length ? 'Remover todos os destaques' : 'Destacar tudo'}
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {SEGMENT_LABELS.map((label) => {
              const active = activeSegments.has(label);
              return (
                <button
                  key={label}
                  onClick={() => toggleSegment(label)}
                  className={`px-2.5 py-1.5 rounded-md border text-xs font-medium flex items-center gap-1.5 transition-colors ${
                    active
                      ? 'bg-white border-slate-400 text-slate-900 shadow-xs'
                      : 'bg-slate-100 border-slate-200 text-slate-500'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${SEGMENT_DOT_COLORS[label]}`} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Statement */}
        <div className="space-y-4">
          <p className="text-base text-slate-900 leading-relaxed">
            {renderHighlightedStatement(
              currentQuestion.statement,
              currentQuestion.statementSegments,
              activeSegments
            )}
          </p>

          {currentQuestion.givenData && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-xs font-mono text-slate-700">
              <strong>Dados fornecidos na prova:</strong> {currentQuestion.givenData}
            </div>
          )}

          {currentQuestion.documentaryNote && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 text-xs text-amber-900">
              <strong>Nota documental oficial:</strong> {currentQuestion.documentaryNote}
            </div>
          )}

          <QuestionDiagram type={currentQuestion.visualType} />
        </div>

        {/* Interactive Alternatives */}
        <div className="space-y-2 pt-2">
          {currentQuestion.alternatives.map((alt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = pickedOption === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;

            let btnClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
            if (checked) {
              if (isCorrectOpt) {
                btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
              } else if (isSelected && !isCorrectOpt) {
                btnClass = 'border-red-400 bg-red-50 text-red-900';
              } else {
                btnClass = 'border-slate-200 bg-slate-50 text-slate-500';
              }
            } else if (isSelected) {
              btnClass = 'border-[#0E4D64] bg-[#F0F7FA] text-[#0B192C] font-medium';
            }

            return (
              <button
                key={idx}
                onClick={() => !checked && setPickedOption(idx)}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${btnClass}`}
              >
                <span className="font-mono font-bold shrink-0">{letter})</span>
                <span>{alt}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-3">
            <button
              disabled={pickedOption === null || checked}
              onClick={handleCheckAnswer}
              className="px-4 py-2 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Verificar Gabarito
            </button>
            {checked && (
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                {pickedOption === currentQuestion.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span className="text-emerald-700">
                      Acertou! Gabarito {String.fromCharCode(65 + currentQuestion.correctIndex)}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-red-700" />
                    <span className="text-red-700">
                      Gabarito oficial: {String.fromCharCode(65 + currentQuestion.correctIndex)} (registrado na Revisão Inteligente)
                    </span>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={currentQuestion.number <= 21}
              onClick={() => onSelectQuestionNumber(currentQuestion.number - 1)}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              ← Q{Math.max(21, currentQuestion.number - 1)}
            </button>
            <button
              disabled={currentQuestion.number >= 60}
              onClick={() => onSelectQuestionNumber(currentQuestion.number + 1)}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              Q{Math.min(60, currentQuestion.number + 1)} →
            </button>
          </div>
        </div>
      </section>

      {/* 7-Step Problem-Solving Guide */}
      {showLabGuide && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Microscope className="w-5 h-5 text-[#0E4D64]" />
            <h3 className="font-display font-bold text-lg text-[#0B192C]">
              Roteiro Diagnóstico em 7 Etapas — Como Pensar na Q{currentQuestion.number}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-mono font-semibold text-[#0E4D64]">1. SITUAÇÃO-PROBLEMA APRESENTADA</div>
              <p className="text-sm text-slate-800 leading-relaxed">{currentQuestion.title}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-mono font-semibold text-[#0E4D64]">
                2. O QUE ESTÁ ACONTECENDO (FÍSICO / QUÍMICO / OPERACIONAL)
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{currentQuestion.operationalContext}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-mono font-semibold text-[#0E4D64]">
                3. INFORMAÇÕES RELEVANTES EXTRAÍDAS
              </div>
              <ul className="text-sm text-slate-800 space-y-1 list-disc pl-4">
                {currentQuestion.importantData.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
              <div className="text-xs font-mono font-semibold text-[#0E4D64]">
                4. CONHECIMENTO DO EDITAL COBRADO
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{currentQuestion.knowledgeTested}</p>
            </div>
          </div>

          <div className="bg-[#0B192C] text-white rounded-xl p-4 space-y-1.5">
            <div className="text-xs font-mono font-semibold text-sky-300">
              5. FÓRMULA OU CONCEITO-CHAVE A UTILIZAR
            </div>
            <p className="text-sm font-mono text-white leading-relaxed">{currentQuestion.formulaOrConcept}</p>
          </div>

          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2">
            <div className="text-xs font-mono font-semibold text-emerald-800">
              6. RESOLUÇÃO PASSO A PASSO
            </div>
            <ol className="space-y-1.5 text-sm text-slate-900">
              {currentQuestion.stepByStep.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 space-y-2">
            <div className="text-xs font-mono font-semibold text-red-800">
              7. ANÁLISE DOS DISTRATORES (POR QUE AS OUTRAS ESTÃO ERRADAS)
            </div>
            <ul className="space-y-1.5 text-sm text-slate-800">
              {currentQuestion.distractorAnalysis.map((dist, i) => (
                <li key={i} className="leading-relaxed">
                  {dist}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
};
