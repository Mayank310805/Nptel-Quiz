import { useMemo, useState } from 'react';
import { FiArrowLeft, FiCheckCircle, FiHome, FiPrinter, FiXCircle } from 'react-icons/fi';
import { useQuiz } from '../hooks/useQuiz.js';

const filters = ['All', 'Correct', 'Incorrect', 'Unanswered'];

export default function ReviewAnswers() {
  const { state, dispatch } = useQuiz();
  const [filter, setFilter] = useState('All');

  const reviewedQuestions = useMemo(() => {
    return state.questions.filter((question) => {
      const answer = state.answers[question.id];
      const isCorrect = answer === question.correctAnswer;
      if (filter === 'Correct') return isCorrect;
      if (filter === 'Incorrect') return answer && !isCorrect;
      if (filter === 'Unanswered') return !answer;
      return true;
    });
  }, [filter, state.answers, state.questions]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 print-area">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 no-print">
        <button className="secondary-button" onClick={() => dispatch({ type: 'SHOW_RESULTS' })}>
          <FiArrowLeft /> Back to Results
        </button>
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              className={`secondary-button ${filter === item ? 'secondary-active' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
          <button className="secondary-button" onClick={() => window.print()}>
            <FiPrinter /> Print Review
          </button>
          <button className="secondary-button" onClick={() => dispatch({ type: 'RESET' })}>
            <FiHome /> Home
          </button>
        </div>
      </div>

      <section className="rounded-[2rem] border border-white/60 bg-white/90 p-6 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-lagoon-600 dark:text-lagoon-100">Answer Review</p>
        <h1 className="mt-2 font-display text-4xl font-black text-slate-950 dark:text-white">{state.quizTitle}</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Showing {reviewedQuestions.length} of {state.questions.length} questions.
        </p>

        <div className="mt-6 space-y-5">
          {reviewedQuestions.map((question, index) => {
            const answer = state.answers[question.id];
            const isCorrect = answer === question.correctAnswer;
            const status = !answer ? 'Unanswered' : isCorrect ? 'Correct' : 'Incorrect';
            return (
              <article key={`${question.id}-${index}`} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950/40">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                      Week {question.week} / {question.category}
                    </p>
                    <h2 className="mt-2 text-xl font-black leading-8 text-slate-950 dark:text-white">{question.question}</h2>
                  </div>
                  <span className={`status-pill ${status.toLowerCase()}`}>
                    {isCorrect ? <FiCheckCircle /> : <FiXCircle />} {status}
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {Object.entries(question.options).map(([key, option]) => {
                    const correct = key === question.correctAnswer;
                    const chosen = key === answer;
                    return (
                      <div key={key} className={`review-option ${correct ? 'review-correct' : ''} ${chosen && !correct ? 'review-wrong' : ''}`}>
                        <span className="option-key">{key}</span>
                        <span>{option}</span>
                        {correct && <strong className="ml-auto">Correct</strong>}
                        {chosen && !correct && <strong className="ml-auto">Your answer</strong>}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-2xl bg-white p-4 dark:bg-slate-900">
                  <p className="font-black text-slate-950 dark:text-white">Solution</p>
                  <p className="mt-1 text-slate-600 dark:text-slate-300">{question.solution}</p>
                  <p className="mt-3 text-sm font-bold text-slate-500 dark:text-slate-400">
                    Your answer: {answer ? `${answer}. ${question.options[answer]}` : 'Not answered'}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
