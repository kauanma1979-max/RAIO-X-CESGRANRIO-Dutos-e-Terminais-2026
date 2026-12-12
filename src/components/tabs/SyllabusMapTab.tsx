import React, { useState, useMemo } from 'react';
import { NUCLEI_META, SYLLABUS_TOPICS } from '../../data/nucleiAndSyllabus';
import { NucleusId, TabId, TopicPriority, TopicReviewState, TopicStatus } from '../../types';
import { BookOpen, ChevronDown, ChevronUp, Search } from 'lucide-react';

interface Props {
  topicStates: Record<string, TopicReviewState>;
  onUpdateStatus: (topicId: string, status: TopicStatus) => void;
  onOpenModule: (nucleus: NucleusId) => void;
  onNavigate: (tab: TabId) => void;
}

const PRIORITY_INFO: Record<TopicPriority, { label: string; desc: string; textClass: string }> = {
  alta: {
    label: 'Prioridade Alta',
    desc: 'Conteúdos com forte potencial de aplicação e relevância para a preparação.',
    textClass: 'text-[#0E4D64] font-semibold',
  },
  media: {
    label: 'Prioridade Média',
    desc: 'Conteúdos importantes que complementam os conhecimentos principais.',
    textClass: 'text-amber-700 font-semibold',
  },
  complementacao: {
    label: 'Prioridade de Complementação',
    desc: 'Conteúdos que precisam ser conhecidos, mas que não devem consumir tempo desproporcional.',
    textClass: 'text-slate-600 font-semibold',
  },
};

const STATUS_LABELS: Record<TopicStatus, { label: string; className: string }> = {
  nao_iniciado: { label: 'Não iniciado', className: 'text-slate-500' },
  em_aprendizagem: { label: 'Em aprendizagem', className: 'text-sky-700 font-medium' },
  precisa_revisar: { label: 'Precisa revisar', className: 'text-red-700 font-semibold' },
  em_consolidacao: { label: 'Em consolidação', className: 'text-amber-700 font-medium' },
  dominado: { label: 'Dominado', className: 'text-emerald-700 font-semibold' },
};

