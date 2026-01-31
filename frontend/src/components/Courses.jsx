import { useEffect, useState } from 'react';
import api from '../api/client';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const run = async () => {
      const res = await api.get('/user/courses');
      setCourses(res.data);
      if (res.data.length) {
        setSelected(res.data[0]);
        setAnswers(new Array(res.data[0].quiz.length).fill(null));
      }
    };
    run();
  }, []);

  const onSelect = (course) => {
    setSelected(course);
    setAnswers(new Array(course.quiz.length).fill(null));
    setResult(null);
  };

  const onSubmitQuiz = async (e) => {
    e.preventDefault();
    if (!selected) return;
    const res = await api.post('/user/quiz', {
      courseId: selected._id,
      answers,
    });
    setResult(res.data);
  };

  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
      <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
        <h2 className="text-sm font-semibold text-slate-100">Learning modules</h2>
        <p className="text-xs text-slate-400">
          Work through beginner-friendly lessons, then validate your understanding with a short
          quiz.
        </p>
        <div className="mt-2 space-y-2">
          {courses.map((c) => (
            <button
              key={c._id}
              type="button"
              onClick={() => onSelect(c)}
              className={`flex w-full flex-col items-start rounded-xl border px-3 py-3 text-left text-xs ${
                selected?._id === c._id
                  ? 'border-emerald-500/60 bg-emerald-500/5'
                  : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
              }`}
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                {c.level}
              </span>
              <span className="mt-1 text-sm font-semibold text-slate-100">{c.title}</span>
              <span className="mt-1 line-clamp-2 text-xs text-slate-400">{c.description}</span>
            </button>
          ))}
          {courses.length === 0 && (
            <p className="text-xs text-slate-500">
              No learning modules yet. Ask your admin to seed course content.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
        {!selected ? (
          <p className="text-xs text-slate-500">Select a course to get started.</p>
        ) : (
          <>
            <header>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-400">
                {selected.level} module
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-50">{selected.title}</h2>
              <p className="mt-1 text-xs text-slate-400">{selected.description}</p>
            </header>

            <div className="space-y-3 text-xs text-slate-200">
              {selected.contentSections?.map((s) => (
                <div
                  key={s.heading}
                  className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-3"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {s.heading}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{s.body}</p>
                </div>
              ))}
            </div>

            {selected.quiz?.length > 0 && (
              <form onSubmit={onSubmitQuiz} className="mt-2 space-y-3 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-3 text-xs">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
                  Knowledge check
                </p>
                {selected.quiz.map((q, idx) => (
                  <div key={q.question} className="space-y-1">
                    <p className="font-medium text-slate-100">
                      Q{idx + 1}. {q.question}
                    </p>
                    <div className="grid gap-1 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => (
                        <label
                          key={opt}
                          className={`cursor-pointer rounded-lg border px-2 py-1 ${
                            answers[idx] === optIdx
                              ? 'border-emerald-500/80 bg-emerald-500/10 text-emerald-100'
                              : 'border-slate-800 bg-slate-900/80 text-slate-200 hover:border-slate-700'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`q-${idx}`}
                            className="hidden"
                            checked={answers[idx] === optIdx}
                            onChange={() => {
                              const next = [...answers];
                              next[idx] = optIdx;
                              setAnswers(next);
                            }}
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 shadow-md shadow-emerald-500/30 hover:bg-emerald-400"
                >
                  Submit quiz
                </button>
                {result && (
                  <p className="mt-2 text-xs text-emerald-300">
                    You scored {result.score}% ({result.correct} / {result.total}) correct.
                  </p>
                )}
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Courses;

