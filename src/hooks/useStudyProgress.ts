import { useCallback, useEffect, useState } from 'react';
import type { MasteryStatus } from '../data/types';

export const STORAGE_KEY = 'automata-eng-study-v1';

export type ThemeMode = 'light' | 'dark';

export interface StudyProgressState {
  mastery: Record<string, MasteryStatus>;
  bookmarks: string[];
  notes: Record<string, string>;
  studyMode: boolean;
  theme: ThemeMode;
  checkedRubricIds: string[];
}

function getDefaultTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function getInitialState(): StudyProgressState {
  const defaultTheme = getDefaultTheme();
  const fallback: StudyProgressState = {
    mastery: {},
    bookmarks: [],
    notes: {},
    studyMode: true,
    theme: defaultTheme,
    checkedRubricIds: [],
  };

  if (typeof window === 'undefined') {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return fallback;

    const record = parsed as Record<string, unknown>;
    const mastery: Record<string, MasteryStatus> = {};
    if (record.mastery && typeof record.mastery === 'object') {
      for (const [key, val] of Object.entries(record.mastery as Record<string, unknown>)) {
        if (val === 'unstarted' || val === 'reviewing' || val === 'mastered') {
          mastery[key] = val;
        }
      }
    }

    const bookmarks = Array.isArray(record.bookmarks)
      ? record.bookmarks.filter((item): item is string => typeof item === 'string')
      : [];

    const notes: Record<string, string> = {};
    if (record.notes && typeof record.notes === 'object') {
      for (const [key, val] of Object.entries(record.notes as Record<string, unknown>)) {
        if (typeof val === 'string' && val.length > 0) {
          notes[key] = val;
        }
      }
    }

    const studyMode = typeof record.studyMode === 'boolean' ? record.studyMode : true;
    const theme: ThemeMode =
      record.theme === 'dark' || record.theme === 'light' ? record.theme : defaultTheme;

    const checkedRubricIds = Array.isArray(record.checkedRubricIds)
      ? record.checkedRubricIds.filter((item): item is string => typeof item === 'string')
      : [];

    return {
      mastery,
      bookmarks,
      notes,
      studyMode,
      theme,
      checkedRubricIds,
    };
  } catch {
    return fallback;
  }
}

export function useStudyProgress() {
  const [state, setState] = useState<StudyProgressState>(getInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
    }
  }, [state.theme]);

  const getMastery = useCallback(
    (exerciseId: string): MasteryStatus => state.mastery[exerciseId] ?? 'unstarted',
    [state.mastery]
  );

  const setMastery = useCallback((exerciseId: string, status: MasteryStatus) => {
    setState((prev) => {
      const nextMastery = { ...prev.mastery };
      if (status === 'unstarted') {
        delete nextMastery[exerciseId];
      } else {
        nextMastery[exerciseId] = status;
      }
      return { ...prev, mastery: nextMastery };
    });
  }, []);

  const isBookmarked = useCallback(
    (exerciseId: string): boolean => state.bookmarks.includes(exerciseId),
    [state.bookmarks]
  );

  const toggleBookmark = useCallback((exerciseId: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(exerciseId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== exerciseId)
          : [...prev.bookmarks, exerciseId],
      };
    });
  }, []);

  const getNote = useCallback(
    (exerciseId: string): string => state.notes[exerciseId] ?? '',
    [state.notes]
  );

  const setNote = useCallback((exerciseId: string, noteText: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (noteText.trim() === '' && noteText === '') {
        delete nextNotes[exerciseId];
      } else {
        nextNotes[exerciseId] = noteText;
      }
      return { ...prev, notes: nextNotes };
    });
  }, []);

  const setStudyMode = useCallback((enabled: boolean) => {
    setState((prev) => ({ ...prev, studyMode: enabled }));
  }, []);

  const toggleStudyMode = useCallback(() => {
    setState((prev) => ({ ...prev, studyMode: !prev.studyMode }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const isRubricChecked = useCallback(
    (rubricId: string): boolean => state.checkedRubricIds.includes(rubricId),
    [state.checkedRubricIds]
  );

  const toggleRubricItem = useCallback((rubricId: string) => {
    setState((prev) => {
      const exists = prev.checkedRubricIds.includes(rubricId);
      return {
        ...prev,
        checkedRubricIds: exists
          ? prev.checkedRubricIds.filter((id) => id !== rubricId)
          : [...prev.checkedRubricIds, rubricId],
      };
    });
  }, []);

  const clearRubricChecks = useCallback(() => {
    setState((prev) => ({ ...prev, checkedRubricIds: [] }));
  }, []);

  const exportProgressJson = useCallback((): string => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgressJson = useCallback(
    (json: string): { ok: boolean; error?: string } => {
      try {
        const parsed: unknown = JSON.parse(json);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { ok: false, error: 'Invalid JSON structure: expected an object.' };
        }
        const record = parsed as Record<string, unknown>;

        const mastery: Record<string, MasteryStatus> = {};
        if (record.mastery && typeof record.mastery === 'object') {
          for (const [key, val] of Object.entries(record.mastery as Record<string, unknown>)) {
            if (val === 'unstarted' || val === 'reviewing' || val === 'mastered') {
              mastery[key] = val;
            }
          }
        }

        const bookmarks = Array.isArray(record.bookmarks)
          ? Array.from(
              new Set(record.bookmarks.filter((item): item is string => typeof item === 'string'))
            )
          : [];

        const notes: Record<string, string> = {};
        if (record.notes && typeof record.notes === 'object') {
          for (const [key, val] of Object.entries(record.notes as Record<string, unknown>)) {
            if (typeof val === 'string' && val.length > 0) {
              notes[key] = val;
            }
          }
        }

        const checkedRubricIds = Array.isArray(record.checkedRubricIds)
          ? Array.from(
              new Set(
                record.checkedRubricIds.filter((item): item is string => typeof item === 'string')
              )
            )
          : [];

        setState((prev) => ({
          mastery,
          bookmarks,
          notes,
          studyMode: typeof record.studyMode === 'boolean' ? record.studyMode : prev.studyMode,
          theme:
            record.theme === 'dark' || record.theme === 'light' ? record.theme : prev.theme,
          checkedRubricIds,
        }));
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : 'Failed to parse JSON.',
        };
      }
    },
    []
  );

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      mastery: {},
      bookmarks: [],
      notes: {},
      studyMode: prev.studyMode,
      theme: prev.theme,
      checkedRubricIds: [],
    }));
  }, []);

  return {
    progress: state,
    getMastery,
    setMastery,
    isBookmarked,
    toggleBookmark,
    getNote,
    setNote,
    setStudyMode,
    toggleStudyMode,
    setTheme,
    toggleTheme,
    isRubricChecked,
    toggleRubricItem,
    clearRubricChecks,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
