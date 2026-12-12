import { useState, useEffect, useCallback } from 'react';
import {
  AnswerRecord,
  CompletedSimuladoRecord,
  CustomOrangeNote,
  ExamQuestionUserState,
  NucleusId,
  ReviewInterval,
  SkillKey,
  TopicReviewState,
  TopicStatus,
  UserNoteState,
  UserProgress,
} from '../types';
import { SYLLABUS_TOPICS } from '../data/nucleiAndSyllabus';

const STORAGE_KEY = 'raiox_cesgranrio_dutos_v1';

const INTERVAL_MS: Record<ReviewInterval, number> = {
  '24h': 24 * 60 * 60 * 1000,
  '7d': 7 * 24 * 60 * 60 * 1000,
  '15d': 15 * 24 * 60 * 60 * 1000,
  '30d': 30 * 24 * 60 * 60 * 1000,
};

function createInitialProgress(): UserProgress {
  const topicStates: Record<string, TopicReviewState> = {};
  for (const t of SYLLABUS_TOPICS) {
    topicStates[t.id] = {
      status: 'nao_iniciado',
      interval: '24h',
      nextReviewAt: 0,
    };
  }
  return {
    answers: [],
    topicStates,
    noteStates: {},
    customOrangeNotes: [],
    completedModuleSteps: {},
    generatedQuestions: [],
    examQuestionStates: {},
    completedSimulados: [],
  };
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialProgress();
      const parsed = JSON.parse(raw) as UserProgress;
      const base = createInitialProgress();
      return {
        ...base,
        ...parsed,
        topicStates: { ...base.topicStates, ...(parsed.topicStates || {}) },
      };
    } catch {
      return createInitialProgress();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const recordAnswer = useCallback(
    (payload: {
      questionId: string;
      source: AnswerRecord['source'];
      mode?: AnswerRecord['mode'];
      nucleus: NucleusId;
      topicId: string;
      selectedIndex: number;
      correct: boolean;
      skills: SkillKey[];
      errorSummaryIfWrong?: { title: string; summary: string; fullExplanation: string };
    }) => {
      const now = Date.now();
      const entry: AnswerRecord = {
        id: `${payload.questionId}_${now}`,
        questionId: payload.questionId,
        source: payload.source,
        mode: payload.mode,
        nucleus: payload.nucleus,
        topicId: payload.topicId,
        selectedIndex: payload.selectedIndex,
        correct: payload.correct,
        skills: payload.skills,
        timestamp: now,
      };

      setProgress((prev) => {
        const nextAnswers = [...prev.answers, entry];
        const topicHistory = nextAnswers.filter((a) => a.topicId === payload.topicId);
        const recent = topicHistory.slice(-3);
        const correctCount = topicHistory.filter((a) => a.correct).length;
        const wrongCount = topicHistory.filter((a) => !a.correct).length;

        const currentTopic = prev.topicStates[payload.topicId] || {
          status: 'nao_iniciado' as TopicStatus,
          interval: '24h' as ReviewInterval,
          nextReviewAt: 0,
        };

        let nextStatus: TopicStatus = currentTopic.status;
        let nextInterval: ReviewInterval = currentTopic.interval;

        if (!currentTopic.manualOverride) {
          if (!payload.correct) {
            nextStatus = wrongCount >= 2 ? 'precisa_revisar' : 'em_aprendizagem';
            nextInterval = '24h';
          } else {
            const streak = recent.every((a) => a.correct) ? recent.length : 1;
            if (streak >= 3 && correctCount >= 3) {
              nextStatus = 'dominado';
              nextInterval = '30d';
            } else if (streak >= 2) {
              nextStatus = 'em_consolidacao';
              nextInterval = currentTopic.interval === '7d' ? '15d' : '7d';
            } else {
              nextStatus = 'em_aprendizagem';
              nextInterval = '24h';
            }
          }
        }

        const nextOrangeNotes = [...prev.customOrangeNotes];
        if (!payload.correct && payload.errorSummaryIfWrong) {
          const alreadyExists = nextOrangeNotes.some(
            (n) => n.relatedQuestionId === payload.questionId
          );
          if (!alreadyExists) {
            nextOrangeNotes.unshift({
              id: `orange_${now}`,
              nucleus: payload.nucleus,
              subject: payload.topicId,
              title: payload.errorSummaryIfWrong.title,
              summary: payload.errorSummaryIfWrong.summary,
              fullExplanation: payload.errorSummaryIfWrong.fullExplanation,
              relatedQuestionId: payload.questionId,
              createdAt: now,
            });
          }
        }

        return {
          ...prev,
          answers: nextAnswers,
          customOrangeNotes: nextOrangeNotes,
          topicStates: {
            ...prev.topicStates,
            [payload.topicId]: {
              ...currentTopic,
              status: nextStatus,
              interval: nextInterval,
              lastReviewedAt: now,
              nextReviewAt: now + INTERVAL_MS[nextInterval],
            },
          },
        };
      });
    },
    []
  );

  const updateTopicReview = useCallback(
    (topicId: string, patch: Partial<TopicReviewState>) => {
      const now = Date.now();
      setProgress((prev) => {
        const cur = prev.topicStates[topicId] || {
          status: 'nao_iniciado' as TopicStatus,
          interval: '24h' as ReviewInterval,
          nextReviewAt: 0,
        };
        const interval = patch.interval ?? cur.interval;
        return {
          ...prev,
          topicStates: {
            ...prev.topicStates,
            [topicId]: {
              ...cur,
              ...patch,
              manualOverride: true,
              lastReviewedAt: now,
              nextReviewAt: patch.interval ? now + INTERVAL_MS[interval] : cur.nextReviewAt,
            },
          },
        };
      });
    },
    []
  );

  const updateNoteState = useCallback((noteId: string, patch: Partial<UserNoteState>) => {
    setProgress((prev) => {
      const cur = prev.noteStates[noteId] || {
        studied: false,
        favorited: false,
        flaggedForReview: false,
        personalText: '',
      };
      return {
        ...prev,
        noteStates: {
          ...prev.noteStates,
          [noteId]: { ...cur, ...patch },
        },
      };
    });
  }, []);

  const addCustomOrangeNote = useCallback(
    (note: Omit<CustomOrangeNote, 'id' | 'createdAt'>) => {
      const now = Date.now();
      setProgress((prev) => ({
        ...prev,
        customOrangeNotes: [
          { ...note, id: `orange_manual_${now}`, createdAt: now },
          ...prev.customOrangeNotes,
        ],
      }));
    },
    []
  );

  const deleteCustomOrangeNote = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      customOrangeNotes: prev.customOrangeNotes.filter((n) => n.id !== id),
    }));
  }, []);

  const toggleModuleStep = useCallback((stepKey: string) => {
    setProgress((prev) => ({
      ...prev,
      completedModuleSteps: {
        ...prev.completedModuleSteps,
        [stepKey]: !prev.completedModuleSteps[stepKey],
      },
    }));
  }, []);

  const addGeneratedQuestions = useCallback(
    (questions: NonNullable<UserProgress['generatedQuestions']>) => {
      setProgress((prev) => ({
        ...prev,
        generatedQuestions: [...questions, ...(prev.generatedQuestions || [])],
      }));
    },
    []
  );

  const deleteGeneratedQuestion = useCallback((id: string) => {
    setProgress((prev) => ({
      ...prev,
      generatedQuestions: (prev.generatedQuestions || []).filter((q) => q.id !== id),
    }));
  }, []);

  const updateExamQuestionState = useCallback(
    (questionNumber: number, patch: Partial<ExamQuestionUserState>) => {
      setProgress((prev) => {
        const current = (prev.examQuestionStates || {})[questionNumber] || {
          analyzed: false,
          studied: false,
          favorited: false,
          flaggedForReview: false,
          reviewStatus: 'nao_iniciado' as const,
          personalNote: '',
        };
        return {
          ...prev,
          examQuestionStates: {
            ...(prev.examQuestionStates || {}),
            [questionNumber]: { ...current, ...patch },
          },
        };
      });
    },
    []
  );

  const addCompletedSimulado = useCallback((record: CompletedSimuladoRecord) => {
    setProgress((prev) => ({
      ...prev,
      completedSimulados: [record, ...(prev.completedSimulados || [])],
    }));
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress(fresh);
  }, []);

  return {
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
  };
}
