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
import {
  FLAVOR_LABELS,
  type ExamGuideData,
  type Exercise,
  type PumpingGuideData,
  type TuringGuideData,
} from '../data/types';
import { MathBlock, MathText } from './MathText';

type GuideTab = 'blueprint' | 'turnstile' | 'matrix' | 'rubric';

interface ExamGuideViewProps {
  guide: ExamGuideData;
  pumpingGuide: PumpingGuideData;
  turingGuide: TuringGuideData;
  topic: 'midterm1' | 'midterm2' | 'midterm3';
  onChangeTopic: (topic: 'midterm1' | 'midterm2' | 'midterm3') => void;
  exercises: Exercise[];
  onSelectExercise: (exerciseId: string) => void;
  isRubricChecked: (id: string) => boolean;
  onToggleRubricItem: (id: string) => void;
  onClearRubricChecks: () => void;
}

export const ExamGuideView: React.FC<ExamGuideViewProps> = ({
  guide,
  pumpingGuide,
  turingGuide,
  topic,
  onChangeTopic,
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

  const activeRubricList =
    topic === 'midterm3'
      ? turingGuide.markingGuidelines
      : topic === 'midterm2'
      ? pumpingGuide.markingGuidelines
      : guide.rubricChecklist;
  const checkedCount = activeRubricList.filter((item) => isRubricChecked(item.id)).length;
  const totalRubric = activeRubricList.length;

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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <Compass className="w-4 h-4" />
            2IRR90 Exam Strategy &amp; Grader Standards (2026)
          </div>

          <div className="inline-flex flex-wrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => onChangeTopic('midterm1')}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                topic === 'midterm1'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              M1: Automaton Eng.
            </button>
            <button
              type="button"
              onClick={() => onChangeTopic('midterm2')}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                topic === 'midterm2'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              M2: Pumping Lemma
            </button>
            <button
              type="button"
              onClick={() => onChangeTopic('midterm3')}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                topic === 'midterm3'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              M3: TMs &amp; Undecidability
            </button>
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] font-academic">
          {topic === 'midterm3'
            ? 'Turing Machines, Undecidability & Question 3 Rubric'
            : topic === 'midterm2'
            ? 'Pumping Lemma Strategy, Closure & Rubric'
            : 'Automaton Engineering Proof Playbook'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {topic === 'midterm3' ? (
            'Decidable vs. RE vs. co-RE, arithmetical hierarchy (Lectures 9–12), official Question 3 marking guidelines (marking-undecidability.pdf), and common divergence/flip pitfalls.'
          ) : topic === 'midterm2' ? (
            'Formal CFL & Regular Pumping Lemmas, contraposition setup, parse-tree height sketch (Lecture 8), CFL closure facts, official Question 2 marking guidelines (E/G/S/I/P/N), and common pitfalls.'
          ) : (
            <>
              Everything needed to write full-credit Rick Erkens–style 2026 proofs: the 5-step proof
              blueprint, properties of <MathText text="$\vdash_M^*$" inline />, construction patterns
              mapped to practice exercises, and real 2025 Ans grading pitfalls.
            </>
          )}
        </p>

        {/* Sub-Navigation Tabs (Midterm 1 only) */}
        {topic === 'midterm1' && (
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
        )}
      </header>

      {topic === 'midterm3' ? (
        <div className="space-y-6">
          {/* Formal Definitions */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Core Definitions (Lectures 10–12)
            </h2>
            <div className="space-y-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Decidable Language
                </div>
                <MathBlock math={turingGuide.decidableDefinition} displayMode={true} />
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Turing-Recognizable / Recursively Enumerable (RE)
                </div>
                <MathBlock math={turingGuide.recognizableDefinition} displayMode={true} />
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Many-One Reduction (Mapping Reducibility)
                </div>
                <MathBlock math={turingGuide.manyOneDefinition} displayMode={true} />
              </div>
            </div>
          </section>

          {/* Arithmetical Hierarchy */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Hierarchy of Computability Classes (Lecture 12)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {turingGuide.arithmeticalHierarchy.map((tier, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2"
                >
                  <div className="text-sm font-bold text-[var(--accent)]">
                    <MathBlock math={tier.level} displayMode={false} />
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs">
                    <MathBlock math={tier.examples} displayMode={false} />
                  </div>
                  <MathText text={tier.meaning} className="text-xs text-[var(--text-secondary)]" />
                </div>
              ))}
            </div>
          </section>

          {/* Key Decidability & Closure Theorems */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Essential Decidability &amp; RE Closure Facts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {turingGuide.decidabilityFacts.map((fact, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      <MathBlock math={fact.claim} displayMode={false} />
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25 shrink-0">
                      {fact.status}
                    </span>
                  </div>
                  <MathText text={fact.explanation} className="text-xs text-[var(--text-secondary)]" />
                </div>
              ))}
            </div>
          </section>

          {/* Official Question 3 Marking Guidelines */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Question 3 Official Marking Checklist ({checkedCount}/{totalRubric})
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  From marking-undecidability.pdf — check every item before submitting your Q3 proof.
                </p>
              </div>
              <button
                type="button"
                onClick={onClearRubricChecks}
                disabled={checkedCount === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Checks
              </button>
            </div>
            <div className="space-y-2">
              {turingGuide.markingGuidelines.map((item) => {
                const checked = isRubricChecked(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleRubricItem(item.id)}
                    className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/30'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)]/50'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.criterion}
                      </div>
                      <MathText text={item.detail} className="text-xs text-[var(--text-secondary)]" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
              {turingGuide.scoreBands.map((band) => (
                <div
                  key={band.grade}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-semibold text-[var(--text-primary)]">
                    <span>{band.grade}</span>
                    <span className="text-[var(--accent)]">{band.points}</span>
                  </div>
                  <p className="text-[var(--text-secondary)]">{band.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Common Pitfalls */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-rose-500" />
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Real Grading Pitfalls (Lectures &amp; Past Exam Feedback)
              </h2>
            </div>
            <div className="space-y-3">
              {turingGuide.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{m.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60">
                      {m.source}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/25 p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1">
                        ✗ Pitfall
                      </div>
                      <MathBlock math={m.badExample} displayMode={false} className="text-sm" />
                    </div>
                    <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
                        ✓ Correct Reasoning
                      </div>
                      <MathBlock math={m.goodExample} displayMode={false} className="text-sm" />
                    </div>
                  </div>
                  <MathText text={m.explanation} className="text-sm text-[var(--text-secondary)]" />
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : topic === 'midterm2' ? (
        <div className="space-y-6">
          {/* Formal Lemmas & Contraposition */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Formal Pumping Lemmas &amp; Contraposition
            </h2>
            <div className="space-y-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  CFL Pumping Lemma (Lecture 7)
                </div>
                <MathBlock math={pumpingGuide.lemmaStatement} displayMode={true} />
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Contraposition Form Used in Proofs
                </div>
                <MathBlock math={pumpingGuide.contrapositionStatement} displayMode={true} />
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Regular Languages Pumping Lemma (Warm-Up)
                </div>
                <MathBlock math={pumpingGuide.regularLemmaStatement} displayMode={true} />
              </div>
              <div className="rounded-xl border border-sky-200 dark:border-sky-800/60 bg-sky-50/50 dark:bg-sky-950/20 p-4 text-sm text-[var(--text-primary)]">
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300 mb-1">
                  Why the Lemma Holds (Lecture 8 Parse-Tree Sketch)
                </div>
                <MathText text={pumpingGuide.parseTreeSketchSummary} />
              </div>
            </div>
          </section>

          {/* CFL Closure Facts */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Context-Free Closure Properties (Lecture 8)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pumpingGuide.cflClosureFacts.map((fact, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      <MathText text={fact.operation} inline />
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${
                        fact.closed
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800'
                          : 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800'
                      }`}
                    >
                      {fact.closed ? 'Closed' : 'Not Closed'}
                    </span>
                  </div>
                  <MathText text={fact.witnessOrReason} className="text-xs text-[var(--text-secondary)]" />
                </div>
              ))}
            </div>
          </section>

          {/* Official Marking Guidelines + Interactive Checklist */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Question 2 Official Marking Checklist ({checkedCount}/{totalRubric})
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  From marking-pumping-lemma.pdf — check every item before submitting your Q2 proof.
                </p>
              </div>
              <button
                type="button"
                onClick={onClearRubricChecks}
                disabled={checkedCount === 0}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Checks
              </button>
            </div>
            <div className="space-y-2">
              {pumpingGuide.markingGuidelines.map((item) => {
                const checked = isRubricChecked(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onToggleRubricItem(item.id)}
                    className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/70 dark:bg-emerald-950/30'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)]/50'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {item.criterion}
                      </div>
                      <MathText text={item.detail} className="text-xs text-[var(--text-secondary)]" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
              {pumpingGuide.scoreBands.map((band) => (
                <div
                  key={band.grade}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between font-semibold text-[var(--text-primary)]">
                    <span>{band.grade}</span>
                    <span className="text-[var(--accent)]">{band.points}</span>
                  </div>
                  <p className="text-[var(--text-secondary)]">{band.summary}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Common Pumping Lemma Pitfalls */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-rose-500" />
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Real Grading Pitfalls (Lectures &amp; 2025 Exam Feedback)
              </h2>
            </div>
            <div className="space-y-3">
              {pumpingGuide.commonMistakes.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{m.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60">
                      {m.source}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/25 p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1">
                        ✗ Pitfall
                      </div>
                      <MathBlock math={m.badExample} displayMode={false} className="text-sm" />
                    </div>
                    <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
                        ✓ Correct Reasoning
                      </div>
                      <MathBlock math={m.goodExample} displayMode={false} className="text-sm" />
                    </div>
                  </div>
                  <MathText text={m.explanation} className="text-sm text-[var(--text-secondary)]" />
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
};
