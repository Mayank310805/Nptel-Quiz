import { useState } from 'react';
import { FiAward, FiBarChart2, FiBookOpen, FiCheckCircle, FiLayers, FiPlay, FiTarget } from 'react-icons/fi';
import { questions, weekTopics } from '../data/questions.js';
import { useQuiz } from '../hooks/useQuiz.js';

const weeks = Array.from({ length: 12 }, (_, index) => index + 1);

export default function QuizSelection() {
  const { prepareQuiz, stats, attempts, dispatch } = useQuiz();
  const [weeklyWeek, setWeeklyWeek] = useState(1);
  const [customWeeks, setCustomWeeks] = useState([1]);
  const [customError, setCustomError] = useState('');

  const customCount = customWeeks.reduce((total, week) => total + questions[`week${week}`].length, 0);

  const toggleCustomWeek = (week) => {
    setCustomError('');
    setCustomWeeks((current) =>
      current.includes(week) ? current.filter((item) => item !== week) : [...current, week].sort((a, b) => a - b),
    );
  };

  const startWeekly = () => {
    prepareQuiz({
      quizTitle: `Week ${weeklyWeek} Quiz`,
      quizType: 'weekly',
      weeks: [weeklyWeek],
    });
  };

  const startComplete = () => {
    prepareQuiz({
      quizTitle: 'Complete Course Quiz',
      quizType: 'complete',
      weeks,
      randomize: true,
    });
  };

  const startCustom = () => {
    if (!customWeeks.length) {
      setCustomError('Select at least one week to build a custom quiz.');
      return;
    }
    prepareQuiz({
      quizTitle: `Custom Quiz: ${customWeeks.map((week) => `Week ${week}`).join(', ')}`,
      quizType: 'custom',
      weeks: customWeeks,
    });
  };

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1.25fr_0.75fr]">
      <section className="space-y-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-glow backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 sm:p-8">
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-lagoon-400/30 blur-3xl" />
          <div className="absolute bottom-0 right-12 h-32 w-32 rounded-full bg-civic-500/20 blur-2xl" />
          <div className="relative max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-lagoon-100 px-4 py-2 text-sm font-bold text-lagoon-700 dark:bg-lagoon-500/15 dark:text-lagoon-100">
              <FiBookOpen /> Education for Sustainable Development
            </span>
            <h1 className="font-display text-4xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl">
              Learn first. Test smarter. Track every NPTEL attempt.
            </h1>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              Read week-wise questions with correct answers, then choose a timed weekly, custom, or complete course quiz when you are ready.
            </p>
            <button className="primary-button w-auto" onClick={() => dispatch({ type: 'SHOW_LEARN' })} type="button">
              <FiBookOpen /> Start Learning Week-wise
            </button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <article className="quiz-card border-civic-200 bg-blue-50/90 dark:border-civic-500/30 dark:bg-civic-500/10">
            <div className="icon-badge bg-civic-500"><FiTarget /></div>
            <h2 className="card-title">Learn Mode</h2>
            <p className="card-copy">Study each week question-by-question with the correct answer highlighted before taking a test.</p>
            <dl className="mt-5 rounded-2xl bg-white p-4 text-sm dark:bg-slate-950/60">
              <dt className="font-bold text-slate-500">Study bank</dt>
              <dd className="text-2xl font-black text-slate-950 dark:text-white">120 Q&A</dd>
            </dl>
            <button className="primary-button mt-5" onClick={() => dispatch({ type: 'SHOW_LEARN' })} type="button">
              <FiBookOpen /> Learn Questions
            </button>
          </article>

          <article className="quiz-card">
            <div className="icon-badge bg-civic-500"><FiLayers /></div>
            <h2 className="card-title">Take Weekly Quiz</h2>
            <p className="card-copy">Focus on one assignment with 10 source questions, selectable timer, and instant review.</p>
            <label className="mt-5 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="weekly-week">
              Select week
            </label>
            <select
              id="weekly-week"
              className="field"
              value={weeklyWeek}
              onChange={(event) => setWeeklyWeek(Number(event.target.value))}
            >
              {weeks.map((week) => (
                <option key={week} value={week}>
                  Week {week} - {weekTopics[week]}
                </option>
              ))}
            </select>
            <button className="primary-button mt-5" onClick={startWeekly}>
              <FiPlay /> Start Week {weeklyWeek}
            </button>
          </article>

          <article className="quiz-card border-lagoon-200 bg-lagoon-50/90 dark:border-lagoon-500/30 dark:bg-lagoon-500/10">
            <div className="icon-badge bg-lagoon-500"><FiAward /></div>
            <h2 className="card-title">Complete Course Quiz</h2>
            <p className="card-copy">Attempt all 120 questions in a randomized order with a timer up to 30 minutes.</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white p-3 dark:bg-slate-950/60">
                <dt className="font-bold text-slate-500">Questions</dt>
                <dd className="text-2xl font-black text-slate-950 dark:text-white">120</dd>
              </div>
              <div className="rounded-2xl bg-white p-3 dark:bg-slate-950/60">
                <dt className="font-bold text-slate-500">Weeks</dt>
                <dd className="text-2xl font-black text-slate-950 dark:text-white">1-12</dd>
              </div>
            </dl>
            <button className="primary-button mt-5" onClick={startComplete}>
              <FiPlay /> Start Complete Quiz
            </button>
          </article>

          <article className="quiz-card">
            <div className="icon-badge bg-ember-500"><FiCheckCircle /></div>
            <h2 className="card-title">Custom Quiz Builder</h2>
            <p className="card-copy">Mix weeks for targeted revision, then choose your test duration before starting.</p>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {weeks.map((week) => (
                <label key={week} className="week-chip">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={customWeeks.includes(week)}
                    onChange={() => toggleCustomWeek(week)}
                  />
                  <span className={customWeeks.includes(week) ? 'week-chip-on' : ''}>W{week}</span>
                </label>
              ))}
            </div>
            <p className="mt-4 text-sm font-bold text-slate-700 dark:text-slate-200">
              Total questions: {customCount}
            </p>
            {customError && <p className="mt-2 text-sm font-bold text-red-600">{customError}</p>}
            <button className="primary-button mt-4" onClick={startCustom}>
              <FiPlay /> Build Quiz
            </button>
          </article>
        </div>
      </section>

      <aside className="space-y-5">
        <section className="rounded-[2rem] border border-white/60 bg-white/85 p-6 shadow-xl backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="icon-badge bg-slate-900 dark:bg-white dark:text-slate-950"><FiBarChart2 /></div>
            <div>
              <h2 className="font-display text-2xl font-black text-slate-950 dark:text-white">Your Statistics</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Saved locally in this browser.</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Stat label="Attempts" value={stats.attemptsCount} />
            <Stat label="Best Score" value={`${stats.bestPercentage}%`} />
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/60 bg-slate-950 p-6 text-white shadow-xl dark:border-slate-700">
          <h2 className="font-display text-2xl font-black">Recent Attempts</h2>
          <div className="mt-4 space-y-3">
            {attempts.slice(0, 5).length ? (
              attempts.slice(0, 5).map((attempt) => (
                <div key={attempt.id} className="rounded-2xl bg-white/10 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold">{attempt.title}</p>
                    <span className={attempt.passed ? 'text-lagoon-100' : 'text-orange-200'}>{attempt.percentage}%</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">
                    {attempt.correct}/{attempt.total} correct
                  </p>
                </div>
              ))
            ) : (
              <p className="rounded-2xl bg-white/10 p-4 text-sm text-slate-300">
                Attempts will appear here after you submit a quiz.
              </p>
            )}
          </div>
        </section>
      </aside>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800">
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
