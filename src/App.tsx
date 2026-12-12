import React, { useState } from 'react';
import { motion } from 'motion/react';
import { NucleusId, TabId } from './types';
import { useStudyProgress } from './hooks/useStudyProgress';
import { OverviewTab } from './components/tabs/OverviewTab';
import { ComparisonTab } from './components/tabs/ComparisonTab';
import { SyllabusMapTab } from './components/tabs/SyllabusMapTab';
import { LibraryTab } from './components/tabs/LibraryTab';
import { StickyNotesTab } from './components/tabs/StickyNotesTab';
import { QuestionLabTab } from './components/tabs/QuestionLabTab';
import { SimulatorTab } from './components/tabs/SimulatorTab';
import { GeneratorTab } from './components/tabs/GeneratorTab';
import { SmartReviewTab } from './components/tabs/SmartReviewTab';
import { PerformanceTab } from './components/tabs/PerformanceTab';
import { ExamAnalysisTab } from './components/tabs/ExamAnalysisTab';
import {
  ArrowRightLeft,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Clock,
  FileSearch,
  LayoutDashboard,
  Map,
  Microscope,
  Sparkles,
  StickyNote,
} from 'lucide-react';

interface NavItem {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}

const ALL_TABS: NavItem[] = [
  { id: 'overview', label: 'Visão Geral', shortLabel: 'Visão Geral', icon: LayoutDashboard },
  { id: 'exam_analysis', label: 'Análise da Prova', shortLabel: 'Análise Prova', icon: FileSearch },
  { id: 'comparison', label: 'O que mudou 2023 × 2026', shortLabel: '2023 × 2026', icon: ArrowRightLeft },
  { id: 'syllabus', label: 'Mapa do Edital', shortLabel: 'Edital', icon: Map },
  { id: 'library', label: 'Biblioteca de Conhecimentos', shortLabel: 'Biblioteca', icon: BookOpen },
  { id: 'notes', label: 'Caderno Visual — Sticky Notes', shortLabel: 'Sticky Notes', icon: StickyNote },
  { id: 'lab', label: 'Laboratório de Questões', shortLabel: 'Laboratório', icon: Microscope },
  { id: 'simulator', label: 'Simulador CESGRANRIO', shortLabel: 'Simulador', icon: ClipboardCheck },
  { id: 'generator', label: 'Gerador 2026 (Prompt Mestre)', shortLabel: 'Gerador 2026', icon: Sparkles },
  { id: 'review', label: 'Revisão Inteligente', shortLabel: 'Revisão', icon: Clock },
  { id: 'performance', label: 'Meu Desempenho', shortLabel: 'Desempenho', icon: BarChart3 },
];

