import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Compass,
  Download,
  Eye,
  EyeOff,
  FileText,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  Upload,
  X,
} from 'lucide-react';
import {
  EXAM_GUIDE,
  EXERCISES,
  MIDTERM1_EXERCISES,
  MIDTERM2_EXERCISES,
  MIDTERM3_EXERCISES,
  PROOF_BOILERPLATE,
  PUMPING_BOILERPLATE,
  PUMPING_GUIDE,
  TURING_BOILERPLATE,
  TURING_GUIDE,
} from './data';
import { useStudyProgress } from './hooks/useStudyProgress';
import {
  DEFAULT_FILTERS,
  ExerciseSidebar,
  filterExercises,
  type ExerciseFilterState,
} from './components/ExerciseSidebar';
import { ExerciseDetail } from './components/ExerciseDetail';
import { ExamGuideView } from './components/ExamGuideView';
import { ProofBoilerplateView } from './components/ProofBoilerplateView';

type ActiveView = 'exercises' | 'boilerplate' | 'guide';

export function App() {
  const {
    progress,
    getMastery,
    setMastery,
    isBookmarked,
    toggleBookmark,
    getNote,
    setNote,
    toggleStudyMode,
    toggleTheme,
    isRubricChecked,
    toggleRubricItem,
    clearRubricChecks,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useStudyProgress();

  const [activeView, setActiveView] = useState<ActiveView>('exercises');
  const [guideTopic, setGuideTopic] = useState<'midterm1' | 'midterm2' | 'midterm3'>('midterm3');
  const [filters, setFilters] = useState<ExerciseFilterState>(DEFAULT_FILTERS);
  const [selectedId, setSelectedId] = useState<string>(() => EXERCISES[0]?.id ?? '');
  const [compareMode, setCompareMode] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [progressMenuOpen, setProgressMenuOpen] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const mainScrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const filteredExercises = useMemo(
    () => filterExercises(EXERCISES, filters, getMastery, isBookmarked),
    [filters, getMastery, isBookmarked]
  );

  const selectedExercise = useMemo(() => {
    return (
      EXERCISES.find((ex) => ex.id === selectedId) ??
      filteredExercises[0] ??
      EXERCISES[0]
    );
  }, [selectedId, filteredExercises]);

  const currentFilteredIndex = useMemo(() => {
    if (!selectedExercise) return -1;
    return filteredExercises.findIndex((ex) => ex.id === selectedExercise.id);
  }, [filteredExercises, selectedExercise]);

  const hasPrev = currentFilteredIndex > 0;
  const hasNext =
    filteredExercises.length > 0 &&
    (currentFilteredIndex === -1 || currentFilteredIndex < filteredExercises.length - 1);

  const selectExercise = useCallback((id: string) => {
    setSelectedId(id);
    setMobileDrawerOpen(false);
    const target = EXERCISES.find((ex) => ex.id === id);
    if (!target?.oldComparison) {
      setCompareMode(false);
    }
    mainScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePrev = useCallback(() => {
    if (currentFilteredIndex > 0) {
      const prevEx = filteredExercises[currentFilteredIndex - 1];
      if (prevEx) selectExercise(prevEx.id);
    }
  }, [currentFilteredIndex, filteredExercises, selectExercise]);

  const handleNext = useCallback(() => {
    if (filteredExercises.length === 0) return;
    const nextIdx = currentFilteredIndex === -1 ? 0 : currentFilteredIndex + 1;
    const nextEx = filteredExercises[nextIdx];
    if (nextEx) selectExercise(nextEx.id);
  }, [currentFilteredIndex, filteredExercises, selectExercise]);

  const handleRandomPractice = useCallback(() => {
    if (filteredExercises.length === 0) return;
    const unmastered = filteredExercises.filter((ex) => getMastery(ex.id) !== 'mastered');
    const pool = unmastered.length > 0 ? unmastered : filteredExercises;
    const withoutCurrent =
      pool.length > 1 ? pool.filter((ex) => ex.id !== selectedExercise?.id) : pool;
    const chosen = withoutCurrent[Math.floor(Math.random() * withoutCurrent.length)];
    if (chosen) {
      selectExercise(chosen.id);
    }
  }, [filteredExercises, getMastery, selectedExercise?.id, selectExercise]);

  const handleChangeFilters = useCallback(
    (next: ExerciseFilterState) => {
      setFilters(next);
      if (next.midterm === 'midterm1' || next.midterm === 'midterm2' || next.midterm === 'midterm3') {
        setGuideTopic(next.midterm);
      }
      const nextFiltered = filterExercises(EXERCISES, next, getMastery, isBookmarked);
      if (nextFiltered.length > 0 && !nextFiltered.some((ex) => ex.id === selectedId)) {
        setSelectedId(nextFiltered[0]!.id);
      }
    },
    [getMastery, isBookmarked, selectedId]
  );

  const handleHeaderMidtermSwitch = useCallback(
    (midterm: 'all' | 'midterm1' | 'midterm2' | 'midterm3') => {
      handleChangeFilters({
        ...filters,
        midterm,
        category: 'all',
        flavor: 'all',
        pumpingTechnique: 'all',
        turingTechnique: 'all',
      });
    },
    [filters, handleChangeFilters]
  );

  const handleNavigateFromGuide = useCallback(
    (exerciseId: string) => {
      const existsInFiltered = filteredExercises.some((ex) => ex.id === exerciseId);
      if (!existsInFiltered) {
        const target = EXERCISES.find((ex) => ex.id === exerciseId);
        setFilters({
          ...DEFAULT_FILTERS,
          midterm: target?.midterm ?? 'all',
        });
      }
      setActiveView('exercises');
      selectExercise(exerciseId);
    },
    [filteredExercises, selectExercise]
  );

  // Close Export/Import menu on outside click
  useEffect(() => {
    if (!progressMenuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProgressMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onClick);
    return () => window.removeEventListener('mousedown', onClick);
  }, [progressMenuOpen]);

  // Keyboard navigation: Alt+ArrowUp/Down or j/k
  useEffect(() => {
    if (activeView !== 'exercises') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.altKey && e.key === 'ArrowDown') {
        e.preventDefault();
        handleNext();
        return;
      }
      if (e.altKey && e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrev();
        return;
      }

      if (!inInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (e.key === 'j') {
          e.preventDefault();
          handleNext();
        } else if (e.key === 'k') {
          e.preventDefault();
          handlePrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeView, handleNext, handlePrev]);

  const handleExportDownload = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `2irr90-study-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setImportFeedback({ ok: true, msg: 'Progress exported as JSON.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = importProgressJson(text);
      if (result.ok) {
        setImportFeedback({ ok: true, msg: 'Progress imported successfully.' });
      } else {
        setImportFeedback({ ok: false, msg: result.error ?? 'Import failed.' });
      }
    } catch {
      setImportFeedback({ ok: false, msg: 'Could not read selected file.' });
    }
  };

  const handleResetProgress = () => {
    if (window.confirm('Reset all mastery statuses, bookmarks, notes, and rubric checks?')) {
      resetProgress();
      setImportFeedback({ ok: true, msg: 'Study progress reset.' });
    }
  };

  const showDiffWide = Boolean(selectedExercise?.oldComparison && compareMode);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Header Bar */}
      <header className="h-14 shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 sm:px-5 flex items-center justify-between gap-3 z-30">
        <div className="flex items-center gap-2.5 min-w-0">
          {activeView === 'exercises' && (
            <button
              type="button"
              onClick={() => setMobileDrawerOpen((v) => !v)}
              aria-label="Toggle exercise list"
              className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {mobileDrawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          )}

          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-[var(--accent)] text-white shrink-0">
              2IRR90
            </span>
            <span className="font-semibold text-sm sm:text-base tracking-tight truncate hidden md:inline">
              Automata Study
            </span>
          </div>

          {/* Midterm Topic Switcher */}
          <div className="hidden xl:flex items-center gap-0.5 ml-1 p-0.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px]">
            {(
              [
                { value: 'all', label: `All (${EXERCISES.length})` },
                { value: 'midterm1', label: `M1: Automata (${MIDTERM1_EXERCISES.length})` },
                { value: 'midterm2', label: `M2: Pumping (${MIDTERM2_EXERCISES.length})` },
                { value: 'midterm3', label: `M3: TMs & Undec. (${MIDTERM3_EXERCISES.length})` },
              ] as const
            ).map((opt) => {
              const active = filters.midterm === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleHeaderMidtermSwitch(opt.value)}
                  className={`px-2 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Primary View Navigation */}
          <nav className="hidden sm:flex items-center gap-1 ml-3 p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setActiveView('exercises')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeView === 'exercises'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Exercises ({EXERCISES.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView('boilerplate')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeView === 'boilerplate'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              Proof Boilerplate
            </button>
            <button
              type="button"
              onClick={() => setActiveView('guide')}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                activeView === 'guide'
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Exam Strategy &amp; Pitfalls
            </button>
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Study Mode Toggle */}
          <button
            type="button"
            onClick={toggleStudyMode}
            title="Toggle progressive step-by-step reveal in exercises"
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              progress.studyMode
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {progress.studyMode ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
            <span className="hidden md:inline">Study Mode:</span>
            <span>{progress.studyMode ? 'On' : 'Off'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark or light theme"
            className="p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {progress.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Export / Import Progress Menu */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                setProgressMenuOpen((v) => !v);
                setImportFeedback(null);
              }}
              className="px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Backup
            </button>

            {progressMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg p-2 z-50 space-y-1">
                <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Local Study Data
                </div>
                <button
                  type="button"
                  onClick={handleExportDownload}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export Progress JSON
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Import Progress JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <div className="border-t border-[var(--border-subtle)] my-1" />
                <button
                  type="button"
                  onClick={handleResetProgress}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset All Progress
                </button>

                {importFeedback && (
                  <div
                    className={`mt-1 px-2.5 py-1.5 rounded-lg text-[11px] ${
                      importFeedback.ok
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'bg-rose-50 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                    }`}
                  >
                    {importFeedback.msg}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Primary Tabs */}
      <div className="sm:hidden shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 flex gap-1.5">
        <button
          type="button"
          onClick={() => setActiveView('exercises')}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
            activeView === 'exercises'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Exercises ({EXERCISES.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveView('boilerplate');
            setMobileDrawerOpen(false);
          }}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
            activeView === 'boilerplate'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          Boilerplate
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveView('guide');
            setMobileDrawerOpen(false);
          }}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
            activeView === 'guide'
              ? 'bg-[var(--accent)] text-white'
              : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          Strategy
        </button>
      </div>

      {/* Main Content Area */}
      {activeView === 'boilerplate' ? (
        <main className="flex-1 overflow-y-auto">
          <ProofBoilerplateView
            data={PROOF_BOILERPLATE}
            pumpingData={PUMPING_BOILERPLATE}
            turingData={TURING_BOILERPLATE}
            topic={guideTopic}
            onChangeTopic={setGuideTopic}
            onSelectExercise={handleNavigateFromGuide}
          />
        </main>
      ) : activeView === 'guide' ? (
        <main className="flex-1 overflow-y-auto">
          <ExamGuideView
            guide={EXAM_GUIDE}
            pumpingGuide={PUMPING_GUIDE}
            turingGuide={TURING_GUIDE}
            topic={guideTopic}
            onChangeTopic={setGuideTopic}
            exercises={EXERCISES}
            onSelectExercise={handleNavigateFromGuide}
            isRubricChecked={isRubricChecked}
            onToggleRubricItem={toggleRubricItem}
            onClearRubricChecks={clearRubricChecks}
          />
        </main>
      ) : (
        <div className="flex-1 flex min-h-0 relative">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-[340px] shrink-0 h-full overflow-hidden">
            <ExerciseSidebar
              allExercises={EXERCISES}
              filteredExercises={filteredExercises}
              selectedId={selectedExercise?.id ?? ''}
              onSelectExercise={selectExercise}
              filters={filters}
              onChangeFilters={handleChangeFilters}
              getMastery={getMastery}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              onRandomPractice={handleRandomPractice}
            />
          </aside>

          {/* Mobile Slide-Over Sidebar Drawer */}
          {mobileDrawerOpen && (
            <div className="lg:hidden fixed inset-0 top-14 z-40 flex">
              <div
                className="fixed inset-0 top-14 bg-black/40"
                onClick={() => setMobileDrawerOpen(false)}
              />
              <aside className="relative z-10 w-[320px] max-w-[85vw] h-full shadow-xl">
                <ExerciseSidebar
                  allExercises={EXERCISES}
                  filteredExercises={filteredExercises}
                  selectedId={selectedExercise?.id ?? ''}
                  onSelectExercise={selectExercise}
                  filters={filters}
                  onChangeFilters={handleChangeFilters}
                  getMastery={getMastery}
                  isBookmarked={isBookmarked}
                  onToggleBookmark={toggleBookmark}
                  onRandomPractice={handleRandomPractice}
                />
              </aside>
            </div>
          )}

          {/* Reading Pane */}
          <main ref={mainScrollRef} className="flex-1 overflow-y-auto">
            <div
              className={`mx-auto px-4 sm:px-6 lg:px-8 py-6 transition-[max-width] duration-200 ${
                showDiffWide ? 'max-w-6xl' : 'max-w-4xl'
              }`}
            >
              {selectedExercise ? (
                <ExerciseDetail
                  exercise={selectedExercise}
                  mastery={getMastery(selectedExercise.id)}
                  onChangeMastery={(status) => setMastery(selectedExercise.id, status)}
                  bookmarked={isBookmarked(selectedExercise.id)}
                  onToggleBookmark={() => toggleBookmark(selectedExercise.id)}
                  note={getNote(selectedExercise.id)}
                  onChangeNote={(text) => setNote(selectedExercise.id, text)}
                  studyMode={progress.studyMode}
                  compareMode={compareMode}
                  onToggleCompareMode={setCompareMode}
                  hasPrev={hasPrev}
                  hasNext={hasNext}
                  onPrev={handlePrev}
                  onNext={handleNext}
                  currentIndex={currentFilteredIndex}
                  totalFiltered={filteredExercises.length}
                />
              ) : (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--text-muted)]">
                  No exercises loaded yet.
                </div>
              )}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}

export default App;
