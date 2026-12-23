import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Columns2,
  Eye,
  EyeOff,
  GraduationCap,
  Lightbulb,
  NotebookPen,
  Sparkles,
  Wrench,
  BookCheck,
} from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  FLAVOR_LABELS,
  PROVENANCE_LABELS,
  PUMPING_TECHNIQUE_LABELS,
  TURING_TECHNIQUE_LABELS,
  type Difficulty,
  type Exercise,
  type FormalConstruction,
  type MasteryStatus,
  type Proof2026,
  type ProofProvenance,
  type PumpingSolution,
  type PumpingSubPart,
  type TuringSolution,
  type TuringSubPart,
} from '../data/types';
import { MathBlock, MathText } from './MathText';
import { OldVsNewCompare } from './OldVsNewCompare';

interface ExerciseDetailProps {
  exercise: Exercise;
  mastery: MasteryStatus;
  onChangeMastery: (status: MasteryStatus) => void;
  bookmarked: boolean;
  onToggleBookmark: () => void;
  note: string;
  onChangeNote: (text: string) => void;
  studyMode: boolean;
  compareMode: boolean;
  onToggleCompareMode: (enabled: boolean) => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalFiltered: number;
}

function getProvenanceBadgeClass(provenance: ProofProvenance): string {
  switch (provenance) {
    case 'official-2026':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60';
    case 'rewritten-y2y3':
      return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60';
    case 'newly-authored':
      return 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60';
    case 'model-archive':
      return 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60';
    case 'missing-solution':
      return 'bg-stone-100 text-stone-700 border-stone-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
  }
}

