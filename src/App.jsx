import { useEffect } from 'react';
import { FiBookOpen, FiClock, FiMoon, FiSun } from 'react-icons/fi';
import LearnMode from './components/LearnMode.jsx';
import QuizContainer from './components/QuizContainer.jsx';
import QuizSelection from './components/QuizSelection.jsx';
import ResultsPage from './components/ResultsPage.jsx';
import ReviewAnswers from './components/ReviewAnswers.jsx';
import { useQuiz } from './hooks/useQuiz.js';

export default function App() {
  const { state, theme, setTheme, dispatch } = useQuiz();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#d5f5ec,transparent_34%),linear-gradient(135deg,#f8fafc_0%,#e0f2fe_48%,#ecfdf5_100%)] font-body text-slate-900 dark:bg-[radial-gradient(circle_at_top_left,rgba(20,184,166,0.24),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.18),transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_54%,#052e2b_100%)] dark:text-slate-100">
      <header className="sticky top-0 z-20 border-b border-white/50 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70 no-print">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          <button className="flex items-center gap-3 text-left" onClick={() => dispatch({ type: 'RESET' })} type="button">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lagoon-600 text-white shadow-lg">
              <FiBookOpen />
            </span>
            <span>
              <span className="block font-display text-xl font-black text-slate-950 dark:text-white">NPTEL ESD Quiz</span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Weeks 1-12 Assignment Practice</span>
            </span>
          </button>
          <button
            className="secondary-button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark and light theme"
            type="button"
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>

      {state.screen === 'selection' && <QuizSelection />}
      {state.screen === 'learn' && <LearnMode />}
      {state.screen === 'intro' && <QuizIntro />}
      {state.screen === 'quiz' && <QuizContainer />}
      {state.screen === 'results' && <ResultsPage />}
      {state.screen === 'review' && <ReviewAnswers />}
    </div>
  );
}

function QuizIntro() {
  const { state, dispatch } = useQuiz();
  const timerOptions = [5, 10, 15, 20, 25, 30];

  return (
    <main className="mx-auto flex min-h-[calc(100vh-90px)] max-w-5xl items-center px-4 py-8">
      <section className="w-full rounded-[2rem] border border-white/60 bg-white/90 p-6 shadow-glow backdrop-blur dark:border-slate-700 dark:bg-slate-900/90 sm:p-10">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-lagoon-600 dark:text-lagoon-100">Ready to Start</p>
        <h1 className="mt-3 font-display text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">{state.quizTitle}</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <IntroMetric label="Questions" value={state.questions.length} />
          <IntroMetric label="Time Limit" value={`${state.timeLimitMinutes} min`} />
          <IntroMetric label="Passing Score" value="60%" />
        </div>
        <section className="mt-6 rounded-[1.5rem] border border-lagoon-200 bg-lagoon-50 p-5 dark:border-lagoon-500/30 dark:bg-lagoon-500/10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-lagoon-700 dark:text-lagoon-100">
                <FiClock /> Choose Timer
              </p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Select how long students get for this attempt. The quiz auto-submits when time runs out.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {timerOptions.map((minutes) => (
                <button
                  key={minutes}
                  className={`timer-pill ${state.timeLimitMinutes === minutes ? 'timer-pill-active' : ''}`}
                  onClick={() => dispatch({ type: 'SET_TIME_LIMIT', payload: minutes })}
                  type="button"
                >
                  {minutes} min
                </button>
              ))}
            </div>
          </div>
        </section>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          You can answer one question at a time or switch to the all-questions view during the attempt. Unanswered questions are allowed, but the app will warn you before submission.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="primary-button w-auto" onClick={() => dispatch({ type: 'START_QUIZ' })}>
            Start Quiz
          </button>
          <button className="secondary-button" onClick={() => dispatch({ type: 'RESET' })}>
            Back to Selection
          </button>
        </div>
      </section>
    </main>
  );
}

function IntroMetric({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-100 p-5 dark:bg-slate-800">
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{value}</p>
    </div>
  );
}
