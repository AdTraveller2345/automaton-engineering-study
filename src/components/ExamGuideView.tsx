import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowUpRight,
  BookOpenCheck,
  CheckCircle2,
  CheckSquare,
  Compass,
  Grid2x2,
  RotateCcw,
  ShieldAlert,
  Square,
  Zap,
} from 'lucide-react';
import { FLAVOR_LABELS, type ExamGuideData, type Exercise } from '../data/types';
import { MathBlock, MathText } from './MathText';

type GuideTab = 'blueprint' | 'turnstile' | 'matrix' | 'rubric';

interface ExamGuideViewProps {
  guide: ExamGuideData;
  exercises: Exercise[];
  onSelectExercise: (exerciseId: string) => void;
  isRubricChecked: (id: string) => boolean;
  onToggleRubricItem: (id: string) => void;
  onClearRubricChecks: () => void;
}

export const ExamGuideView: React.FC<ExamGuideViewProps> = ({
  guide,
  exercises,
  onSelectExercise,
  isRubricChecked,
  onToggleRubricItem,
  onClearRubricChecks,
}) => {
  const [activeTab, setActiveTab] = useState<GuideTab>('blueprint');

  const exerciseMap = useMemo(() => {
    const map = new Map<string, Exercise>();
    for (const ex of exercises) {
      map.set(ex.id, ex);
    }
    return map;
  }, [exercises]);

  const checkedCount = guide.rubricChecklist.filter((item) => isRubricChecked(item.id)).length;
  const totalRubric = guide.rubricChecklist.length;

  const tabs: Array<{ id: GuideTab; label: React.ReactNode; icon: React.ReactNode }> = [
    {
      id: 'blueprint',
      label: '2026 Proof Blueprint',
      icon: <BookOpenCheck className="w-4 h-4" />,
    },
    {
      id: 'turnstile',
      label: (
        <span>
          Properties of <MathText text="$\vdash_M^*$" inline />
        </span>
      ),
      icon: <Zap className="w-4 h-4" />,
    },
    {
      id: 'matrix',
      label: 'Construction Pattern Matrix',
      icon: <Grid2x2 className="w-4 h-4" />,
    },
    {
      id: 'rubric',
      label: `Rubric & 2025 Pitfalls (${checkedCount}/${totalRubric})`,
      icon: <ShieldAlert className="w-4 h-4" />,
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-14">
      {/* Intro Header */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          <Compass className="w-4 h-4" />
          2IRR90 Exam Strategy &amp; Grader Standards (2026)
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] font-academic">
          Automaton Engineering Proof Playbook
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          Everything needed to write full-credit Rick Erkens–style 2026 proofs: the 5-step proof
          blueprint, properties of <MathText text="$\vdash_M^*$" inline />, construction patterns
          mapped to practice exercises, and real 2025 Ans grading pitfalls.
        </p>

        {/* Sub-Navigation Tabs */}
        <div className="pt-3 flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-xs'
                    : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Tab 1: 2026 Proof Blueprint */}
      {activeTab === 'blueprint' && (
        <section className="space-y-4">
          {guide.proofTemplateSteps.map((step) => (
            <div
              key={step.stepNumber}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-[var(--accent)] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {step.stepNumber}
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h2>
                  <MathText
                    text={step.summary}
                    className="text-sm text-[var(--text-secondary)] leading-relaxed"
                  />
                </div>
              </div>

              {step.exampleLatex && (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    2026 Template Snippet
                  </div>
                  <MathBlock math={step.exampleLatex} displayMode={true} />
                </div>
              )}

              {step.tips.length > 0 && (
                <div className="rounded-xl bg-[var(--bg-subtle)]/70 border border-[var(--border-subtle)] px-4 py-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                    Grader Tips
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-sm text-[var(--text-secondary)]">
                    {step.tips.map((tip, idx) => (
                      <li key={idx}>
                        <MathText text={tip} inline />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Tab 2: Properties of |-^* Cheat Sheet */}
      {activeTab === 'turnstile' && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {guide.turnstileProperties.map((prop, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                  Property {idx + 1}
                </div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">{prop.name}</h2>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-center">
                  <MathBlock math={prop.formula} displayMode={true} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    Intuition
                  </div>
                  <MathText
                    text={prop.intuition}
                    className="text-sm text-[var(--text-secondary)] leading-relaxed"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  When to Use
                </div>
                <MathText
                  text={prop.whenToUse}
                  className="text-sm text-[var(--text-primary)] leading-relaxed"
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Tab 3: Construction Pattern Matrix */}
      {activeTab === 'matrix' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {guide.patternMatrix.map((row) => (
            <div
              key={row.flavor}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    {row.title}
                  </h2>
                  <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)] shrink-0">
                    {FLAVOR_LABELS[row.flavor]}
                  </span>
                </div>

                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-0.5">
                    Typical State Space
                  </div>
                  <div className="math-scroll-container text-sm font-medium">
                    <MathBlock math={row.stateShape} displayMode={false} />
                  </div>
                </div>

                <div className="text-sm text-[var(--text-secondary)] space-y-2">
                  <div>
                    <span className="font-semibold text-[var(--text-primary)]">When to use: </span>
                    <MathText text={row.whenToUse} inline />
                  </div>
                  <div>
                    <span className="font-semibold text-[var(--text-primary)]">Key trick: </span>
                    <MathText text={row.keyTrick} inline />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Jump to Practice Exercises
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {row.exampleExerciseIds.map((exId) => {
                    const ex = exerciseMap.get(exId);
                    return (
                      <button
                        key={exId}
                        type="button"
                        onClick={() => onSelectExercise(exId)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] hover:opacity-85 border border-[var(--accent)]/20 transition-opacity cursor-pointer"
                        title={ex ? `${ex.title} (${exId})` : exId}
                      >
                        <span>{ex ? ex.title : exId}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Tab 4: Self-Check Grading Rubric & Real 2025 Exam Pitfalls */}
      {activeTab === 'rubric' && (
        <div className="space-y-8">
          {/* Interactive Self-Check Rubric */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  Self-Check Grading Rubric
                </h2>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Verify every item before submitting a closure proof on the exam ({checkedCount}/
                  {totalRubric} checked, saved locally).
                </p>
              </div>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={onClearRubricChecks}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset Checks
                </button>
              )}
            </div>

            <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] overflow-hidden">
              {guide.rubricChecklist.map((item) => {
                const checked = isRubricChecked(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-start gap-3 p-4 cursor-pointer transition-colors ${
                      checked
                        ? 'bg-emerald-50/50 dark:bg-emerald-950/20'
                        : 'bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)]/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleRubricItem(item.id)}
                      className="sr-only"
                    />
                    <div className="mt-0.5 shrink-0">
                      {checked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Square className="w-5 h-5 text-[var(--text-muted)]" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-sm font-medium ${
                            checked
                              ? 'text-emerald-950 dark:text-emerald-200'
                              : 'text-[var(--text-primary)]'
                          }`}
                        >
                          <MathText text={item.criterion} inline />
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-muted)] shrink-0">
                          {item.source}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        <MathText text={item.whyItMatters} inline />
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Real 2025 Exam Pitfalls */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <AlertOctagon className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                Real 2025 Ans Grader Pitfalls (Bad vs. Good)
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Common point-losing mistakes directly observed in 2025 Ans grading rubrics and how
                to fix them.
              </p>
            </div>

            <div className="space-y-4">
              {guide.realExamPitfalls.map((pitfall, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {pitfall.title}
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60 font-medium">
                      {pitfall.source}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/25 p-3.5 space-y-1.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                        ✗ Loses Points (Bad)
                      </div>
                      <div className="math-scroll-container text-sm text-rose-950 dark:text-rose-100">
                        <MathBlock math={pitfall.badExample} displayMode={false} />
                      </div>
                    </div>

                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Full Credit (Good)
                      </div>
                      <div className="math-scroll-container text-sm text-emerald-950 dark:text-emerald-100">
                        <MathBlock math={pitfall.goodExample} displayMode={false} />
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-[var(--text-secondary)] bg-[var(--bg-subtle)]/60 rounded-lg px-3.5 py-2.5">
                    <span className="font-semibold text-[var(--text-primary)] mr-1">
                      Why graders deduct points:
                    </span>
                    <MathText text={pitfall.explanation} inline />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
