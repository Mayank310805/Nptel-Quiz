import { FiBookmark, FiFlag } from 'react-icons/fi';
import { useQuiz } from '../hooks/useQuiz.js';

export default function QuestionDisplay({ question, index, total, compact = false }) {
  const { state, bookmarks, dispatch, toggleBookmark } = useQuiz();
  const selected = state.answers[question.id];
  const marked = state.markedForReview[question.id];
  const bookmarked = bookmarks[question.id];

  return (
    <article className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-lagoon-600 dark:text-lagoon-100">
            Week {question.week} / Question {index + 1} of {total}
          </p>
          <h2 className="mt-3 text-xl font-black leading-8 text-slate-950 dark:text-white">{question.question}</h2>
          <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{question.category}</p>
        </div>
        <div className="flex gap-2">
          <button
            className={`icon-button ${marked ? 'is-active-orange' : ''}`}
            onClick={() => dispatch({ type: 'TOGGLE_REVIEW', payload: question.id })}
            aria-label="Mark for review"
            type="button"
          >
            <FiFlag />
          </button>
          <button
            className={`icon-button ${bookmarked ? 'is-active-blue' : ''}`}
            onClick={() => toggleBookmark(question.id)}
            aria-label="Bookmark question"
            type="button"
          >
            <FiBookmark />
          </button>
        </div>
      </div>

      <div className={`mt-6 grid gap-3 ${compact ? '' : 'sm:grid-cols-2'}`} role="radiogroup" aria-label="Answer options">
        {Object.entries(question.options).map(([key, option]) => (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={selected === key}
            className={`option-card ${selected === key ? 'option-selected' : ''}`}
            onClick={() => dispatch({ type: 'ANSWER', payload: { questionId: question.id, answer: key } })}
          >
            <span className="option-key">{key}</span>
            <span>{option}</span>
          </button>
        ))}
      </div>
    </article>
  );
}
