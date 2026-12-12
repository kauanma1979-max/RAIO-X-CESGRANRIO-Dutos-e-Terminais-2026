import React, { useState, useMemo } from 'react';
import { STICKY_NOTES } from '../../data/stickyNotes';
import { NUCLEI_META } from '../../data/nucleiAndSyllabus';
import {
  CustomOrangeNote,
  NucleusId,
  StickyColor,
  StickyNote,
  UserNoteState,
} from '../../types';
import {
  AlertOctagon,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Flag,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';

interface Props {
  noteStates: Record<string, UserNoteState>;
  customOrangeNotes: CustomOrangeNote[];
  onUpdateNote: (noteId: string, patch: Partial<UserNoteState>) => void;
  onAddOrangeNote: (note: Omit<CustomOrangeNote, 'id' | 'createdAt'>) => void;
  onDeleteOrangeNote: (id: string) => void;
  onOpenQuestion: (questionNumber: number) => void;
}

const COLOR_META: Record<
  StickyColor,
  {
    label: string;
    meaning: string;
    cardBg: string;
    headerText: string;
    borderClass: string;
  }
> = {
  amarelo: {
    label: 'Amarelo',
    meaning: 'Ponto de Ouro',
    cardBg: 'bg-amber-50/70',
    headerText: 'text-amber-900',
    borderClass: 'border-amber-300',
  },
  vermelho: {
    label: 'Vermelho',
    meaning: 'Pegadinha',
    cardBg: 'bg-red-50/70',
    headerText: 'text-red-900',
    borderClass: 'border-red-300',
  },
  verde: {
    label: 'Verde',
    meaning: 'Fórmula / Relação',
    cardBg: 'bg-emerald-50/70',
    headerText: 'text-emerald-900',
    borderClass: 'border-emerald-300',
  },
  azul: {
    label: 'Azul',
    meaning: 'Exemplo Industrial',
    cardBg: 'bg-sky-50/70',
    headerText: 'text-sky-900',
    borderClass: 'border-sky-300',
  },
  roxo: {
    label: 'Roxo',
    meaning: 'Conexão Conceitual',
    cardBg: 'bg-violet-50/70',
    headerText: 'text-violet-900',
    borderClass: 'border-violet-300',
  },
  laranja: {
    label: 'Laranja',
    meaning: 'Erro que Não Posso Repetir',
    cardBg: 'bg-orange-50/70',
    headerText: 'text-orange-900',
    borderClass: 'border-orange-300',
  },
};

export const StickyNotesTab: React.FC<Props> = ({
  noteStates,
  customOrangeNotes,
  onUpdateNote,
  onAddOrangeNote,
  onDeleteOrangeNote,
  onOpenQuestion,
}) => {
  const [colorFilter, setColorFilter] = useState<StickyColor | 'all'>('all');
  const [nucleusFilter, setNucleusFilter] = useState<NucleusId | 'all'>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedNote, setExpandedNote] = useState<(StickyNote & { isCustom?: boolean }) | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);

  const [newNucleus, setNewNucleus] = useState<NucleusId>('equipamentos');
  const [newTitle, setNewTitle] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newExplanation, setNewExplanation] = useState('');

  const allNotes: (StickyNote & { isCustom?: boolean })[] = useMemo(() => {
    const customMapped: (StickyNote & { isCustom?: boolean })[] = customOrangeNotes.map((c) => ({
      id: c.id,
      type: 'laranja',
      nucleus: c.nucleus,
      subject: c.subject,
      title: c.title,
      summary: c.summary,
      fullExplanation: c.fullExplanation,
      isCustom: true,
    }));
    return [...customMapped, ...STICKY_NOTES];
  }, [customOrangeNotes]);

  const specialTraps = useMemo(
    () => STICKY_NOTES.filter((n) => n.isSpecialTrap),
    []
  );

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allNotes.filter((n) => {
      const state = noteStates[n.id];
      if (colorFilter !== 'all' && n.type !== colorFilter) return false;
      if (nucleusFilter !== 'all' && n.nucleus !== nucleusFilter) return false;
      if (onlyFavorites && !state?.favorited) return false;
      if (onlyReview && !state?.flaggedForReview) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.subject.toLowerCase().includes(q) ||
        n.fullExplanation.toLowerCase().includes(q) ||
        (state?.personalText || '').toLowerCase().includes(q)
      );
    });
  }, [allNotes, noteStates, colorFilter, nucleusFilter, onlyFavorites, onlyReview, search]);

  const handleCreateOrange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) return;
    onAddOrangeNote({
      nucleus: newNucleus,
      subject: 'Anotação Pessoal',
      title: newTitle.trim(),
      summary: newSummary.trim(),
      fullExplanation: newExplanation.trim() || newSummary.trim(),
    });
    setNewTitle('');
    setNewSummary('');
    setNewExplanation('');
    setShowNewForm(false);
  };

  const studiedCount = allNotes.filter((n) => noteStates[n.id]?.studied).length;

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-display text-xl lg:text-2xl font-bold text-[#0B192C]">
              Caderno Visual — Sticky Notes Técnicos
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Mural organizado por código de cores pedagógico. Erros no Simulador ou Biblioteca geram automaticamente notas Laranja para revisão dirigida.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-emerald-700 font-semibold tabular-nums">
              Estudadas: {studiedCount} / {allNotes.length}
            </span>
            <button
              onClick={() => setShowNewForm((v) => !v)}
              className="px-3.5 py-2 bg-[#0E4D64] text-white text-xs font-semibold rounded-lg hover:bg-[#0B3B4E] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Registrar Erro Pessoal (Laranja)
            </button>
          </div>
        </div>

        {/* Color Legend / Filter Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {(Object.keys(COLOR_META) as StickyColor[]).map((colorKey) => {
            const meta = COLOR_META[colorKey];
            const active = colorFilter === colorKey;
            const count = allNotes.filter((n) => n.type === colorKey).length;
            return (
              <button
                key={colorKey}
                onClick={() => setColorFilter((cur) => (cur === colorKey ? 'all' : colorKey))}
                className={`text-left p-3 rounded-lg border transition-all ${
                  active
                    ? 'ring-2 ring-[#0B192C] border-[#0B192C] bg-white'
                    : `${meta.cardBg} ${meta.borderClass} hover:brightness-95`
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className={meta.headerText}>{meta.label}</span>
                  <span className="font-mono text-slate-600 tabular-nums">{count}</span>
                </div>
                <div className="text-[11px] text-slate-700 mt-0.5">{meta.meaning}</div>
              </button>
            );
          })}
        </div>

        {/* Search & Secondary Filters */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por conceito, fórmula, pegadinha ou anotação..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0E4D64]"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={nucleusFilter}
              onChange={(e) => setNucleusFilter(e.target.value as NucleusId | 'all')}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
            >
              <option value="all">Todos os 8 núcleos</option>
              {NUCLEI_META.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.shortName}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                onlyFavorites
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              Favoritas
            </button>
            <button
              onClick={() => setOnlyReview((v) => !v)}
              className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                onlyReview
                  ? 'bg-[#0E4D64] text-white border-[#0E4D64]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              Para Revisão
            </button>
            {(colorFilter !== 'all' || nucleusFilter !== 'all' || onlyFavorites || onlyReview || search) && (
              <button
                onClick={() => {
                  setColorFilter('all');
                  setNucleusFilter('all');
                  setOnlyFavorites(false);
                  setOnlyReview(false);
                  setSearch('');
                }}
                className="px-2.5 py-2 text-xs text-slate-500 hover:text-slate-900 underline"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* New Orange Note Inline Form */}
        {showNewForm && (
          <form onSubmit={handleCreateOrange} className="bg-orange-50/70 border border-orange-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-orange-900">
                Nova Nota Laranja — Erro que Não Posso Repetir
              </span>
              <button type="button" onClick={() => setShowNewForm(false)} className="text-slate-500 hover:text-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                value={newNucleus}
                onChange={(e) => setNewNucleus(e.target.value as NucleusId)}
                className="px-3 py-2 text-sm border border-orange-200 rounded-lg bg-white"
              >
                {NUCLEI_META.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.shortName}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Título curto do erro (ex.: Esqueci de converter cm² para m²)"
                className="md:col-span-2 px-3 py-2 text-sm border border-orange-200 rounded-lg bg-white"
              />
            </div>
            <input
              type="text"
              required
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="Resumo direto da regra que evita repetir esse erro..."
              className="w-full px-3 py-2 text-sm border border-orange-200 rounded-lg bg-white"
            />
            <textarea
              rows={2}
              value={newExplanation}
              onChange={(e) => setNewExplanation(e.target.value)}
              placeholder="Explicação completa ou exemplo numérico (opcional)..."
              className="w-full px-3 py-2 text-sm border border-orange-200 rounded-lg bg-white"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-orange-600 text-white text-xs font-semibold rounded-lg hover:bg-orange-700"
            >
              Salvar Nota Laranja
            </button>
          </form>
        )}
      </section>

      {/* Special Highlighted Section: 11 Pegadinhas */}
      <section className="bg-[#0B192C] text-white rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AlertOctagon className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <h2 className="font-display font-bold text-base lg:text-lg">
                As {specialTraps.length} Pegadinhas que Mais Podem Custar Pontos
              </h2>
              <p className="text-xs text-slate-300">
                Armadilhas conceituais recorrentes observadas diretamente nos distratores da Prova 14 (2026.3). Clique em qualquer cartão para abrir a análise completa.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {specialTraps.map((trap, i) => {
            const st = noteStates[trap.id];
            return (
              <div
                key={trap.id}
                onClick={() => setExpandedNote(trap)}
                className="cursor-pointer bg-slate-800/70 hover:bg-slate-800 border border-red-400/30 rounded-lg p-3.5 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-red-300">
                    <span>ARMADILHA #{String(i + 1).padStart(2, '0')} · {trap.subject}</span>
                    {trap.relatedQuestionNumber && <span>Q{trap.relatedQuestionNumber}</span>}
                  </div>
                  <div className="font-semibold text-sm text-white mt-1">{trap.title}</div>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">{trap.summary}</p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-700/70">
                  <span>{st?.studied ? 'Revisada' : 'Abrir explicação'}</span>
                  <span className="text-sky-300">Detalhar →</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Sticky Notes Grid */}
      <section className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Exibindo <strong className="text-slate-800 font-mono">{filteredNotes.length}</strong> notas no mural
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredNotes.map((note) => {
            const meta = COLOR_META[note.type];
            const st = noteStates[note.id] || {
              studied: false,
              favorited: false,
              flaggedForReview: false,
              personalText: '',
            };
            const nucleusName = NUCLEI_META.find((n) => n.id === note.nucleus)?.shortName || note.nucleus;

            return (
              <article
                key={note.id}
                className={`${meta.cardBg} border ${meta.borderClass} rounded-xl p-4 flex flex-col justify-between gap-3 transition-shadow hover:shadow-md`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${meta.headerText}`}>
                      {meta.meaning} · {nucleusName}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {note.relatedQuestionNumber && (
                        <button
                          onClick={() => onOpenQuestion(note.relatedQuestionNumber!)}
                          className="font-mono text-[11px] text-[#0E4D64] hover:underline flex items-center gap-0.5"
                          title={`Abrir Questão ${note.relatedQuestionNumber} no Laboratório`}
                        >
                          Q{note.relatedQuestionNumber}
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                      {note.isCustom && (
                        <button
                          onClick={() => onDeleteOrangeNote(note.id)}
                          className="text-slate-400 hover:text-red-700 p-0.5"
                          title="Excluir nota pessoal"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3
                    onClick={() => setExpandedNote(note)}
                    className="font-display font-bold text-base text-slate-900 cursor-pointer hover:text-[#0E4D64]"
                  >
                    {note.title}
                  </h3>

                  <p className="text-sm text-slate-800 leading-relaxed">{note.summary}</p>

                  {st.personalText && (
                    <div className="bg-white/80 border border-slate-200 rounded p-2 text-xs text-slate-700">
                      <strong>Minha nota:</strong> {st.personalText}
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onUpdateNote(note.id, { studied: !st.studied })}
                      className={`p-1.5 rounded border text-xs flex items-center gap-1 transition-colors ${
                        st.studied
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                      title="Marcar como estudada"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{st.studied ? 'Estudada' : 'Estudar'}</span>
                    </button>

                    <button
                      onClick={() => onUpdateNote(note.id, { favorited: !st.favorited })}
                      className={`p-1.5 rounded border transition-colors ${
                        st.favorited
                          ? 'bg-amber-500 text-white border-amber-500'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                      title="Favoritar nota"
                    >
                      <Star className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onUpdateNote(note.id, { flaggedForReview: !st.flaggedForReview })}
                      className={`p-1.5 rounded border transition-colors ${
                        st.flaggedForReview
                          ? 'bg-[#0E4D64] text-white border-[#0E4D64]'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                      title="Marcar para revisão"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setExpandedNote(note)}
                    className="text-xs font-semibold text-[#0E4D64] hover:underline"
                  >
                    Expandir + Anotar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Expanded Sticky Note Modal */}
      {expandedNote && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4"
          onClick={() => setExpandedNote(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className={`text-xs font-semibold ${COLOR_META[expandedNote.type].headerText}`}>
                  {COLOR_META[expandedNote.type].label} · {COLOR_META[expandedNote.type].meaning} · {expandedNote.subject}
                </div>
                <h2 className="font-display text-xl font-bold text-[#0B192C] mt-1">
                  {expandedNote.title}
                </h2>
              </div>
              <button
                onClick={() => setExpandedNote(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <div className="text-xs font-semibold text-slate-500 uppercase mb-1">Síntese Rápida</div>
                <p className="text-sm text-slate-900 font-medium leading-relaxed">{expandedNote.summary}</p>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase mb-1">Explicação Completa</div>
                <p className="text-sm text-slate-800 leading-relaxed">{expandedNote.fullExplanation}</p>
              </div>

              {expandedNote.distractorExplanation && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="text-xs font-semibold text-red-800 uppercase mb-1">
                    Como a CESGRANRIO Constrói o Distrator
                  </div>
                  <p className="text-sm text-red-950 leading-relaxed">
                    {expandedNote.distractorExplanation}
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">
                  Minha Anotação Pessoal (salva automaticamente)
                </label>
                <textarea
                  rows={3}
                  value={noteStates[expandedNote.id]?.personalText || ''}
                  onChange={(e) =>
                    onUpdateNote(expandedNote.id, { personalText: e.target.value })
                  }
                  placeholder="Escreva aqui um lembrete, macete ou associação própria..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0E4D64]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    onUpdateNote(expandedNote.id, {
                      studied: !noteStates[expandedNote.id]?.studied,
                    })
                  }
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
                    noteStates[expandedNote.id]?.studied
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {noteStates[expandedNote.id]?.studied ? 'Marcada como Estudada' : 'Marcar como Estudada'}
                </button>
                {expandedNote.relatedQuestionNumber && (
                  <button
                    onClick={() => {
                      const qNum = expandedNote.relatedQuestionNumber!;
                      setExpandedNote(null);
                      onOpenQuestion(qNum);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#0E4D64] text-white text-xs font-semibold hover:bg-[#0B3B4E] flex items-center gap-1.5"
                  >
                    Abrir Q{expandedNote.relatedQuestionNumber} no Laboratório
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                onClick={() => setExpandedNote(null)}
                className="px-4 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