export const SyllabusMapTab: React.FC<Props> = ({
  topicStates,
  onUpdateStatus,
  onOpenModule,
  onNavigate,
}) => {
  const [search, setSearch] = useState('');
  const [nucleusFilter, setNucleusFilter] = useState<NucleusId | 'all'>('all');
  const [priorityFilter, setPriorityFilter] = useState<TopicPriority | 'all'>('all');
  const [editalFilter, setEditalFilter] = useState<'all' | 'expresso' | 'correlato'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(SYLLABUS_TOPICS[0].id);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYLLABUS_TOPICS.filter((t) => {
      if (nucleusFilter !== 'all' && t.nucleus !== nucleusFilter) return false;
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
      if (editalFilter !== 'all' && t.editalType !== editalFilter) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [search, nucleusFilter, priorityFilter, editalFilter]);

  const counts = {
    alta: SYLLABUS_TOPICS.filter((t) => t.priority === 'alta').length,
    media: SYLLABUS_TOPICS.filter((t) => t.priority === 'media').length,
    complementacao: SYLLABUS_TOPICS.filter((t) => t.priority === 'complementacao').length,
    dominados: Object.values(topicStates).filter((s) => s.status === 'dominado').length,
  };

  return (
    <div className="space-y-6">
      {/* Header + 3 Priority Explanations */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              Mapa Interativo do Edital ({SYLLABUS_TOPICS.length} Tópicos Programáticos)
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Distingue conteúdo expressamente previsto no edital de conteúdo correlato identificado nas questões. Nenhum tópico é descartado por não ter aparecido em uma única prova.
            </p>
          </div>
          <div className="text-xs font-mono text-emerald-700 font-semibold tabular-nums">
            Dominados: {counts.dominados} / {SYLLABUS_TOPICS.length}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['alta', 'media', 'complementacao'] as TopicPriority[]).map((p) => (
            <button
              key={p}
              onClick={() => setPriorityFilter((cur) => (cur === p ? 'all' : p))}
              className={`text-left p-4 rounded-lg border transition-colors ${
                priorityFilter === p
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>{PRIORITY_INFO[p].label}</span>
                <span className="font-mono tabular-nums">{counts[p]} tópicos</span>
              </div>
              <p className={`text-xs mt-1.5 leading-relaxed ${priorityFilter === p ? 'text-slate-200' : 'text-slate-600'}`}>
                {PRIORITY_INFO[p].desc}
              </p>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar tópico, código ou subtópico..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0E4D64]"
            />
          </div>
          <div className="md:col-span-4">
            <select
              value={nucleusFilter}
              onChange={(e) => setNucleusFilter(e.target.value as NucleusId | 'all')}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0E4D64]"
            >
              <option value="all">Todos os 8 núcleos temáticos</option>
              {NUCLEI_META.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={editalFilter}
              onChange={(e) => setEditalFilter(e.target.value as 'all' | 'expresso' | 'correlato')}
              className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#0E4D64]"
            >
              <option value="all">Edital: Expresso + Correlato</option>
              <option value="expresso">Apenas expresso no edital</option>
              <option value="correlato">Apenas correlato nas questões</option>
            </select>
          </div>
        </div>
      </section>

      {/* Topic List */}
      <section className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
            Nenhum tópico encontrado com os filtros atuais.
          </div>
        ) : (
          filtered.map((topic) => {
            const state = topicStates[topic.id]?.status || 'nao_iniciado';
            const isExpanded = expandedId === topic.id;
            const nucleusName = NUCLEI_META.find((n) => n.id === topic.nucleus)?.shortName || '';
            return (
              <div key={topic.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                  className="w-full text-left px-5 py-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-700">{topic.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{nucleusName}</span>
                      <span aria-hidden="true">·</span>
                      <span className={PRIORITY_INFO[topic.priority].textClass}>
                        {PRIORITY_INFO[topic.priority].label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {topic.editalType === 'expresso' ? 'Expresso no edital' : 'Correlato identificado nas questões'}
                      </span>
                    </div>
                    <h3 className="font-display font-semibold text-sm lg:text-base text-[#0B192C]">
                      {topic.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className={`text-xs ${STATUS_LABELS[state].className}`}>
                      {STATUS_LABELS[state].label}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
                    <p className="text-xs lg:text-sm text-slate-700 leading-relaxed">{topic.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                        <div className="font-semibold text-slate-800">Subtópicos</div>
                        <ul className="space-y-1 text-slate-600">
                          {topic.subtopics.map((s) => (
                            <li key={s}>• {s}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                        <div>
                          <div className="font-semibold text-slate-800">Relação com 2023.1</div>
                          <p className="text-slate-600 mt-0.5">{topic.relation2023}</p>
                        </div>
                        <div>
                          <div className="font-semibold text-[#0E4D64]">Relação com 2026.3</div>
                          <p className="text-slate-700 mt-0.5">{topic.relation2026}</p>
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2">
                        <div>
                          <div className="font-semibold text-slate-800">Pré-requisitos</div>
                          <p className="text-slate-600 mt-0.5">{topic.prerequisites.join(', ')}</p>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800">Questões 2026.3</div>
                          <p className="font-mono text-[#0E4D64] font-semibold mt-0.5">
                            {topic.relatedQuestions2026.length > 0
                              ? topic.relatedQuestions2026.map((q) => `Q${q}`).join(', ')
                              : 'Sem incidência direta nesta prova (manter no plano)'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {topic.formulas.length > 0 && (
                      <div className="bg-[#0B192C] text-white rounded-lg p-3.5 space-y-1.5">
                        <div className="text-[11px] font-semibold text-sky-300">Fórmulas-chave</div>
                        {topic.formulas.map((f) => (
                          <div key={f.formula} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                            <code className="font-mono text-sky-200 font-semibold">{f.formula}</code>
                            <span className="text-slate-300">{f.meaning}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-slate-500 font-medium">Status de aprendizagem:</span>
                        <select
                          value={state}
                          onChange={(e) => onUpdateStatus(topic.id, e.target.value as TopicStatus)}
                          className="px-2.5 py-1.5 border border-slate-300 rounded-md bg-white text-slate-800 font-medium"
                        >
                          <option value="nao_iniciado">Não iniciado</option>
                          <option value="em_aprendizagem">Em aprendizagem</option>
                          <option value="precisa_revisar">Precisa revisar</option>
                          <option value="em_consolidacao">Em consolidação</option>
                          <option value="dominado">Dominado</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            onOpenModule(topic.nucleus);
                            onNavigate('library');
                          }}
                          className="px-3 py-1.5 text-xs font-semibold bg-[#0E4D64] text-white rounded-md hover:bg-[#0B3B4E] inline-flex items-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Estudar na Biblioteca
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};
