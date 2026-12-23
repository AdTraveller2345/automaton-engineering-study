import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Filter,
  Flame,
  GraduationCap,
  Search,
  Shuffle,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import {
  FLAVOR_LABELS,
  MIDTERM_LABELS,
  PUMPING_TECHNIQUE_LABELS,
  TURING_TECHNIQUE_LABELS,
  type ConstructionFlavor,
  type Difficulty,
  type Exercise,
  type ExerciseCategory,
  type MasteryStatus,
  type MidtermId,
  type ProofProvenance,
  type PumpingTechnique,
  type TuringTechnique,
} from '../data/types';
import { MathBlock } from './MathText';

export interface ExerciseFilterState {
  midterm: MidtermId | 'all';
  search: string;
  category: ExerciseCategory | 'all';
  provenance: ProofProvenance | 'all';
  difficulty: Difficulty | 'all';
  flavor: ConstructionFlavor | 'all';
  pumpingTechnique: PumpingTechnique | 'all';
  turingTechnique: TuringTechnique | 'all';
  solutionStatus: 'all' | 'solved' | 'unsolved';
  examsOnly: boolean;
  hasDiffOnly: boolean;
  bookmarkedOnly: boolean;
  unmasteredOnly: boolean;
}

export const DEFAULT_FILTERS: ExerciseFilterState = {
  midterm: 'all',
  search: '',
  category: 'all',
  provenance: 'all',
  difficulty: 'all',
  flavor: 'all',
  pumpingTechnique: 'all',
  turingTechnique: 'all',
  solutionStatus: 'all',
  examsOnly: false,
  hasDiffOnly: false,
  bookmarkedOnly: false,
  unmasteredOnly: false,
};

export function filterExercises(
  exercises: Exercise[],
  filters: ExerciseFilterState,
  getMastery: (id: string) => MasteryStatus,
  isBookmarked: (id: string) => boolean
): Exercise[] {
  const q = filters.search.trim().toLowerCase();

  return exercises.filter((ex) => {
    const exMidterm = ex.midterm ?? 'midterm1';
    if (filters.midterm !== 'all' && exMidterm !== filters.midterm) return false;
    if (filters.category !== 'all' && ex.category !== filters.category) return false;
    if (filters.provenance !== 'all' && ex.provenance !== filters.provenance) return false;
    if (filters.difficulty !== 'all' && ex.difficulty !== filters.difficulty) return false;
    if (filters.flavor !== 'all' && !ex.flavors.includes(filters.flavor)) return false;
    if (
      filters.pumpingTechnique !== 'all' &&
      !(ex.pumpingTechniques ?? []).includes(filters.pumpingTechnique)
    ) {
      return false;
    }
    if (
      filters.turingTechnique !== 'all' &&
      !(ex.turingTechniques ?? []).includes(filters.turingTechnique)
    ) {
      return false;
    }
    const solved = ex.hasSolution !== false;
    if (filters.solutionStatus === 'solved' && !solved) return false;
    if (filters.solutionStatus === 'unsolved' && solved) return false;
    if (filters.examsOnly && !ex.sources.some((s) => s.isExam)) return false;
    if (filters.hasDiffOnly && !ex.oldComparison) return false;
    if (filters.bookmarkedOnly && !isBookmarked(ex.id)) return false;
    if (filters.unmasteredOnly && getMastery(ex.id) === 'mastered') return false;

    if (q.length > 0) {
      const haystacks = [
        ex.id,
        ex.title,
        ...(ex.aliases ?? []),
        ex.statementProse,
        ex.formalDefinition,
        ...ex.sources.map((s) => `${s.label} ${s.year ?? ''}`),
      ];
      const matched = haystacks.some((h) => h.toLowerCase().includes(q));
      if (!matched) return false;
    }

    return true;
  });
}

interface ExerciseSidebarProps {
  allExercises: Exercise[];
  filteredExercises: Exercise[];
  selectedId: string;
  onSelectExercise: (id: string) => void;
  filters: ExerciseFilterState;
  onChangeFilters: (next: ExerciseFilterState) => void;
  getMastery: (id: string) => MasteryStatus;
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
  onRandomPractice: () => void;
}

