import { createContext, createElement, useContext, useMemo, useReducer } from 'react';
import { allQuestions, getQuestionsByWeeks } from '../data/questions.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const QuizContext = createContext(null);

const initialState = {
  screen: 'selection',
  quizTitle: '',
  quizType: '',
  selectedWeeks: [],
  questions: [],
  currentIndex: 0,
  answers: {},
  markedForReview: {},
  viewMode: 'single',
  timeLimitMinutes: 0,
  startedAt: null,
  submittedAt: null,
  result: null,
};

function shuffleQuestions(items) {
  return [...items]
    .map((item) => ({ item, sort: crypto.getRandomValues(new Uint32Array(1))[0] }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function calculateResult(questions, answers) {
  const total = questions.length;
  const correct = questions.filter((question) => answers[question.id] === question.correctAnswer).length;
  const unanswered = questions.filter((question) => !answers[question.id]).length;
  const percentage = total ? Math.round((correct / total) * 100) : 0;
  const byWeek = questions.reduce((summary, question) => {
    const existing = summary[question.week] ?? { week: question.week, total: 0, correct: 0, unanswered: 0 };
    existing.total += 1;
    if (answers[question.id] === question.correctAnswer) existing.correct += 1;
    if (!answers[question.id]) existing.unanswered += 1;
    summary[question.week] = existing;
    return summary;
  }, {});

  return {
    total,
    correct,
    incorrect: total - correct - unanswered,
    unanswered,
    percentage,
    passed: percentage >= 60,
    byWeek: Object.values(byWeek).sort((a, b) => a.week - b.week),
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'PREPARE_QUIZ':
      return {
        ...initialState,
        screen: 'intro',
        quizTitle: action.payload.quizTitle,
        quizType: action.payload.quizType,
        selectedWeeks: action.payload.selectedWeeks,
        questions: action.payload.questions,
        timeLimitMinutes: action.payload.timeLimitMinutes,
      };
    case 'START_QUIZ':
      return { ...state, screen: 'quiz', startedAt: Date.now() };
    case 'ANSWER':
      return {
        ...state,
        answers: { ...state.answers, [action.payload.questionId]: action.payload.answer },
      };
    case 'GO_TO':
      return {
        ...state,
        currentIndex: Math.min(Math.max(action.payload, 0), state.questions.length - 1),
      };
    case 'NEXT':
      return { ...state, currentIndex: Math.min(state.currentIndex + 1, state.questions.length - 1) };
    case 'PREVIOUS':
      return { ...state, currentIndex: Math.max(state.currentIndex - 1, 0) };
    case 'TOGGLE_REVIEW':
      return {
        ...state,
        markedForReview: {
          ...state.markedForReview,
          [action.payload]: !state.markedForReview[action.payload],
        },
      };
    case 'SET_VIEW_MODE':
      return { ...state, viewMode: action.payload };
    case 'SET_TIME_LIMIT':
      return { ...state, timeLimitMinutes: action.payload };
    case 'SHOW_LEARN':
      return { ...state, screen: 'learn' };
    case 'SUBMIT':
      return {
        ...state,
        screen: 'results',
        submittedAt: Date.now(),
        result: calculateResult(state.questions, state.answers),
      };
    case 'SHOW_REVIEW':
      return { ...state, screen: 'review' };
    case 'SHOW_RESULTS':
      return { ...state, screen: 'results' };
    case 'RETAKE':
      return {
        ...state,
        screen: 'intro',
        currentIndex: 0,
        answers: {},
        markedForReview: {},
        startedAt: null,
        submittedAt: null,
        result: null,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function QuizProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [attempts, setAttempts] = useLocalStorage('nptel-esd-attempts', []);
  const [bookmarks, setBookmarks] = useLocalStorage('nptel-esd-bookmarks', {});
  const [theme, setTheme] = useLocalStorage('nptel-esd-theme-v2', 'dark');

  const stats = useMemo(() => {
    const bestPercentage = attempts.reduce((best, attempt) => Math.max(best, attempt.percentage), 0);
    const weekStats = attempts.reduce((summary, attempt) => {
      attempt.byWeek.forEach((week) => {
        const row = summary[week.week] ?? { attempts: 0, correct: 0, total: 0 };
        row.attempts += 1;
        row.correct += week.correct;
        row.total += week.total;
        summary[week.week] = row;
      });
      return summary;
    }, {});
    return { attemptsCount: attempts.length, bestPercentage, weekStats };
  }, [attempts]);

  const prepareQuiz = ({ quizTitle, quizType, weeks, randomize = false }) => {
    const baseQuestions = quizType === 'complete' ? allQuestions : getQuestionsByWeeks(weeks);
    const questions = randomize ? shuffleQuestions(baseQuestions) : baseQuestions;
    const defaultTimeLimit = quizType === 'complete' ? 30 : Math.min(Math.max(questions.length, 5), 30);
    dispatch({
      type: 'PREPARE_QUIZ',
      payload: {
        quizTitle,
        quizType,
        selectedWeeks: weeks,
        questions,
        timeLimitMinutes: defaultTimeLimit,
      },
    });
  };

  const submitQuiz = () => {
    const result = calculateResult(state.questions, state.answers);
    setAttempts((current) => [
      {
        id: Date.now(),
        title: state.quizTitle,
        quizType: state.quizType,
        weeks: state.selectedWeeks,
        total: result.total,
        correct: result.correct,
        percentage: result.percentage,
        passed: result.passed,
        byWeek: result.byWeek,
        createdAt: new Date().toISOString(),
      },
      ...current,
    ].slice(0, 50));
    dispatch({ type: 'SUBMIT' });
  };

  const toggleBookmark = (questionId) => {
    setBookmarks((current) => ({ ...current, [questionId]: !current[questionId] }));
  };

  const value = {
    state,
    attempts,
    bookmarks,
    stats,
    theme,
    prepareQuiz,
    submitQuiz,
    toggleBookmark,
    setTheme,
    dispatch,
  };

  return createElement(QuizContext.Provider, { value }, children);
}

export function useQuizContext() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuizContext must be used inside QuizProvider');
  }
  return context;
}
