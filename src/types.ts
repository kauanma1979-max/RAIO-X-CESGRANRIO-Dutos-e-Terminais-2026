export type TabId =
  | 'overview'
  | 'comparison'
  | 'syllabus'
  | 'library'
  | 'notes'
  | 'lab'
  | 'simulator'
  | 'generator'
  | 'exam_analysis'
  | 'review'
  | 'performance';

export type NucleusId =
  | 'quimica'
  | 'mecanica_resmat'
  | 'fluidos'
  | 'instrumentacao'
  | 'termodinamica'
  | 'eletricidade'
  | 'equipamentos'
  | 'sms';

export type EpistemicCategory =
  | 'Fato documental'
  | 'Interpretação pedagógica'
  | 'Hipótese explicativa'
  | 'Recomendação de estudo';

export type CognitiveProfile = 'direta' | 'contextualizada' | 'integrada';

export type TopicPriority = 'alta' | 'media' | 'complementacao';

export type TopicStatus =
  | 'nao_iniciado'
  | 'em_aprendizagem'
  | 'precisa_revisar'
  | 'em_consolidacao'
  | 'dominado';

export type SkillKey =
  | 'conhecimentoTeorico'
  | 'interpretacaoEnunciados'
  | 'identificacaoDados'
  | 'aplicacaoFormulas'
  | 'raciocinioMultiEtapas'
  | 'diagnosticoOperacional'
  | 'analiseAlternativas';

export interface StatementSegment {
  label: 'Contexto' | 'Dados Numéricos' | 'Condições Operacionais' | 'Palavra-Chave' | 'Núcleo da Pergunta';
  text: string;
  colorClass: string;
}

export interface OfficialQuestion2026 {
  number: number; // 21..60
  nucleus: NucleusId;
  topicId: string;
  title: string;
  cognitiveProfile: CognitiveProfile;
  statement: string;
  givenData?: string;
  visualType?: 'roldanas' | 'pistao' | 'rampa' | 'cabos' | 'viga' | 'carnot' | 'pv' | 'none';
  alternatives: string[];
  correctIndex: number; // 0..4
  operationalContext: string;
  importantData: string[];
  knowledgeTested: string;
  formulaOrConcept: string;
  stepByStep: string[];
  distractorAnalysis: string[];
  statementSegments: StatementSegment[];
  documentaryNote?: string;
}

export interface NucleusMeta {
  id: NucleusId;
  name: string;
  shortName: string;
  color: string;
  questions2026: number[];
  summary2023: string;
  summary2026: string;
  statementDifference: string;
  requiredKnowledge: string;
  requiredReasoning: string;
  exampleComparison: string;
  whatToLearn: string;
}

export interface SyllabusTopic {
  id: string;
  code: string;
  name: string;
  nucleus: NucleusId;
  description: string;
  subtopics: string[];
  editalType: 'expresso' | 'correlato';
  relation2023: string;
  relation2026: string;
  relatedQuestions2026: number[];
  prerequisites: string[];
  formulas: { formula: string; meaning: string }[];
  priority: TopicPriority;
}

export type VisualizerId =
  | 'pump_npsh'
  | 'pipe_losses'
  | 'control_loop'
  | 'thermo_carnot'
  | 'beam_stress'
  | 'chem_stoich'
  | 'electric_em'
  | 'sms_compat';

export interface ProgressiveQuestion {
  id: string;
  level: 'basico' | 'intermediario' | 'avancado';
  stem: string;
  alternatives: string[];
  correctIndex: number;
  explanation: string;
  skills: SkillKey[];
}

export interface KnowledgeModule {
  id: string;
  nucleus: NucleusId;
  title: string;
  subtitle: string;
  visualizerId: VisualizerId;
  fundamentals: {
    heading: string;
    body: string;
    keyTakeaway: string;
  }[];
  practicalApplications: {
    scenario: string;
    equipment: string;
    explanation: string;
  }[];
  cesgranrioExamples: {
    year: '2023' | '2026';
    reference: string;
    description: string;
    cognitiveDemand: string;
  }[];
  attentionPoints: {
    trap: string;
    whyItHappens: string;
    howToAvoid: string;
  }[];
  formulas: {
    name: string;
    expression: string;
    units: string;
    variables: string;
    workedExample: string;
  }[];
  trainingQuestions: ProgressiveQuestion[];
}

export type StickyColor =
  | 'amarelo'
  | 'vermelho'
  | 'verde'
  | 'azul'
  | 'roxo'
  | 'laranja';

