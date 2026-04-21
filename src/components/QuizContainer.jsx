import { useEffect, useMemo, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiCheck, FiClock, FiGrid, FiList } from 'react-icons/fi';
import { useQuiz } from '../hooks/useQuiz.js';
import ProgressBar from './ProgressBar.jsx';
import QuestionDisplay from './QuestionDisplay.jsx';

export default function QuizContainer() {
  const { state, dispatch, submitQuiz } = useQuiz();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const answeredCount = Object.keys(state.answers).length;
  const completion = state.questions.length ? (answeredCount / state.questions.length) * 100 : 0;
  const elapsedSeconds = Math.floor((now - state.startedAt) / 1000);
  const remainingSeconds = Math.max(state.timeLimitMinutes * 60 - elapsedSeconds, 0);

  useEffect(() => {
    if (state.screen === 'quiz' && state.startedAt && remainingSeconds === 0) {
      submitQuiz();
    }
  }, [remainingSeconds, state.screen, state.startedAt, submitQuiz]);

  const weekProgress = useMemo(() => {
    return state.questions.reduce((summary, question) => {
      const row = summary[question.week] ?? { total: 0, answered: 0 };
      row.total += 1;
      if (state.answers[question.id]) row.answered += 1;
      summary[question.week] = row;
      return summary;
    }, {});
  }, [state.answers, state.questions]);

  const submitWithValidation = () => {
    const unanswered = state.questions.length - answeredCount;
    if (unanswered > 0) {
      const confirmed = window.confirm(`${unanswered} question(s) are unanswered. Submit anyway?`);
      if (!confirmed) return;
    }
    submitQuiz();
  };

  const currentQuestion = state.questions[state.currentIndex];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-6">
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-4 rounded-[1.75rem] border border-white/60 bg-white/85 p-5 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/85 lg:sticky lg:top-5 lg:self-start">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-lagoon-600 dark:text-lagoon-100">In Progress</p>
            <h1 className="mt-2 font-display text-2xl font-black text-slate-950 dark:text-white">{state.quizTitle}</h1>
          </div>
          <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
            <p className="flex items-center gap-2 font-black text-slate-950 dark:text-white">
              <FiClock /> {formatTime(remainingSeconds)}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Auto-submits when time ends</p>
          </div>
          <ProgressBar value={completion} label="Completion" />
          <div className="grid grid-cols-5 gap-2 lg:grid-cols-4">
            {state.questions.map((question, index) => (
              <button
                key={`${question.id}-${index}`}
                className={`question-dot ${index === state.currentIndex ? 'question-dot-current' : ''} ${
                  state.answers[question.id] ? 'question-dot-answered' : ''
                } ${state.markedForReview[question.id] ? 'question-dot-review' : ''}`}
                onClick={() => dispatch({ type: 'GO_TO', payload: index })}
                aria-label={`Go to question ${index + 1}`}
                type="button"
              >
                {index + 1}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-black text-slate-600 dark:text-slate-300">Week progress</p>
            {Object.entries(weekProgress).map(([week, row]) => (
              <div key={week} className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-2 text-sm font-bold dark:bg-slate-800">
                <span>Week {week}</span>
                <span>{row.answered}/{row.total}</span>
              </div>
            ))}
          </div>
        </aside>

        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.75rem] border border-white/60 bg-white/85 p-4 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/85">
            <div className="flex gap-2">
              <button
                className={`secondary-button ${state.viewMode === 'single' ? 'secondary-active' : ''}`}
                onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: 'single' })}
                type="button"
              >
                <FiList /> One at a time
              </button>
              <button
                className={`secondary-button ${state.viewMode === 'all' ? 'secondary-active' : ''}`}
                onClick={() => dispatch({ type: 'SET_VIEW_MODE', payload: 'all' })}
                type="button"
              >
                <FiGrid /> All questions
              </button>
            </div>
            <button className="danger-button" onClick={submitWithValidation} type="button">
              <FiCheck /> Submit Quiz
            </button>
          </div>

          {state.viewMode === 'single' ? (
            <>
              <QuestionDisplay question={currentQuestion} index={state.currentIndex} total={state.questions.length} />
              <div className="flex items-center justify-between gap-3">
                <button className="secondary-button" onClick={() => dispatch({ type: 'PREVIOUS' })} disabled={state.currentIndex === 0}>
                  <FiArrowLeft /> Previous
                </button>
                {state.currentIndex === state.questions.length - 1 ? (
                  <button className="primary-button w-auto" onClick={submitWithValidation}>
                    <FiCheck /> Submit Quiz
                  </button>
                ) : (
                  <button className="primary-button w-auto" onClick={() => dispatch({ type: 'NEXT' })}>
                    Next <FiArrowRight />
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {state.questions.map((question, index) => (
                <QuestionDisplay key={`${question.id}-${index}`} question={question} index={index} total={state.questions.length} compact />
              ))}
              <button className="danger-button ml-auto" onClick={submitWithValidation} type="button">
                <FiCheck /> Submit Quiz
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}
