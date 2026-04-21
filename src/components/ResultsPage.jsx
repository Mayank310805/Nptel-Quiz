import { FiHome, FiPrinter, FiRefreshCw, FiSearch } from 'react-icons/fi';
import { useQuiz } from '../hooks/useQuiz.js';
import ProgressBar from './ProgressBar.jsx';

export default function ResultsPage() {
  const { state, dispatch } = useQuiz();
  const result = state.result;

  if (!result) return null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 print-area">
      <section className="rounded-[2rem] border border-white/60 bg-white/90 p-6 shadow-glow backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-lagoon-600 dark:text-lagoon-100">Quiz Submitted</p>
            <h1 className="mt-2 font-display text-4xl font-black text-slate-950 dark:text-white">{state.quizTitle}</h1>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              {result.correct} correct out of {result.total} questions. Passing score is 60%.
            </p>
          </div>
          <div className={`rounded-[1.5rem] px-6 py-5 text-center text-white ${result.passed ? 'bg-lagoon-600' : 'bg-ember-600'}`}>
            <p className="text-sm font-black uppercase tracking-[0.18em]">{result.passed ? 'Passed' : 'Keep Practicing'}</p>
            <p className="font-display text-6xl font-black">{result.percentage}%</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          <Metric label="Score" value={`${result.correct}/${result.total}`} />
          <Metric label="Incorrect" value={result.incorrect} />
          <Metric label="Unanswered" value={result.unanswered} />
          <Metric label="Percentage" value={`${result.percentage}%`} />
        </div>

        <div className="mt-8">
          <ProgressBar value={result.percentage} label="Score progress" />
        </div>

        <section className="mt-8">
          <h2 className="font-display text-2xl font-black text-slate-950 dark:text-white">Week-wise Summary</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {result.byWeek.map((week) => {
              const percentage = Math.round((week.correct / week.total) * 100);
              return (
                <div key={week.week} className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
                  <div className="mb-2 flex items-center justify-between font-bold text-slate-700 dark:text-slate-200">
                    <span>Week {week.week}</span>
                    <span>{week.correct}/{week.total}</span>
                  </div>
                  <ProgressBar value={percentage} label={`Week ${week.week}`} />
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap gap-3 no-print">
          <button className="primary-button w-auto" onClick={() => dispatch({ type: 'SHOW_REVIEW' })}>
            <FiSearch /> Review Answers
          </button>
          <button className="secondary-button" onClick={() => dispatch({ type: 'RETAKE' })}>
            <FiRefreshCw /> Retake Same Quiz
          </button>
          <button className="secondary-button" onClick={() => dispatch({ type: 'RESET' })}>
            <FiHome /> Quiz Selection
          </button>
          <button className="secondary-button" onClick={() => window.print()}>
            <FiPrinter /> Print Results
          </button>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