export interface StickyNote {
  id: string;
  type: StickyColor;
  nucleus: NucleusId;
  subject: string;
  title: string;
  summary: string;
  fullExplanation: string;
  distractorExplanation?: string;
  relatedQuestionNumber?: number;
  isSpecialTrap?: boolean;
}

export interface SimulatorQuestion {
  id: string;
  mode: '2023' | '2026' | 'evolutivo';
  evolutionStage?: 1 | 2 | 3;
  nucleus: NucleusId;
  topicId: string;
  difficulty: 'Básico' | 'Intermediário' | 'Avançado';
  skillEvaluated: string;
  skills: SkillKey[];
  stem: string;
  alternatives: string[];
  correctIndex: number;
  commentedSolution: string[];
  alternativeAnalysis: string[];
  trapUsed: string;
  knowledgeToReview: string;
}

export interface AnswerRecord {
  id: string;
  questionId: string;
  source: 'simulador' | 'modulo' | 'laboratorio' | 'gerador';
  mode?: '2023' | '2026' | 'evolutivo';
  nucleus: NucleusId;
  topicId: string;
  selectedIndex: number;
  correct: boolean;
  skills: SkillKey[];
  timestamp: number;
}

export type ReviewInterval = '24h' | '7d' | '15d' | '30d';

export interface TopicReviewState {
  status: TopicStatus;
  interval: ReviewInterval;
  nextReviewAt: number;
  lastReviewedAt?: number;
  manualOverride?: boolean;
}

export interface UserNoteState {
  studied: boolean;
  favorited: boolean;
  flaggedForReview: boolean;
  personalText: string;
}

export interface CustomOrangeNote {
  id: string;
  nucleus: NucleusId;
  subject: string;
  title: string;
  summary: string;
  fullExplanation: string;
  relatedQuestionId?: string;
  createdAt: number;
}

export interface GeneratedMasterQuestion {
  id: string;
  nucleus: NucleusId;
  discipline: string;
  subject: string;
  subsubject: string;
  difficulty: 'intermediária' | 'difícil' | 'muito difícil';
  modelUsed: string;
  mainSkill: string;
  skills: SkillKey[];
  statement: string;
  alternatives: string[];
  correctIndex: number;
  technicalJustification: string;
  stepByStepResolution: string[];
  distractorReasons: string[];
  centralConcept: string;
  relatedConcepts: string[];
  syllabusReference: string;
  reasoningType: string;
  approximateWordCount: number;
  trapUsed: string;
  auditSummary: string;
  createdAt: number;
}

export type ExamDiscipline60 = 'Português' | 'Matemática' | 'Conhecimentos Específicos';

export type ExamChargingMechanism =
  | 'Reconhecimento de conceitos'
  | 'Aplicação direta de fórmulas'
  | 'Interpretação de diagramas'
  | 'Raciocínio em várias etapas'
  | 'Tomada de decisão operacional';

export interface ExamQuestionAnalysis {
  number: number; // 1..60
  discipline: ExamDiscipline60;
  specificNucleus?: NucleusId;
  subject: string;
  subsubject: string;
  estimatedDifficulty: 'Básica' | 'Intermediária' | 'Difícil' | 'Muito difícil';
  chargingType: ExamChargingMechanism;
  statement: string;
  referenceText?: string;
  givenData?: string;
  alternatives: string[];
  referenceAnswerIndex: number; // 0..4 (resolução técnica de referência)
  // 12 campos exigidos na Seção 3.4:
  centralConcept: string;
  whatBancaDemands: string;
  resolutionMethod: string;
  applicableFormula: string;
  stepByStep: string[];
  technicalInterpretation: string;
  trap: string;
  commonError: string;
  crossTopicRelations: string;
  studyStrategy: string;
  consistencyFlag?: string;
  visualType?: OfficialQuestion2026['visualType'];
}

export interface ExamQuestionUserState {
  analyzed: boolean;
  studied: boolean;
  favorited: boolean;
  flaggedForReview: boolean;
  reviewStatus: 'nao_iniciado' | 'em_estudo' | 'revisar' | 'dominado';
  personalNote: string;
}

export interface CompletedSimuladoRecord {
  id: string;
  title: string;
  createdAt: number;
  questionIds: string[];
  selectedAnswers: Record<string, number>;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
}

export interface UserProgress {
  answers: AnswerRecord[];
  topicStates: Record<string, TopicReviewState>;
  noteStates: Record<string, UserNoteState>;
  customOrangeNotes: CustomOrangeNote[];
  completedModuleSteps: Record<string, boolean>;
  generatedQuestions?: GeneratedMasterQuestion[];
  examQuestionStates?: Record<number, ExamQuestionUserState>;
  completedSimulados?: CompletedSimuladoRecord[];
}