const TOP_LINKS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Visão Geral' },
  { id: 'exam_analysis', label: 'Análise da Prova' },
  { id: 'library', label: 'Biblioteca' },
  { id: 'simulator', label: 'Simulador' },
  { id: 'generator', label: 'Gerador 2026' },
  { id: 'performance', label: 'Desempenho' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [selectedNucleus, setSelectedNucleus] = useState<NucleusId>('equipamentos');
  const [selectedQuestionNumber, setSelectedQuestionNumber] = useState<number>(60);

  const {
    progress,
    recordAnswer,
    updateTopicReview,
    updateNoteState,
    addCustomOrangeNote,
    deleteCustomOrangeNote,
    toggleModuleStep,
    addGeneratedQuestions,
    deleteGeneratedQuestion,
    updateExamQuestionState,
    addCompletedSimulado,
    resetProgress,
  } = useStudyProgress();

  const handleOpenLibraryModule = (nucleus: NucleusId) => {
    setSelectedNucleus(nucleus);
    setActiveTab('library');
  };

  const handleOpenLabQuestion = (questionNumber: number) => {
    setSelectedQuestionNumber(questionNumber);
    setActiveTab('lab');
  };

  const answeredCount = progress.answers.length;

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#1E293B] flex flex-col">
      {/* 3-Zone Top Header Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => setActiveTab('overview')}
          className="text-left whitespace-nowrap shrink-0 flex items-center gap-3"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0B192C] text-sky-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
            RX
          </span>
          <span className="font-display font-bold text-base tracking-tight text-[#0B192C] whitespace-nowrap">
            RAIO-X CESGRANRIO
          </span>
        </button>

        {/* Zone 2: Concise Top Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Atalhos principais">
          {TOP_LINKS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                  active
                    ? 'text-[#0E4D64] border-[#0E4D64]'
                    : 'text-slate-600 border-transparent hover:text-[#0B192C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action CTA */}
        <button
          onClick={() => setActiveTab('lab')}
          className="px-4 py-2 bg-[#0E4D64] hover:bg-[#0B3B4E] text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
        >
          <Microscope className="w-3.5 h-3.5" />
          <span>Laboratório de Questões</span>
        </button>
      </header>

      {/* Mobile & Tablet Horizontal Tab Strip */}
      <div className="lg:hidden bg-[#0B192C] text-white border-b border-slate-800 px-3 py-2 overflow-x-auto">
        <div className="flex items-center gap-1.5 min-w-max">
          {ALL_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0E4D64] text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workspace: Sidebar Rail + Content */}
      <div className="flex-1 flex">
        {/* Desktop Sidebar Rail */}
        <aside className="hidden lg:flex lg:w-68 lg:shrink-0 flex-col justify-between bg-[#0B192C] text-slate-200 p-4 border-r border-slate-800">
          <div className="space-y-6">
            <div className="px-2 pt-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-sky-300">
                Dutos e Terminais
              </div>
              <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                Da teoria à aplicação operacional · Q21 a Q60
              </div>
            </div>

            <nav className="space-y-1" aria-label="Navegação da plataforma">
              {ALL_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center gap-3 transition-colors ${
                      active
                        ? 'bg-[#0E4D64] text-white shadow-sm'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-sky-200' : 'text-slate-400'}`} />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-3.5 space-y-1.5 text-xs">
            <div className="font-semibold text-white">Escopo da Análise</div>
            <p className="text-slate-400 leading-relaxed">
              Exclusivo para Conhecimentos Específicos (2023.1 e 2026.3). Fatos documentais separados de interpretações pedagógicas.
            </p>
            <div className="pt-1 text-[11px] font-mono text-sky-300 tabular-nums">
              Respostas registradas: {answeredCount}
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1440px] mx-auto w-full">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {activeTab === 'overview' && <OverviewTab onNavigate={setActiveTab} />}
            {activeTab === 'exam_analysis' && (
              <ExamAnalysisTab
                answers={progress.answers}
                generatedQuestions={progress.generatedQuestions || []}
                examQuestionStates={progress.examQuestionStates || {}}
                completedSimulados={progress.completedSimulados || []}
                onUpdateExamQuestionState={updateExamQuestionState}
                onAddGeneratedQuestions={addGeneratedQuestions}
                onDeleteGeneratedQuestion={deleteGeneratedQuestion}
                onRecordAnswer={recordAnswer}
                onSaveSimulado={addCompletedSimulado}
              />
            )}
            {activeTab === 'comparison' && <ComparisonTab />}
            {activeTab === 'syllabus' && (
              <SyllabusMapTab
                topicStates={progress.topicStates}
                onUpdateStatus={(topicId, status) => updateTopicReview(topicId, { status })}
                onOpenModule={handleOpenLibraryModule}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'library' && (
              <LibraryTab
                selectedNucleus={selectedNucleus}
                onSelectNucleus={setSelectedNucleus}
                completedSteps={progress.completedModuleSteps}
                onToggleStep={toggleModuleStep}
                onRecordAnswer={recordAnswer}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'notes' && (
              <StickyNotesTab
                noteStates={progress.noteStates}
                customOrangeNotes={progress.customOrangeNotes}
                onUpdateNote={updateNoteState}
                onAddOrangeNote={addCustomOrangeNote}
                onDeleteOrangeNote={deleteCustomOrangeNote}
                onOpenQuestion={handleOpenLabQuestion}
              />
            )}
            {activeTab === 'lab' && (
              <QuestionLabTab
                selectedQuestionNumber={selectedQuestionNumber}
                onSelectQuestionNumber={setSelectedQuestionNumber}
                onRecordAnswer={recordAnswer}
              />
            )}
            {activeTab === 'simulator' && (
              <SimulatorTab
                onRecordAnswer={recordAnswer}
                onNavigate={setActiveTab}
                onOpenLibrary={handleOpenLibraryModule}
              />
            )}
            {activeTab === 'generator' && (
              <GeneratorTab
                generatedQuestions={progress.generatedQuestions || []}
                onAddQuestions={addGeneratedQuestions}
                onDeleteQuestion={deleteGeneratedQuestion}
                onRecordAnswer={recordAnswer}
                onOpenLibrary={handleOpenLibraryModule}
                onNavigate={setActiveTab}
              />
            )}
            {activeTab === 'review' && (
              <SmartReviewTab
                topicStates={progress.topicStates}
                answers={progress.answers}
                onUpdateTopicReview={updateTopicReview}
                onOpenLibrary={handleOpenLibraryModule}
              />
            )}
            {activeTab === 'performance' && (
              <PerformanceTab
                answers={progress.answers}
                topicStates={progress.topicStates}
                onResetProgress={resetProgress}
                onNavigate={setActiveTab}
                onOpenLibrary={handleOpenLibraryModule}
              />
            )}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
