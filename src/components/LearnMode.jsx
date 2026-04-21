import { useMemo, useState } from 'react';
import { FiArrowLeft, FiBookOpen, FiCheckCircle, FiSearch } from 'react-icons/fi';
import { questions, weekTopics } from '../data/questions.js';
import { useQuiz } from '../hooks/useQuiz.js';

const weeks = Array.from({ length: 12 }, (_, index) => index + 1);

export default function LearnMode() {
  const { dispatch } = useQuiz();
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [search, setSearch] = useState('');

  const weekQuestions = questions[`week${selectedWeek}`];
  const filteredQuestions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return weekQuestions;
    return weekQuestions.filter((question) => {
      const answerText = question.options[question.correctAnswer] ?? '';
      return `${question.question} ${answerText} ${question.category}`.toLowerCase().includes(query);
    });
  }, [search, weekQuestions]);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-glow backdrop-blur sm:p-8">
        <button className="secondary-button mb-6" onClick={() => dispatch({ type: 'RESET' })} type="button">
          <FiArrowLeft /> Back to Home
        </button>
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-lagoon-500/15 px-4 py-2 text-sm font-black text-lagoon-100">
              <FiBookOpen /> Learn Before You Test
            </span>
            <div>
              <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-6xl">
                Study questions week-wise with correct answers.
              </h1>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                Use this section like a revision sheet. Pick a week, read each question, see the correct option immediately, and review the source solution note.
              </p>
            </div>
            <label className="block text-sm font-black uppercase tracking-[0.18em] text-slate-400" htmlFor="learn-week">
              Choose week
            </label>
            <select
              id="learn-week"
              className="field"
              value={selectedWeek}
              onChange={(event) => setSelectedWeek(Number(event.target.value))}
            >
              {weeks.map((week) => (
                <option key={week} value={week}>
                  Week {week} - {weekTopics[week]}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {weeks.map((week) => (
                <button
                  key={week}
                  className={`week-tab ${selectedWeek === week ? 'week-tab-active' : ''}`}
                  onClick={() => setSelectedWeek(week)}
                  type="button"
                >
                  W{week}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-4 backdrop-blur sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.18em] text-lagoon-100">Week {selectedWeek}</p>
                <h2 className="font-display text-2xl font-black text-white">{weekTopics[selectedWeek]}</h2>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3 text-center text-slate-950">
                <p className="text-2xl font-black">{filteredQuestions.length}</p>
                <p className="text-xs font-black uppercase tracking-wide text-slate-500">Questions</p>
              </div>
            </div>
            <label className="relative mt-5 block">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 py-3 pl-11 pr-4 font-semibold text-white outline-none ring-lagoon-500/40 transition placeholder:text-slate-500 focus:ring-4"
                placeholder="Search this week..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            <div className="mt-5 max-h-[68vh] space-y-4 overflow-y-auto pr-1">
              {filteredQuestions.map((question) => (
                <article key={question.id} className="learn-card">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-black uppercase tracking-[0.16em] text-lagoon-200">
                      Question {question.questionNumber}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lagoon-500/15 px-3 py-1 text-sm font-black text-lagoon-100">
                      <FiCheckCircle /> {question.correctAnswer}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-black leading-7 text-white">{question.question}</h3>
                  <div className="mt-4 grid gap-2">
                    {Object.entries(question.options).map(([key, option]) => (
                      <div key={key} className={`learn-option ${key === question.correctAnswer ? 'learn-option-correct' : ''}`}>
                        <span className="option-key">{key}</span>
                        <span>{option}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 rounded-2xl bg-slate-950/70 p-4">
                    <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-400">Solution note</p>
                    <p className="mt-1 text-slate-300">{question.solution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