function getSubPartVerdictBadge(verdict?: PumpingSubPart['verdict']): { label: string; className: string } | null {
  switch (verdict) {
    case 'cfl':
    case 'regular':
      return {
        label: verdict === 'regular' ? 'Regular' : 'Context-Free (CFG/PDA)',
        className: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      };
    case 'non-cfl':
    case 'non-regular':
      return {
        label: verdict === 'non-regular' ? 'Not Regular' : 'Not Context-Free (PL)',
        className: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
      };
    case 'false':
      return {
        label: 'Disproved (Counterexample)',
        className: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
      };
    case 'true':
      return {
        label: 'True',
        className: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      };
    case 'unsolved':
      return {
        label: 'Solution Missing / Blank in Source',
        className: 'bg-stone-200 text-stone-700 border-stone-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      };
    default:
      return null;
  }
}

function getTuringVerdictBadge(verdict?: TuringSubPart['verdict']): { label: string; className: string } | null {
  switch (verdict) {
    case 'undecidable':
      return {
        label: 'Undecidable',
        className: 'bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
      };
    case 'decidable':
      return {
        label: 'Decidable',
        className: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      };
    case 're':
      return {
        label: 'Recursively Enumerable (RE)',
        className: 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
      };
    case 'co-re':
      return {
        label: 'co-RE',
        className: 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
      };
    case 'non-re':
    case 'neither':
      return {
        label: verdict === 'non-re' ? 'Not RE' : 'Neither RE nor co-RE',
        className: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800',
      };
    case 'proved':
      return {
        label: 'Proved',
        className: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      };
    case 'unsolved':
      return {
        label: 'Solution Missing / Blank in Source',
        className: 'bg-stone-200 text-stone-700 border-stone-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      };
    default:
      return null;
  }
}

function getTuringProofKindLabel(kind: TuringSolution['proofKind']): string {
  switch (kind) {
    case 'turing-reduction':
      return 'Turing Reduction (A ≤_T B)';
    case 'many-one-reduction':
      return 'Many-One Reduction (A ≤_m B)';
    case 'decidability-construction':
      return 'Decider Construction';
    case 're-closure':
      return 'RE Closure Construction';
    case 'diagonalization':
      return 'Universal TM & Diagonalization';
    case 'mixed-parts':
      return 'Multi-Part TM / Reduction Proof';
  }
}

function getDifficultyBadgeClass(difficulty: Difficulty): string {
  switch (difficulty) {
    case 'standard':
      return 'bg-stone-100 text-stone-700 border-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';
    case 'extended':
      return 'bg-indigo-100 text-indigo-800 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60';
    case 'challenge':
      return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/60';
    case 'non-closure':
      return 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60';
  }
}

const MASTERY_OPTIONS: Array<{ value: MasteryStatus; label: string; activeClass: string }> = [
  {
    value: 'unstarted',
    label: 'Unstarted',
    activeClass:
      'bg-stone-200 text-stone-900 dark:bg-slate-700 dark:text-slate-100 font-semibold',
  },
  {
    value: 'reviewing',
    label: 'Reviewing',
    activeClass:
      'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200 font-semibold',
  },
  {
    value: 'mastered',
    label: 'Mastered',
    activeClass:
      'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-200 font-semibold',
  },
];

function ConstructionBlock({ construction }: { construction: FormalConstruction }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
          Constructed Model: {construction.model}
        </span>
        {construction.label && (
          <span className="text-xs text-[var(--text-muted)]">{construction.label}</span>
        )}
      </div>

      {/* Assumptions */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
          Assumptions &amp; Given Automaton
        </div>
        <MathText text={construction.assumptions} className="text-sm text-[var(--text-primary)]" />
      </div>

      {/* Tuple Definition */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
          Automaton Tuple Definition
        </div>
        <div className="math-scroll-container text-sm text-[var(--text-primary)]">
          <MathBlock math={construction.tupleDefinition} displayMode={true} />
        </div>
      </div>

      {/* Piecewise Transition Table */}
      {construction.transitions.length > 0 && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden">
          <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Transition Function Rules
          </div>
          <div className="divide-y divide-[var(--border-subtle)]">
            {construction.transitions.map((rule, idx) => (
              <div
                key={idx}
                className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4"
              >
                <div className="math-scroll-container text-sm">
                  <MathBlock math={`${rule.lhs} = ${rule.rhs}`} displayMode={false} />
                </div>
                {rule.condition && (
                  <div className="text-xs sm:text-sm text-[var(--text-muted)] sm:text-right shrink-0 math-scroll-container">
                    <MathBlock math={rule.condition} displayMode={false} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Optional Construction Notes */}
      {construction.notes && (
        <div className="rounded-lg border border-sky-200 dark:border-sky-800/50 bg-sky-50/60 dark:bg-sky-950/20 p-3 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-sky-900 dark:text-sky-300 mr-1.5">Note:</span>
          <MathText text={construction.notes} inline />
        </div>
      )}
    </div>
  );
}

export const ExerciseDetail: React.FC<ExerciseDetailProps> = ({
  exercise,
  mastery,
  onChangeMastery,
  bookmarked,
  onToggleBookmark,
  note,
  onChangeNote,
  studyMode,
  compareMode,
  onToggleCompareMode,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  currentIndex,
  totalFiltered,
}) => {
  const [solutionIdx, setSolutionIdx] = useState(0);
  const [notesOpen, setNotesOpen] = useState(() => note.trim().length > 0);
  const [lemmaOpen, setLemmaOpen] = useState(true);

  const isPumping = (exercise.midterm ?? 'midterm1') === 'midterm2';
  const isTuring = (exercise.midterm ?? 'midterm1') === 'midterm3';
  const hasSolvedPumping = Boolean(exercise.pumpingSolution) && exercise.hasSolution !== false;
  const hasSolvedTuring = Boolean(exercise.turingSolution) && exercise.hasSolution !== false;

  const activeSolution = useMemo(() => {
    if (solutionIdx > 0 && exercise.alternativeSolutions?.[solutionIdx - 1]) {
      const alt = exercise.alternativeSolutions[solutionIdx - 1]!;
      return {
        intuition: alt.intuition,
        construction: alt.construction,
        proof: alt.proof,
      };
    }
    return {
      intuition: exercise.intuition,
      construction: exercise.construction,
      proof: exercise.proof,
    };
  }, [exercise, solutionIdx]);

  const activePumpingSolution: PumpingSolution | undefined = useMemo(() => {
    if (solutionIdx > 0 && exercise.alternativePumpingSolutions?.[solutionIdx - 1]) {
      return exercise.alternativePumpingSolutions[solutionIdx - 1]!.solution;
    }
    return exercise.pumpingSolution;
  }, [exercise, solutionIdx]);

  const activeTuringSolution: TuringSolution | undefined = useMemo(() => {
    if (solutionIdx > 0 && exercise.alternativeTuringSolutions?.[solutionIdx - 1]) {
      return exercise.alternativeTuringSolutions[solutionIdx - 1]!.solution;
    }
    return exercise.turingSolution;
  }, [exercise, solutionIdx]);

  const stepDefs = useMemo(() => {
    if (isPumping) {
      if (!activePumpingSolution) return [];
      return [
        { id: 'pl-setup', label: activePumpingSolution.chosenWord ? '1. Setup & Chosen Word s' : '1. Setup & Strategy' },
        { id: 'pl-cases', label: activePumpingSolution.subParts ? '2. Part-by-Part Solutions' : '2. Case Analysis' },
        { id: 'pl-conclusion', label: '3. Conclusion' },
      ];
    }

    if (isTuring) {
      if (!activeTuringSolution) return [];
      return [
        { id: 'tm-setup', label: '1. Setup & Reduction Strategy' },
        {
          id: 'tm-machines',
          label: activeTuringSolution.subParts
            ? '2. Part-by-Part Proofs'
            : '2. TM Construction & Verification',
        },
        { id: 'tm-conclusion', label: '3. Conclusion & Contradiction' },
      ];
    }

    const proof: Proof2026 | undefined = activeSolution.proof;
    const base = [
      { id: 'hint', label: '1. Hint & Pattern' },
      { id: 'intuition', label: '2. Construction Intuition' },
      { id: 'construction', label: '3. Formal Construction' },
    ];
    if (proof?.kind === 'non-closure') {
      return [...base, { id: 'proof-nonclosure', label: '4. Non-Closure Proof & Conclusion' }];
    }
    return [
      ...base,
      { id: 'proof-subset', label: '4. Proof — ⊆ Direction' },
      { id: 'proof-superset', label: '5. Proof — ⊇ Direction & Conclusion' },
    ];
  }, [isPumping, isTuring, activePumpingSolution, activeTuringSolution, activeSolution.proof]);

  const [revealedSteps, setRevealedSteps] = useState<boolean[]>(() =>
    stepDefs.map(() => false)
  );

  // Reset progressive reveal & solution switcher on exercise change
  useEffect(() => {
    setSolutionIdx(0);
    setRevealedSteps(new Array(stepDefs.length).fill(false));
    setLemmaOpen(true);
    setNotesOpen(note.trim().length > 0);
  }, [exercise.id]);

  // Adjust revealedSteps array length if switching between equivalence and non-closure alternative
  useEffect(() => {
    setRevealedSteps((prev) => {
      if (prev.length === stepDefs.length) return prev;
      return stepDefs.map((_, i) => prev[i] ?? false);
    });
  }, [stepDefs]);

  const revealedCount = revealedSteps.filter(Boolean).length;
  const allRevealed = revealedCount === stepDefs.length;

  const revealNextStep = () => {
    setRevealedSteps((prev) => {
      const nextIdx = prev.findIndex((v) => !v);
      if (nextIdx === -1) return prev;
      const copy = [...prev];
      copy[nextIdx] = true;
      return copy;
    });
  };

  const revealAll = () => setRevealedSteps(stepDefs.map(() => true));
  const hideAll = () => setRevealedSteps(stepDefs.map(() => false));

  const toggleStep = (idx: number) => {
    setRevealedSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  // Keyboard shortcut: Space or 'r' reveals next step in Study Mode
  useEffect(() => {
    if (!studyMode || compareMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        revealNextStep();
      } else if (e.key === ' ' && tag !== 'BUTTON' && tag !== 'A') {
        e.preventDefault();
        revealNextStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [studyMode, compareMode, stepDefs.length]);

  const isStepVisible = (idx: number) => !studyMode || Boolean(revealedSteps[idx]);

  const showDiffView = Boolean(exercise.oldComparison && compareMode);

  return (
    <article className="space-y-6 pb-10">
      {/* Header Card */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  isTuring
                    ? 'bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60'
                    : isPumping
                    ? 'bg-violet-100 text-violet-800 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60'
                    : 'bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60'
                }`}
              >
                {isTuring
                  ? 'Module 3: TMs & Undecidability'
                  : isPumping
                  ? 'Midterm 2: Pumping Lemma'
                  : 'Midterm 1: Automaton Eng.'}
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getProvenanceBadgeClass(
                  exercise.provenance
                )}`}
              >
                {PROVENANCE_LABELS[exercise.provenance]}
              </span>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getDifficultyBadgeClass(
                  exercise.difficulty
                )}`}
              >
                {DIFFICULTY_LABELS[exercise.difficulty]}
              </span>
              {exercise.flavors.map((fl) => (
                <span
                  key={fl}
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {FLAVOR_LABELS[fl]}
                </span>
              ))}
              {(exercise.pumpingTechniques ?? []).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {PUMPING_TECHNIQUE_LABELS[tech]}
                </span>
              ))}
              {(exercise.turingTechniques ?? []).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {TURING_TECHNIQUE_LABELS[tech]}
                </span>
              ))}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)] font-academic">
              {exercise.title}
            </h1>

            {exercise.aliases && exercise.aliases.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <span>Also known as:</span>
                {exercise.aliases.map((alias) => (
                  <span
                    key={alias}
                    className="px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]"
                  >
                    {/[\\^_{}]/.test(alias) ? (
                      <MathBlock math={alias} displayMode={false} />
                    ) : (
                      alias
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Bookmark & Mastery Segmented Control */}
          <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2.5 shrink-0">
            <div className="flex items-center gap-2">
              <div
                className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5"
                role="group"
                aria-label="Mastery status"
              >
                {MASTERY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeMastery(opt.value)}
                    className={`px-2.5 py-1 rounded-md text-xs transition-colors cursor-pointer ${
                      mastery === opt.value
                        ? opt.activeClass
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={onToggleBookmark}
                aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark exercise'}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  bookmarked
                    ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-400'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-amber-500'
                }`}
              >
                <Bookmark className="w-4 h-4" fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>

        {/* Source Citations */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
          <span className="font-semibold text-[var(--text-muted)] uppercase tracking-wider text-[11px]">
            Sources:
          </span>
          {exercise.sources.map((src, idx) => (
            <span
              key={idx}
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border ${
                src.isExam
                  ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300 font-medium'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
              }`}
              title={src.file}
            >
              {src.isExam && <GraduationCap className="w-3.5 h-3.5" />}
              <span>{src.label}</span>
              {src.year && !src.label.includes(src.year) && (
                <span className="opacity-75">({src.year})</span>
              )}
            </span>
          ))}
        </div>
      </header>

      {/* Optional Disambiguation Note */}
      {exercise.disambiguationNote && (
        <div className="rounded-xl border border-amber-300 dark:border-amber-700/70 bg-amber-50/90 dark:bg-amber-950/35 p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
            <span className="font-semibold block mb-0.5">Exam Disambiguation Note</span>
            <MathText text={exercise.disambiguationNote} />
          </div>
        </div>
      )}

      {/* Problem Statement & Worked Example */}
      <div className="grid grid-cols-1 gap-4">
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Problem Statement
          </h2>
          <MathText
            text={exercise.statementProse}
            className="text-[15px] text-[var(--text-primary)] font-academic leading-relaxed"
          />
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-center">
            <MathBlock math={exercise.formalDefinition} displayMode={true} />
          </div>
          {exercise.promptHint && (
            <div className="rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 px-3.5 py-2.5 text-sm text-amber-950 dark:text-amber-100">
              <MathText text={exercise.promptHint} />
            </div>
          )}
        </section>

        {exercise.workedExample && (
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {isPumping ? 'Membership Intuition Examples' : 'Concrete Worked Example'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  {isPumping ? 'Words in L' : 'Input'}
                </div>
                <div className="math-scroll-container text-sm">
                  <MathBlock math={exercise.workedExample.input} displayMode={false} />
                </div>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  {isPumping ? 'Words Not in L' : 'Result'}
                </div>
                <div className="math-scroll-container text-sm">
                  <MathBlock math={exercise.workedExample.output} displayMode={false} />
                </div>
              </div>
            </div>
            <div className="text-sm text-[var(--text-secondary)] pt-1">
              <MathText text={exercise.workedExample.explanation} />
            </div>
          </section>
        )}
      </div>

      {/* View / Study Controls Bar (hidden when Midterm 2 solution is empty) */}
      {(stepDefs.length > 0 || exercise.oldComparison) && (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 shadow-xs flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {exercise.oldComparison && (
                <button
                  type="button"
                  onClick={() => onToggleCompareMode(!compareMode)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    compareMode
                      ? 'bg-amber-100 border-amber-300 text-amber-900 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-200'
                      : 'bg-[var(--bg-page)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <Columns2 className="w-4 h-4" />
                  Side-by-Side: Old (Y2/Y3 ⇔) vs. New (2026 ⊆/⊇)
                </button>
              )}

              {/* Solution Switcher Tabs for Midterm 1 */}
              {!isPumping &&
                !isTuring &&
                !showDiffView &&
                exercise.alternativeSolutions &&
                exercise.alternativeSolutions.length > 0 && (
                  <div className="inline-flex flex-wrap items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 gap-0.5">
                    <button
                      type="button"
                      onClick={() => setSolutionIdx(0)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        solutionIdx === 0
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Main Construction
                    </button>
                    {exercise.alternativeSolutions.map((alt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSolutionIdx(i + 1)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          solutionIdx === i + 1
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        Alternative: {alt.title}
                      </button>
                    ))}
                  </div>
                )}

              {/* Solution Switcher Tabs for Midterm 2 */}
              {isPumping &&
                exercise.alternativePumpingSolutions &&
                exercise.alternativePumpingSolutions.length > 0 && (
                  <div className="inline-flex flex-wrap items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 gap-0.5">
                    <button
                      type="button"
                      onClick={() => setSolutionIdx(0)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        solutionIdx === 0
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Main Proof
                    </button>
                    {exercise.alternativePumpingSolutions.map((alt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSolutionIdx(i + 1)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          solutionIdx === i + 1
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {alt.title}
                      </button>
                    ))}
                  </div>
                )}

              {/* Solution Switcher Tabs for Module 3 */}
              {isTuring &&
                exercise.alternativeTuringSolutions &&
                exercise.alternativeTuringSolutions.length > 0 && (
                  <div className="inline-flex flex-wrap items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 gap-0.5">
                    <button
                      type="button"
                      onClick={() => setSolutionIdx(0)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                        solutionIdx === 0
                          ? 'bg-[var(--accent)] text-white'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      Main Proof
                    </button>
                    {exercise.alternativeTuringSolutions.map((alt, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSolutionIdx(i + 1)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                          solutionIdx === i + 1
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {alt.title}
                      </button>
                    ))}
                  </div>
                )}
            </div>

            {/* Study Mode Progressive Reveal Controls */}
            {!showDiffView && studyMode && stepDefs.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[var(--text-muted)] mr-1">
                  {revealedCount}/{stepDefs.length} revealed
                </span>
                <button
                  type="button"
                  onClick={revealNextStep}
                  disabled={allRevealed}
                  title="Shortcut: R or Space"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Reveal Next Step
                </button>
                <button
                  type="button"
                  onClick={revealAll}
                  disabled={allRevealed}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                >
                  Reveal All
                </button>
                <button
                  type="button"
                  onClick={hideAll}
                  disabled={revealedCount === 0}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-40 cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  Hide All
                </button>
              </div>
            )}
          </div>

          {/* Step Progress Pills in Study Mode */}
          {!showDiffView && studyMode && stepDefs.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
              {stepDefs.map((step, idx) => {
                const revealed = Boolean(revealedSteps[idx]);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => toggleStep(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                      revealed
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Content */}
      {isPumping ? (
        !hasSolvedPumping || !activePumpingSolution ? (
          <section className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
              Solution Left Empty
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              No Official Solution Found in Course Materials
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
              This exercise appears on the problem sheet, bundle, or past exam, but no matching official solution or past elaboration exists in the collected files yet. Per your request, the solution has been left empty rather than generated.
            </p>
          </section>
        ) : (
          <div className="space-y-4">
            {/* PL Step 1: Setup & Chosen Word */}
            <StepCard
              title={activePumpingSolution.chosenWord ? '1. Setup & Choice of Word s' : '1. Strategy & Setup'}
              icon={<Lightbulb className="w-4 h-4 text-amber-500" />}
              visible={isStepVisible(0)}
              studyMode={studyMode}
              onToggle={() => toggleStep(0)}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
                    {activePumpingSolution.lemmaKind === 'regular'
                      ? 'Pumping Lemma for Regular Languages'
                      : activePumpingSolution.lemmaKind === 'mixed'
                      ? 'Mixed CFL / Non-CFL Analysis'
                      : 'Pumping Lemma for Context-Free Languages'}
                  </span>
                  {solutionIdx > 0 && exercise.alternativePumpingSolutions?.[solutionIdx - 1]?.source && (
                    <span className="text-xs text-[var(--text-muted)]">
                      Source: {exercise.alternativePumpingSolutions[solutionIdx - 1]!.source}
                    </span>
                  )}
                </div>
                {activePumpingSolution.chosenWord && (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-center">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      Chosen Parametrized Word
                    </div>
                    <MathBlock math={activePumpingSolution.chosenWord} displayMode={true} />
                    {activePumpingSolution.wordJustification && (
                      <div className="text-xs text-[var(--text-secondary)] pt-1">
                        <MathText text={activePumpingSolution.wordJustification} />
                      </div>
                    )}
                  </div>
                )}
                <MathText
                  text={activePumpingSolution.setupText}
                  className="text-[15px] leading-relaxed"
                />
              </div>
            </StepCard>

            {/* PL Step 2: Cases OR Sub-Parts */}
            <StepCard
              title={activePumpingSolution.subParts ? '2. Part-by-Part Solutions' : '2. Case Distinction & Pumping Contradictions'}
              icon={<Wrench className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
              visible={isStepVisible(1)}
              studyMode={studyMode}
              onToggle={() => toggleStep(1)}
            >
              {activePumpingSolution.subParts ? (
                <div className="space-y-4">
                  {activePumpingSolution.subParts.map((part, pIdx) => {
                    const vBadge = getSubPartVerdictBadge(part.verdict);
                    return (
                      <div
                        key={pIdx}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            Part {part.partLabel}
                          </span>
                          {vBadge && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium border ${vBadge.className}`}
                            >
                              {vBadge.label}
                            </span>
                          )}
                        </div>
                        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2">
                          <MathBlock math={part.definition} displayMode={false} />
                        </div>
                        {part.chosenWord && (
                          <div className="text-xs text-[var(--text-secondary)]">
                            Word: <MathBlock math={part.chosenWord} displayMode={false} />
                          </div>
                        )}
                        {part.solutionText && (
                          <MathText
                            text={part.solutionText}
                            className="text-sm leading-relaxed text-[var(--text-primary)]"
                          />
                        )}
                        {part.cases && part.cases.length > 0 && (
                          <div className="space-y-2.5 pt-1">
                            {part.cases.map((c, cIdx) => (
                              <div
                                key={cIdx}
                                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1.5"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                                    <MathText text={c.label} inline />
                                  </span>
                                  <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800">
                                    Pump: <MathBlock math={c.pumpedIndex} displayMode={false} />
                                  </span>
                                </div>
                                <MathText
                                  text={c.argument}
                                  className="text-sm leading-relaxed text-[var(--text-secondary)]"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        {part.conclusion && (
                          <div className="text-xs font-medium text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                            <MathText text={part.conclusion} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3">
                  {(activePumpingSolution.cases ?? []).map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                          <MathText text={c.label} inline />
                        </h4>
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800">
                          Pump: <MathBlock math={c.pumpedIndex} displayMode={false} />
                        </span>
                      </div>
                      <MathText
                        text={c.argument}
                        className="text-[15px] leading-relaxed text-[var(--text-primary)]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </StepCard>

            {/* PL Step 3: Conclusion */}
            <StepCard
              title="3. Appeal to the Pumping Lemma & Conclusion"
              icon={<BookCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
              visible={isStepVisible(2)}
              studyMode={studyMode}
              onToggle={() => toggleStep(2)}
            >
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-4">
                <MathText
                  text={activePumpingSolution.conclusion}
                  className="text-[15px] leading-relaxed"
                />
              </div>
            </StepCard>
          </div>
        )
      ) : isTuring ? (
        !hasSolvedTuring || !activeTuringSolution ? (
          <section className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
              Solution Left Empty
            </div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              No Official Solution Found in Course Materials
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
              This exercise appears on Exercise Sheet 6 or in a past exam, but no matching official solution or past elaboration exists in the collected files yet. Left empty rather than fabricated.
            </p>
          </section>
        ) : (
          <div className="space-y-4">
            {/* TM Step 1: Setup & Reduction Strategy */}
            <StepCard
              title="1. Setup & Reduction Strategy"
              icon={<Lightbulb className="w-4 h-4 text-amber-500" />}
              visible={isStepVisible(0)}
              studyMode={studyMode}
              onToggle={() => toggleStep(0)}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
                    {getTuringProofKindLabel(activeTuringSolution.proofKind)}
                  </span>
                  {activeTuringSolution.knownProblem && (
                    <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                      Known Problem: <MathBlock math={activeTuringSolution.knownProblem} displayMode={false} />
                    </span>
                  )}
                  {solutionIdx > 0 && exercise.alternativeTuringSolutions?.[solutionIdx - 1]?.source && (
                    <span className="text-xs text-[var(--text-muted)]">
                      Source: {exercise.alternativeTuringSolutions[solutionIdx - 1]!.source}
                    </span>
                  )}
                </div>
                <MathText
                  text={activeTuringSolution.assumptionAndSetup}
                  className="text-[15px] leading-relaxed"
                />
              </div>
            </StepCard>

            {/* TM Step 2: Machines & Verification OR Sub-Parts */}
            <StepCard
              title={
                activeTuringSolution.subParts
                  ? '2. Part-by-Part Proofs'
                  : '2. Turing Machine Construction & Verification'
              }
              icon={<Wrench className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
              visible={isStepVisible(1)}
              studyMode={studyMode}
              onToggle={() => toggleStep(1)}
            >
              {activeTuringSolution.subParts ? (
                <div className="space-y-4">
                  {activeTuringSolution.subParts.map((part, pIdx) => {
                    const vBadge = getTuringVerdictBadge(part.verdict);
                    return (
                      <div
                        key={pIdx}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[var(--text-primary)]">
                            {part.partLabel}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            {part.reductionMethod && (
                              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/25">
                                <MathBlock math={part.reductionMethod} displayMode={false} />
                              </span>
                            )}
                            {vBadge && (
                              <span
                                className={`px-2 py-0.5 rounded-full text-xs font-medium border ${vBadge.className}`}
                              >
                                {vBadge.label}
                              </span>
                            )}
                          </div>
                        </div>

                        {part.solutionText && (
                          <MathText
                            text={part.solutionText}
                            className="text-sm leading-relaxed text-[var(--text-primary)]"
                          />
                        )}

                        {(part.outerMachineSpec || part.innerMachineSpec) && (
                          <div
                            className={`grid grid-cols-1 ${
                              part.outerMachineSpec && part.innerMachineSpec ? 'lg:grid-cols-2' : ''
                            } gap-3`}
                          >
                            {part.outerMachineSpec && (
                              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-1.5">
                                <div className="text-xs font-semibold text-[var(--accent)]">
                                  <MathText
                                    text={part.outerMachineTitle ?? 'Constructed TM S'}
                                    inline
                                  />
                                </div>
                                <MathText
                                  text={part.outerMachineSpec}
                                  className="text-sm leading-relaxed text-[var(--text-primary)]"
                                />
                              </div>
                            )}
                            {part.innerMachineSpec && (
                              <div className="rounded-lg border border-sky-200 dark:border-sky-800/50 bg-sky-50/40 dark:bg-sky-950/20 p-3.5 space-y-1.5">
                                <div className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                                  <MathText
                                    text={part.innerMachineTitle ?? "Transformed TM M'"}
                                    inline
                                  />
                                </div>
                                <MathText
                                  text={part.innerMachineSpec}
                                  className="text-sm leading-relaxed text-[var(--text-primary)]"
                                />
                              </div>
                            )}
                          </div>
                        )}

                        {part.cases && part.cases.length > 0 && (
                          <div className="space-y-2 pt-1">
                            {part.cases.map((c, cIdx) => (
                              <div
                                key={cIdx}
                                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 space-y-1"
                              >
                                <div className="text-xs font-semibold text-[var(--text-primary)]">
                                  <MathText text={c.label} inline />
                                </div>
                                <MathText
                                  text={c.argument}
                                  className="text-sm leading-relaxed text-[var(--text-secondary)]"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {part.conclusion && (
                          <div className="text-xs font-medium text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)]">
                            <MathText text={part.conclusion} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-4">
                  {(activeTuringSolution.outerMachineSpec ||
                    activeTuringSolution.innerMachineSpec) && (
                    <div
                      className={`grid grid-cols-1 ${
                        activeTuringSolution.outerMachineSpec &&
                        activeTuringSolution.innerMachineSpec
                          ? 'lg:grid-cols-2'
                          : ''
                      } gap-3`}
                    >
                      {activeTuringSolution.outerMachineSpec && (
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2">
                          <div className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                            <MathText
                              text={activeTuringSolution.outerMachineTitle ?? 'TM S'}
                              inline
                            />
                          </div>
                          <MathText
                            text={activeTuringSolution.outerMachineSpec}
                            className="text-sm leading-relaxed text-[var(--text-primary)]"
                          />
                        </div>
                      )}
                      {activeTuringSolution.innerMachineSpec && (
                        <div className="rounded-xl border border-sky-200 dark:border-sky-800/50 bg-sky-50/40 dark:bg-sky-950/20 p-4 space-y-2">
                          <div className="text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                            <MathText
                              text={activeTuringSolution.innerMachineTitle ?? "TM M'"}
                              inline
                            />
                          </div>
                          <MathText
                            text={activeTuringSolution.innerMachineSpec}
                            className="text-sm leading-relaxed text-[var(--text-primary)]"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {activeTuringSolution.verificationCases &&
                    activeTuringSolution.verificationCases.length > 0 && (
                      <div className="space-y-2.5">
                        {activeTuringSolution.verificationCases.map((vc, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-1.5"
                          >
                            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                              <MathText text={vc.label} inline />
                            </h4>
                            <MathText
                              text={vc.argument}
                              className="text-[15px] leading-relaxed text-[var(--text-primary)]"
                            />
                          </div>
                        ))}
                      </div>
                    )}

                  {activeTuringSolution.equivalenceSteps &&
                    activeTuringSolution.equivalenceSteps.length > 0 && (
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] overflow-hidden">
                        <div className="px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Correctness Equivalence Chain
                        </div>
                        <div className="divide-y divide-[var(--border-subtle)]">
                          {activeTuringSolution.equivalenceSteps.map((step, idx) => (
                            <div
                              key={idx}
                              className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4"
                            >
                              <div className="math-scroll-container text-sm">
                                <MathBlock math={step.formula} displayMode={false} />
                              </div>
                              {step.justification && (
                                <div className="text-xs text-[var(--text-muted)] sm:text-right shrink-0 math-scroll-container">
                                  (<MathBlock math={step.justification} displayMode={false} />)
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                </div>
              )}
            </StepCard>

            {/* TM Step 3: Conclusion */}
            <StepCard
              title="3. Contradiction & Conclusion"
              icon={<BookCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
              visible={isStepVisible(2)}
              studyMode={studyMode}
              onToggle={() => toggleStep(2)}
            >
              <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-4">
                <MathText
                  text={activeTuringSolution.conclusion}
                  className="text-[15px] leading-relaxed"
                />
              </div>
            </StepCard>
          </div>
        )
      ) : showDiffView && exercise.oldComparison && activeSolution.proof ? (
        <OldVsNewCompare
          oldComparison={exercise.oldComparison}
          proof={activeSolution.proof}
        />
      ) : (
        <div className="space-y-4">
          {/* Step 1: Hint & Construction Pattern */}
          <StepCard
            title="1. Hint & Construction Pattern"
            icon={<Lightbulb className="w-4 h-4 text-amber-500" />}
            visible={isStepVisible(0)}
            studyMode={studyMode}
            onToggle={() => toggleStep(0)}
          >
            <div className="space-y-3">
              {exercise.hint && (
                <MathText text={exercise.hint} className="text-[15px] leading-relaxed" />
              )}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-xs font-medium text-[var(--text-muted)]">Pattern:</span>
                {exercise.flavors.map((fl) => (
                  <span
                    key={fl}
                    className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)]"
                  >
                    {FLAVOR_LABELS[fl]}
                  </span>
                ))}
              </div>
            </div>
          </StepCard>

          {/* Step 2: Construction Intuition */}
          <StepCard
            title="2. Construction Intuition"
            icon={<Sparkles className="w-4 h-4 text-indigo-500" />}
            visible={isStepVisible(1)}
            studyMode={studyMode}
            onToggle={() => toggleStep(1)}
          >
            {activeSolution.intuition && (
              <MathText text={activeSolution.intuition} className="text-[15px] leading-relaxed" />
            )}
          </StepCard>

          {/* Step 3: Formal Automaton Construction */}
          <StepCard
            title="3. Formal Automaton Construction"
            icon={<Wrench className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
            visible={isStepVisible(2)}
            studyMode={studyMode}
            onToggle={() => toggleStep(2)}
          >
            {activeSolution.construction && (
              <ConstructionBlock construction={activeSolution.construction} />
            )}
          </StepCard>

          {/* Optional Auxiliary Induction Lemma (shown when Proof step 4 is revealed or Study Mode is off) */}
          {activeSolution.proof?.auxiliaryLemma && isStepVisible(3) && (
            <div className="rounded-2xl border border-sky-200 dark:border-sky-800/60 bg-sky-50/50 dark:bg-sky-950/25 overflow-hidden">
              <button
                type="button"
                onClick={() => setLemmaOpen((o) => !o)}
                className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-sky-100/50 dark:hover:bg-sky-900/20 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  {lemmaOpen ? (
                    <ChevronDown className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-sky-700 dark:text-sky-400" />
                  )}
                  <span className="text-sm font-semibold text-sky-900 dark:text-sky-200">
                    Auxiliary Induction Lemma (Run Characterization)
                  </span>
                </div>
                <span className="text-xs text-sky-700 dark:text-sky-400">
                  {lemmaOpen ? 'Collapse' : 'Expand'}
                </span>
              </button>

              {lemmaOpen && (
                <div className="px-5 pb-5 pt-1 space-y-3 border-t border-sky-200/70 dark:border-sky-800/40">
                  <div className="rounded-lg bg-[var(--bg-surface)] border border-sky-200/70 dark:border-sky-800/50 p-3.5 text-[15px]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1">
                      Lemma Statement
                    </div>
                    <MathText text={activeSolution.proof.auxiliaryLemma.statement} />
                  </div>
                  <div className="text-[15px] leading-relaxed text-[var(--text-primary)]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400 mb-1.5">
                      Proof by Induction
                    </div>
                    <MathText text={activeSolution.proof.auxiliaryLemma.proof} />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4 & 5: Correctness Proofs */}
          {activeSolution.proof?.kind === 'non-closure' ? (
            <StepCard
              title="4. Non-Closure Proof & Conclusion"
              icon={<BookCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />}
              visible={isStepVisible(3)}
              studyMode={studyMode}
              onToggle={() => toggleStep(3)}
            >
              <div className="space-y-4">
                {activeSolution.proof.nonClosureProof && (
                  <MathText
                    text={activeSolution.proof.nonClosureProof}
                    className="text-[15px] leading-relaxed"
                  />
                )}
                <div className="rounded-lg border border-purple-200 dark:border-purple-800/50 bg-purple-50/50 dark:bg-purple-950/20 p-3.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-purple-800 dark:text-purple-300 mb-1">
                    Conclusion
                  </div>
                  <MathText text={activeSolution.proof.conclusion} className="text-[15px]" />
                </div>
              </div>
            </StepCard>
          ) : (
            <>
              <StepCard
                title="4. Correctness Proof — ⊆ Direction"
                icon={<BookCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                visible={isStepVisible(3)}
                studyMode={studyMode}
                onToggle={() => toggleStep(3)}
              >
                {activeSolution.proof?.subsetProof ? (
                  <MathText
                    text={activeSolution.proof.subsetProof}
                    className="text-[15px] leading-relaxed"
                  />
                ) : (
                  <p className="text-sm text-[var(--text-muted)] italic">
                    See auxiliary lemma / conclusion below.
                  </p>
                )}
              </StepCard>

              <StepCard
                title="5. Correctness Proof — ⊇ Direction & Conclusion"
                icon={<BookCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                visible={isStepVisible(4)}
                studyMode={studyMode}
                onToggle={() => toggleStep(4)}
              >
                <div className="space-y-4">
                  {activeSolution.proof?.supersetProof && (
                    <MathText
                      text={activeSolution.proof.supersetProof}
                      className="text-[15px] leading-relaxed"
                    />
                  )}
                  {activeSolution.proof?.conclusion && (
                    <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5">
                      <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
                        Conclusion
                      </div>
                      <MathText text={activeSolution.proof.conclusion} className="text-[15px]" />
                    </div>
                  )}
                </div>
              </StepCard>
            </>
          )}
        </div>
      )}

      {/* Personal Study Notes */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-xs">
        <button
          type="button"
          onClick={() => setNotesOpen((v) => !v)}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left hover:bg-[var(--bg-subtle)]/50 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <NotebookPen className="w-4 h-4 text-[var(--text-muted)]" />
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Personal Study Notes
            </span>
            {note.trim().length > 0 && (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[var(--accent-soft)] text-[var(--accent)]">
                Saved
              </span>
            )}
          </div>
          {notesOpen ? (
            <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
          ) : (
            <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
          )}
        </button>

        {notesOpen && (
          <div className="px-5 pb-4 pt-1 border-t border-[var(--border-subtle)]">
            <textarea
              value={note}
              onChange={(e) => onChangeNote(e.target.value)}
              rows={4}
              placeholder="Write your own intuition reminders, edge cases to watch on the exam, or scratchpad notes (saved automatically in browser)..."
              className="w-full mt-2 p-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] resize-y"
            />
          </div>
        )}
      </section>

      {/* Prev / Next Navigation */}
      <nav className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-40 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>

        <span className="text-xs text-[var(--text-muted)]">
          {totalFiltered > 0 ? `${currentIndex + 1} of ${totalFiltered}` : '0 of 0'}
        </span>

        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] disabled:opacity-40 transition-colors cursor-pointer"
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </nav>
    </article>
  );
};

interface StepCardProps {
  title: string;
  icon: React.ReactNode;
  visible: boolean;
  studyMode: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

const StepCard: React.FC<StepCardProps> = ({
  title,
  icon,
  visible,
  studyMode,
  onToggle,
  children,
}) => {
  return (
    <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs overflow-hidden">
      <div className="px-5 py-3.5 flex items-center justify-between bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">{title}</h3>
        </div>

        {studyMode && (
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {visible ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                Hide
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                Reveal
              </>
            )}
          </button>
        )}
      </div>

      {visible ? (
        <div className="p-5">{children}</div>
      ) : (
        <div
          onClick={onToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle();
            }
          }}
          className="px-5 py-5 text-center text-sm text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]/40 transition-colors cursor-pointer select-none"
        >
          Hidden in Study Mode — click to reveal or press <kbd className="px-1.5 py-0.5 text-xs rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] font-mono-code">R</kbd>
        </div>
      )}
    </section>
  );
};
