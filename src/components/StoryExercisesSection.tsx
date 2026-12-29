import { Award, CheckCircle2, Flame, HelpCircle, Sparkles, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Story } from '../data/stories';
import { getStoryExercises } from '../data/storyExercises';

interface StoryExercisesSectionProps {
  story: Story;
}

interface ExerciseProgress {
  quizAnswers: Record<number, number>;
  actionDone: boolean;
  missionChecks: Record<number, boolean>;
}

const STORAGE_PREFIX = 'bobo_story_exercises_';

function loadProgress(storyId: string): ExerciseProgress {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${storyId}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        quizAnswers: parsed.quizAnswers ?? {},
        actionDone: Boolean(parsed.actionDone),
        missionChecks: parsed.missionChecks ?? {},
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { quizAnswers: {}, actionDone: false, missionChecks: {} };
}

export function StoryExercisesSection({ story }: StoryExercisesSectionProps) {
  const exercises = getStoryExercises(story);
  const [progress, setProgress] = useState<ExerciseProgress>(() => loadProgress(story.id));

  useEffect(() => {
    setProgress(loadProgress(story.id));
  }, [story.id]);

  const updateProgress = (updater: (prev: ExerciseProgress) => ExerciseProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(`${STORAGE_PREFIX}${story.id}`, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const allQuizCorrect = exercises.quiz.every(
    (q, idx) => progress.quizAnswers[idx] === q.correctIndex
  );
  const allMissionChecked = exercises.kindnessMission.every(
    (_, idx) => Boolean(progress.missionChecks[idx])
  );

  const starsEarned =
    (allQuizCorrect ? 1 : 0) +
    (progress.actionDone ? 1 : 0) +
    (allMissionChecked ? 1 : 0);

  return (
    <section
      aria-label="Story Exercises"
      className="mt-8 rounded-[2rem] bg-[#FFFDF9] p-6 shadow-md shadow-[#1E2A5A]/6 ring-1 ring-[#232946]/8 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232946]/10 pb-5">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#FF7B8A]">
            Fun Story Exercises
          </p>
          <h2 className="font-display mt-0.5 text-2xl font-extrabold text-[#232946] sm:text-3xl">
            Play &amp; Practice Together
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC94D]/30 px-4 py-2 text-sm font-extrabold text-[#232946] ring-1 ring-[#FFC94D]/70">
          <Star
            className={`h-4 w-4 ${starsEarned === 3 ? 'fill-[#FFC94D] text-[#1E2A5A]' : 'text-[#1E2A5A]'}`}
            aria-hidden="true"
          />
          <span className="tabular-nums">{starsEarned} / 3 Stars Earned</span>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {/* Exercise 1: Quick Story Quiz */}
        <div className="rounded-3xl bg-[#7EC8F7]/15 p-5 ring-1 ring-[#7EC8F7]/40 sm:p-6">
          <div className="flex items-center gap-2 text-[#1E2A5A]">
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-display text-xl font-extrabold">
              1. Quick Story Check
            </h3>
          </div>

          <div className="mt-4 space-y-5">
            {exercises.quiz.map((item, qIdx) => {
              const picked = progress.quizAnswers[qIdx];
              const isCorrect = picked === item.correctIndex;

              return (
                <div key={qIdx} className="space-y-2.5">
                  <p className="text-base font-extrabold text-[#232946]">
                    {qIdx + 1}. {item.question}
                  </p>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {item.options.map((option, optIdx) => {
                      const isSelected = picked === optIdx;
                      const isRightOption = optIdx === item.correctIndex;

                      let btnStyle =
                        'bg-white text-[#232946] ring-1 ring-[#232946]/12 hover:bg-[#FFC94D]/25';
                      if (isSelected && isRightOption) {
                        btnStyle =
                          'bg-[#7ED6B2] text-[#16593F] ring-2 ring-[#16593F]/30 shadow-xs';
                      } else if (isSelected && !isRightOption) {
                        btnStyle =
                          'bg-[#FF7B8A]/20 text-[#9B2235] ring-2 ring-[#FF7B8A]';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            updateProgress((prev) => ({
                              ...prev,
                              quizAnswers: { ...prev.quizAnswers, [qIdx]: optIdx },
                            }))
                          }
                          className={`min-h-[44px] rounded-2xl px-4 py-2.5 text-left text-sm font-bold transition-all cursor-pointer ${btnStyle}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {picked !== undefined && (
                    <p
                      className={`text-sm font-bold ${
                        isCorrect ? 'text-[#16593F]' : 'text-[#9B2235]'
                      }`}
                    >
                      {isCorrect
                        ? item.encouragement
                        : 'Almost! Have another gentle look at the story and try another choice.'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Exercise 2: Active Play Challenge */}
        <div className="rounded-3xl bg-[#B8A9E8]/20 p-5 ring-1 ring-[#B8A9E8]/45 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[#4F3B99]">
                <Flame className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-xl font-extrabold">
                  2. Active Move: {exercises.activeMoveTitle}
                </h3>
              </div>
              <p className="mt-2 text-base font-semibold leading-relaxed text-[#232946]">
                {exercises.activeMovePrompt}
              </p>
            </div>

            <button
              type="button"
              aria-pressed={progress.actionDone}
              onClick={() =>
                updateProgress((prev) => ({
                  ...prev,
                  actionDone: !prev.actionDone,
                }))
              }
              className={`no-print inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-extrabold transition-all cursor-pointer ${
                progress.actionDone
                  ? 'bg-[#7ED6B2] text-[#16593F] shadow-sm'
                  : 'bg-[#1E2A5A] text-white hover:bg-[#FF7B8A]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{progress.actionDone ? 'We Did It!' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        {/* Exercise 3: Tomorrow's Kindness Mission */}
        <div className="rounded-3xl bg-[#7ED6B2]/22 p-5 ring-1 ring-[#7ED6B2]/55 sm:p-6">
          <div className="flex items-center gap-2 text-[#16593F]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-display text-xl font-extrabold">
              3. Kindness Mission for Tomorrow
            </h3>
          </div>

          <div className="mt-3 space-y-2.5">
            {exercises.kindnessMission.map((step, idx) => {
              const checked = Boolean(progress.missionChecks[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() =>
                    updateProgress((prev) => ({
                      ...prev,
                      missionChecks: {
                        ...prev.missionChecks,
                        [idx]: !checked,
                      },
                    }))
                  }
                  className={`flex min-h-[46px] w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition-colors cursor-pointer sm:text-base ${
                    checked
                      ? 'bg-[#7ED6B2]/50 text-[#16593F]'
                      : 'bg-white text-[#232946] ring-1 ring-[#232946]/10 hover:bg-[#FFF7E8]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                      checked
                        ? 'border-[#16593F] bg-[#16593F] text-white'
                        : 'border-[#232946]/30 bg-white'
                    }`}
                  >
                    {checked ? '✓' : ''}
                  </span>
                  <span className={checked ? 'line-through opacity-85' : ''}>{step}</span>
                </button>
              );
            })}
          </div>
        </div>

        {starsEarned === 3 && (
          <div className="flex items-center justify-center gap-3 rounded-2xl bg-[#FFC94D] px-5 py-4 text-center text-[#232946] shadow-sm">
            <Award className="h-6 w-6 shrink-0" aria-hidden="true" />
            <p className="font-display text-lg font-extrabold">
              Hooray! You earned all 3 Story Stars for &ldquo;{story.title}&rdquo;!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