const M1_CATEGORY_PILLS: Array<{ value: ExerciseCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'foundations', label: 'Foundations' },
  { value: 'unary-basic', label: 'Unary Basic' },
  { value: 'unary-advanced', label: 'Unary Adv.' },
  { value: 'binary', label: 'Binary' },
  { value: 'challenges', label: 'Challenges' },
];

const M2_CATEGORY_PILLS: Array<{ value: ExerciseCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All PL' },
  { value: 'pl-core', label: 'Core & Multi-Block' },
  { value: 'pl-counting', label: 'Nonlinear & Counts' },
  { value: 'pl-structural', label: 'Palindromes & #' },
  { value: 'pl-variants', label: 'Classification & Variants' },
];

const M3_CATEGORY_PILLS: Array<{ value: ExerciseCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All TMs' },
  { value: 'tm-sheet6', label: 'Sheet 6' },
  { value: 'tm-re-decidable', label: 'Decidable & RE' },
  { value: 'tm-exams', label: 'Past Exams' },
];

const ALL_CATEGORY_PILLS: Array<{ value: ExerciseCategory | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'foundations', label: 'M1 Found.' },
  { value: 'unary-basic', label: 'M1 Unary' },
  { value: 'unary-advanced', label: 'M1 Mut.' },
  { value: 'binary', label: 'M1 Binary' },
  { value: 'challenges', label: 'M1 Chal.' },
  { value: 'pl-core', label: 'M2 Core' },
  { value: 'pl-counting', label: 'M2 Bounds' },
  { value: 'pl-structural', label: 'M2 Struct.' },
  { value: 'pl-variants', label: 'M2 Mixed' },
  { value: 'tm-sheet6', label: 'M3 Sheet 6' },
  { value: 'tm-re-decidable', label: 'M3 Dec/RE' },
  { value: 'tm-exams', label: 'M3 Exams' },
];

const PROVENANCE_OPTIONS: Array<{ value: ProofProvenance | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'official-2026', label: 'Official 2026' },
  { value: 'model-archive', label: 'Model Archive' },
  { value: 'rewritten-y2y3', label: 'Rewritten Y2–Y3' },
  { value: 'newly-authored', label: 'Newly Authored' },
  { value: 'missing-solution', label: 'Empty / Unsolved' },
];

const DIFFICULTY_OPTIONS: Array<{ value: Difficulty | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'standard', label: 'Standard' },
  { value: 'extended', label: '★ Extended' },
  { value: 'challenge', label: '🌶 Challenge' },
  { value: 'non-closure', label: '✕ Non-Closure' },
];

function getProvenanceDotClass(provenance: ProofProvenance): string {
  switch (provenance) {
    case 'official-2026':
      return 'bg-emerald-500';
    case 'rewritten-y2y3':
      return 'bg-amber-500';
    case 'newly-authored':
      return 'bg-sky-500';
    case 'model-archive':
      return 'bg-indigo-500';
    case 'missing-solution':
      return 'bg-stone-400 dark:bg-slate-600';
  }
}

function getProvenanceTitle(provenance: ProofProvenance): string {
  switch (provenance) {
    case 'official-2026':
      return 'Official 2026';
    case 'rewritten-y2y3':
      return 'Rewritten from Y2–Y3';
    case 'newly-authored':
      return 'Newly Authored';
    case 'model-archive':
      return 'Official Model Answer / Archive';
    case 'missing-solution':
      return 'No Solution Available Yet (Left Empty)';
  }
}

function DifficultyIcon({ difficulty }: { difficulty: Difficulty }) {
  switch (difficulty) {
    case 'standard':
      return null;
    case 'extended':
      return (
        <span title="★ Extended" className="text-indigo-600 dark:text-indigo-400">
          <Sparkles className="w-3.5 h-3.5" />
        </span>
      );
    case 'challenge':
      return (
        <span title="🌶 Challenge" className="text-orange-600 dark:text-orange-400">
          <Flame className="w-3.5 h-3.5" />
        </span>
      );
    case 'non-closure':
      return (
        <span title="✕ Non-Closure" className="text-purple-600 dark:text-purple-400">
          <XCircle className="w-3.5 h-3.5" />
        </span>
      );
  }
}

function MasteryIcon({ status }: { status: MasteryStatus }) {
  switch (status) {
    case 'mastered':
      return <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
    case 'reviewing':
      return <Clock className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />;
    default:
      return <Circle className="w-4 h-4 text-[var(--border-strong)] shrink-0" />;
  }
}

export const ExerciseSidebar: React.FC<ExerciseSidebarProps> = ({
  allExercises,
  filteredExercises,
  selectedId,
  onSelectExercise,
  filters,
  onChangeFilters,
  getMastery,
  isBookmarked,
  onToggleBookmark,
  onRandomPractice,
}) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const scopedExercises =
    filters.midterm === 'all'
      ? allExercises
      : allExercises.filter((ex) => (ex.midterm ?? 'midterm1') === filters.midterm);

  const totalCount = scopedExercises.length;
  const masteredCount = scopedExercises.filter((ex) => getMastery(ex.id) === 'mastered').length;
  const reviewingCount = scopedExercises.filter((ex) => getMastery(ex.id) === 'reviewing').length;
  const masteredPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const activeAdvancedFilterCount =
    (filters.provenance !== 'all' ? 1 : 0) +
    (filters.difficulty !== 'all' ? 1 : 0) +
    (filters.flavor !== 'all' ? 1 : 0) +
    (filters.pumpingTechnique !== 'all' ? 1 : 0) +
    (filters.turingTechnique !== 'all' ? 1 : 0) +
    (filters.solutionStatus !== 'all' ? 1 : 0) +
    (filters.examsOnly ? 1 : 0) +
    (filters.hasDiffOnly ? 1 : 0) +
    (filters.bookmarkedOnly ? 1 : 0) +
    (filters.unmasteredOnly ? 1 : 0);

  const hasAnyFilter =
    filters.search.trim() !== '' ||
    filters.category !== 'all' ||
    activeAdvancedFilterCount > 0;

  const categoryPills =
    filters.midterm === 'midterm1'
      ? M1_CATEGORY_PILLS
      : filters.midterm === 'midterm2'
      ? M2_CATEGORY_PILLS
      : filters.midterm === 'midterm3'
      ? M3_CATEGORY_PILLS
      : ALL_CATEGORY_PILLS;

  return (
    <div className="flex flex-col h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)]">
      {/* Mastery Progress & Random Practice */}
      <div className="p-3.5 border-b border-[var(--border-subtle)] space-y-2.5 bg-[var(--bg-elevated)]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--text-primary)]">
            {masteredCount} / {totalCount} Mastered
          </span>
          <span className="text-[var(--text-muted)]">
            {reviewingCount} reviewing · {masteredPct}%
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden flex">
          <div
            className="h-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${totalCount > 0 ? (masteredCount / totalCount) * 100 : 0}%` }}
          />
          <div
            className="h-full bg-amber-400 transition-all duration-300"
            style={{ width: `${totalCount > 0 ? (reviewingCount / totalCount) * 100 : 0}%` }}
          />
        </div>

        <button
          type="button"
          onClick={onRandomPractice}
          disabled={filteredExercises.length === 0}
          className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Random Practice
          {filteredExercises.length > 0 && (
            <span className="opacity-80">({filteredExercises.length})</span>
          )}
        </button>
      </div>

      {/* Search, Midterm Selector & Category Pills */}
      <div className="p-3 border-b border-[var(--border-subtle)] space-y-2.5">
        {/* Compact Midterm Filter Strip */}
        <div className="grid grid-cols-4 gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px]">
          {(
            [
              { value: 'all', label: 'All' },
              { value: 'midterm1', label: 'M1' },
              { value: 'midterm2', label: 'M2' },
              { value: 'midterm3', label: 'M3: TM' },
            ] as const
          ).map((m) => {
            const active = filters.midterm === m.value;
            return (
              <button
                key={m.value}
                type="button"
                title={m.value === 'all' ? 'All Modules' : MIDTERM_LABELS[m.value]}
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    midterm: m.value,
                    category: 'all',
                    flavor: 'all',
                    pumpingTechnique: 'all',
                    turingTechnique: 'all',
                  })
                }
                className={`py-1 px-1.5 rounded-md font-medium truncate transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChangeFilters({ ...filters, search: e.target.value })}
            placeholder="Search proofs, aliases, exam years..."
            className="w-full pl-8 pr-8 py-1.5 text-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
          />
          {filters.search && (
            <button
              type="button"
              onClick={() => onChangeFilters({ ...filters, search: '' })}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1">
          {categoryPills.map((pill) => {
            const active = filters.category === pill.value;
            return (
              <button
                key={pill.value}
                type="button"
                onClick={() => onChangeFilters({ ...filters, category: pill.value })}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--text-primary)] text-[var(--bg-page)]'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {/* Collapsible Advanced Filters Toggle */}
        <div className="flex items-center justify-between pt-0.5">
          <button
            type="button"
            onClick={() => setFiltersOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5" />
            Filters
            {activeAdvancedFilterCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[var(--accent)] text-white text-[10px]">
                {activeAdvancedFilterCount}
              </span>
            )}
            {filtersOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[var(--text-muted)]">
              {filteredExercises.length} shown
            </span>
            {hasAnyFilter && (
              <button
                type="button"
                onClick={() =>
                  onChangeFilters({ ...DEFAULT_FILTERS, midterm: filters.midterm })
                }
                className="text-[11px] font-medium text-[var(--accent)] hover:underline cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {filtersOpen && (
          <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5 text-xs">
            {/* Provenance */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Provenance
              </div>
              <div className="flex flex-wrap gap-1">
                {PROVENANCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, provenance: opt.value })}
                    className={`px-2 py-0.5 rounded border text-[11px] cursor-pointer ${
                      filters.provenance === opt.value
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Difficulty
              </div>
              <div className="flex flex-wrap gap-1">
                {DIFFICULTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, difficulty: opt.value })}
                    className={`px-2 py-0.5 rounded border text-[11px] cursor-pointer ${
                      filters.difficulty === opt.value
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Solution Availability (great for Midterm 2) */}
            {filters.midterm !== 'midterm1' && (
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Solution Status
                </div>
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      { value: 'all', label: 'All' },
                      { value: 'solved', label: 'Has Solution' },
                      { value: 'unsolved', label: 'Empty / Missing' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        onChangeFilters({ ...filters, solutionStatus: opt.value })
                      }
                      className={`px-2 py-0.5 rounded border text-[11px] cursor-pointer ${
                        filters.solutionStatus === opt.value
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                          : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Construction Flavor (Midterm 1) */}
            {(filters.midterm === 'midterm1' || filters.midterm === 'all') && (
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Construction Flavor
                </label>
                <select
                  value={filters.flavor}
                  onChange={(e) =>
                    onChangeFilters({
                      ...filters,
                      flavor: e.target.value as ConstructionFlavor | 'all',
                    })
                  }
                  className="w-full px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] text-xs focus:outline-none focus:border-[var(--accent)]"
                >
                  <option value="all">All Flavors</option>
                  {(Object.entries(FLAVOR_LABELS) as Array<[ConstructionFlavor, string]>).map(
                    ([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    )
                  )}
                </select>
              </div>
            )}

            {/* Pumping Technique (Midterm 2) */}
            {(filters.midterm === 'midterm2' || filters.midterm === 'all') && (
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Pumping Strategy
                </label>
                <select
                  value={filters.pumpingTechnique}
                  onChange={(e) =>
                    onChangeFilters({
                      ...filters,
                      pumpingTechnique: e.target.value as PumpingTechnique | 'all',
                    })
                  }
                  className="w-full px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] text-xs focus:outline-none focus:border-[var(--accent)]"
                >
                  <option value="all">All Strategies</option>
                  {(
                    Object.entries(PUMPING_TECHNIQUE_LABELS) as Array<[PumpingTechnique, string]>
                  ).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Turing / Undecidability Strategy (Module 3) */}
            {(filters.midterm === 'midterm3' || filters.midterm === 'all') && (
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  TM / Reduction Strategy
                </label>
                <select
                  value={filters.turingTechnique}
                  onChange={(e) =>
                    onChangeFilters({
                      ...filters,
                      turingTechnique: e.target.value as TuringTechnique | 'all',
                    })
                  }
                  className="w-full px-2 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] text-xs focus:outline-none focus:border-[var(--accent)]"
                >
                  <option value="all">All TM Strategies</option>
                  {(
                    Object.entries(TURING_TECHNIQUE_LABELS) as Array<[TuringTechnique, string]>
                  ).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Quick Toggles */}
            <div className="grid grid-cols-2 gap-1.5 pt-0.5">
              {[
                { key: 'examsOnly' as const, label: 'Exams Only' },
                { key: 'hasDiffOnly' as const, label: 'Has Old vs New Diff' },
                { key: 'bookmarkedOnly' as const, label: 'Bookmarked' },
                { key: 'unmasteredOnly' as const, label: 'Unmastered Only' },
              ].map((toggle) => {
                const checked = filters[toggle.key];
                return (
                  <label
                    key={toggle.key}
                    className={`flex items-center gap-1.5 px-2 py-1 rounded border cursor-pointer select-none ${
                      checked
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-medium'
                        : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        onChangeFilters({ ...filters, [toggle.key]: e.target.checked })
                      }
                      className="accent-[var(--accent)]"
                    />
                    <span className="truncate text-[11px]">{toggle.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Exercise List */}
      <div className="flex-1 overflow-y-auto divide-y divide-[var(--border-subtle)]">
        {filteredExercises.length === 0 ? (
          <div className="p-6 text-center text-xs text-[var(--text-muted)] space-y-2">
            <p>No exercises match the current filters.</p>
            <button
              type="button"
              onClick={() => onChangeFilters(DEFAULT_FILTERS)}
              className="text-[var(--accent)] font-medium hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filteredExercises.map((ex) => {
            const active = ex.id === selectedId;
            const mastery = getMastery(ex.id);
            const bookmarked = isBookmarked(ex.id);
            const examSources = ex.sources.filter((s) => s.isExam);

            return (
              <div
                key={ex.id}
                onClick={() => onSelectExercise(ex.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectExercise(ex.id);
                  }
                }}
                className={`group px-3.5 py-2.5 flex items-start gap-2.5 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--accent-soft)] border-l-3 border-l-[var(--accent)]'
                    : 'hover:bg-[var(--bg-subtle)]/70'
                }`}
              >
                <div className="mt-0.5">
                  <MasteryIcon status={mastery} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      title={getProvenanceTitle(ex.provenance)}
                      className={`w-2 h-2 rounded-full shrink-0 ${getProvenanceDotClass(
                        ex.provenance
                      )}`}
                    />
                    <span
                      className={`text-sm font-medium truncate ${
                        active ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {ex.title}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    {filters.midterm === 'all' && (
                      <span
                        className={`px-1 py-0.2 rounded font-semibold ${
                          (ex.midterm ?? 'midterm1') === 'midterm3'
                            ? 'bg-teal-100/90 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300'
                            : (ex.midterm ?? 'midterm1') === 'midterm2'
                            ? 'bg-violet-100/90 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                            : 'bg-sky-100/80 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300'
                        }`}
                      >
                        {(ex.midterm ?? 'midterm1') === 'midterm3'
                          ? 'M3'
                          : (ex.midterm ?? 'midterm1') === 'midterm2'
                          ? 'M2'
                          : 'M1'}
                      </span>
                    )}
                    {ex.aliases && ex.aliases.length > 0 && ex.aliases[0] && (
                      <span className="truncate max-w-[140px] inline-block align-bottom">
                        {/[\\^_{}]/.test(ex.aliases[0]) ? (
                          <MathBlock math={ex.aliases[0]} displayMode={false} />
                        ) : (
                          ex.aliases[0]
                        )}
                      </span>
                    )}
                    {examSources.length > 0 && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-rose-100/80 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-medium">
                        <GraduationCap className="w-3 h-3" />
                        {examSources[0]?.year ?? 'Exam'}
                      </span>
                    )}
                    {ex.oldComparison && (
                      <span className="px-1 py-0.2 rounded bg-amber-100/80 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-medium">
                        ⇔/⊆
                      </span>
                    )}
                    {ex.hasSolution === false && (
                      <span className="px-1.5 py-0.2 rounded bg-stone-200/80 dark:bg-slate-800 text-stone-700 dark:text-slate-300 font-medium">
                        Empty Sol.
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0 mt-0.5">
                  <DifficultyIcon difficulty={ex.difficulty} />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(ex.id);
                    }}
                    title={bookmarked ? 'Remove bookmark' : 'Bookmark exercise'}
                    className={`p-0.5 rounded transition-colors cursor-pointer ${
                      bookmarked
                        ? 'text-amber-500'
                        : 'text-transparent group-hover:text-[var(--text-muted)] hover:!text-amber-500'
                    }`}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      fill={bookmarked ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
