import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { CHAPTERS } from '../data/chapters';
import { CHECKLIST_ITEMS } from '../data/checklist';

const STORAGE_KEY = 'li_b2b_course_v1';

export interface BookmarkItem {
  id: string;
  type: 'chapter' | 'section' | 'template' | 'term' | 'case';
  title: string;
  subtitle: string;
  route: string;
  targetId?: string;
  createdAt: string;
}

export interface LastVisitedRecord {
  chapterSlug?: string;
  sectionId?: string;
  route: string;
  title: string;
  updatedAt: string;
}

export type FontSizeOption = 'sm' | 'md' | 'lg';

interface PersistedState {
  completedChapters: string[];
  completedSections: string[];
  bookmarks: BookmarkItem[];
  keyPoints: string[];
  notes: Record<string, string>;
  checkedItems: string[];
  lastVisited: LastVisitedRecord | null;
  fontSize: FontSizeOption;
}

const DEFAULT_STATE: PersistedState = {
  completedChapters: [],
  completedSections: [],
  bookmarks: [],
  keyPoints: [],
  notes: {},
  checkedItems: [],
  lastVisited: null,
  fontSize: 'md',
};

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      completedSections: Array.isArray(parsed.completedSections) ? parsed.completedSections : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      checkedItems: Array.isArray(parsed.checkedItems) ? parsed.checkedItems : [],
      lastVisited: parsed.lastVisited ?? null,
      fontSize: parsed.fontSize === 'sm' || parsed.fontSize === 'lg' ? parsed.fontSize : 'md',
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface LearningContextValue extends PersistedState {
  overallProgressPct: number;
  checklistProgressPct: number;
  toggleChapterComplete: (slug: string) => void;
  toggleSectionComplete: (sectionId: string) => void;
  toggleBookmark: (item: Omit<BookmarkItem, 'createdAt'>) => void;
  isBookmarked: (id: string) => boolean;
  toggleKeyPoint: (sectionId: string) => void;
  isKeyPoint: (sectionId: string) => boolean;
  setChapterNote: (chapterSlug: string, text: string) => void;
  toggleChecklistItem: (itemId: string) => void;
  setLastVisited: (record: Omit<LastVisitedRecord, 'updatedAt'>) => void;
  setFontSize: (size: FontSizeOption) => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => boolean;
  resetAllProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [state]);

  const toggleChapterComplete = useCallback((slug: string) => {
    setState((prev) => {
      const exists = prev.completedChapters.includes(slug);
      const chapter = CHAPTERS.find((c) => c.slug === slug);
      const sectionIds = chapter ? chapter.sections.map((s) => s.id) : [];

      const completedChapters = exists
        ? prev.completedChapters.filter((s) => s !== slug)
        : [...prev.completedChapters, slug];

      const completedSections = exists
        ? prev.completedSections.filter((id) => !sectionIds.includes(id))
        : Array.from(new Set([...prev.completedSections, ...sectionIds]));

      return { ...prev, completedChapters, completedSections };
    });
  }, []);

  const toggleSectionComplete = useCallback((sectionId: string) => {
    setState((prev) => {
      const exists = prev.completedSections.includes(sectionId);
      const completedSections = exists
        ? prev.completedSections.filter((id) => id !== sectionId)
        : [...prev.completedSections, sectionId];

      // Auto-sync chapter completion if all sections in that chapter are completed
      const completedChapters = CHAPTERS.filter((ch) =>
        ch.sections.length > 0 && ch.sections.every((sec) => completedSections.includes(sec.id))
      ).map((ch) => ch.slug);

      return { ...prev, completedSections, completedChapters };
    });
  }, []);

  const toggleBookmark = useCallback((item: Omit<BookmarkItem, 'createdAt'>) => {
    setState((prev) => {
      const exists = prev.bookmarks.some((b) => b.id === item.id);
      const bookmarks = exists
        ? prev.bookmarks.filter((b) => b.id !== item.id)
        : [{ ...item, createdAt: new Date().toISOString() }, ...prev.bookmarks];
      return { ...prev, bookmarks };
    });
  }, []);

  const isBookmarked = useCallback(
    (id: string) => state.bookmarks.some((b) => b.id === id),
    [state.bookmarks]
  );

  const toggleKeyPoint = useCallback((sectionId: string) => {
    setState((prev) => {
      const exists = prev.keyPoints.includes(sectionId);
      const keyPoints = exists
        ? prev.keyPoints.filter((id) => id !== sectionId)
        : [...prev.keyPoints, sectionId];
      return { ...prev, keyPoints };
    });
  }, []);

  const isKeyPoint = useCallback(
    (sectionId: string) => state.keyPoints.includes(sectionId),
    [state.keyPoints]
  );

  const setChapterNote = useCallback((chapterSlug: string, text: string) => {
    setState((prev) => {
      const nextNotes = { ...prev.notes };
      if (!text.trim()) {
        delete nextNotes[chapterSlug];
      } else {
        nextNotes[chapterSlug] = text;
      }
      return { ...prev, notes: nextNotes };
    });
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setState((prev) => {
      const exists = prev.checkedItems.includes(itemId);
      const checkedItems = exists
        ? prev.checkedItems.filter((id) => id !== itemId)
        : [...prev.checkedItems, itemId];
      return { ...prev, checkedItems };
    });
  }, []);

  const setLastVisited = useCallback((record: Omit<LastVisitedRecord, 'updatedAt'>) => {
    setState((prev) => ({
      ...prev,
      lastVisited: { ...record, updatedAt: new Date().toISOString() },
    }));
  }, []);

  const setFontSize = useCallback((fontSize: FontSizeOption) => {
    setState((prev) => ({ ...prev, fontSize }));
  }, []);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        app: 'linkedin-overseas-course',
        version: 1,
        exportedAt: new Date().toISOString(),
        data: state,
      },
      null,
      2
    );
  }, [state]);

  const importBackupJson = useCallback((jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as { data?: Partial<PersistedState> } & Partial<PersistedState>;
      const payload = parsed.data ?? parsed;
      if (!payload || typeof payload !== 'object') return false;
      setState({
        completedChapters: Array.isArray(payload.completedChapters) ? payload.completedChapters : [],
        completedSections: Array.isArray(payload.completedSections) ? payload.completedSections : [],
        bookmarks: Array.isArray(payload.bookmarks) ? payload.bookmarks : [],
        keyPoints: Array.isArray(payload.keyPoints) ? payload.keyPoints : [],
        notes: payload.notes && typeof payload.notes === 'object' ? payload.notes : {},
        checkedItems: Array.isArray(payload.checkedItems) ? payload.checkedItems : [],
        lastVisited: payload.lastVisited ?? null,
        fontSize: payload.fontSize === 'sm' || payload.fontSize === 'lg' ? payload.fontSize : 'md',
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const overallProgressPct = useMemo(() => {
    const totalSections = CHAPTERS.reduce((sum, ch) => sum + ch.sections.length, 0);
    if (totalSections === 0) return 0;
    const validCompleted = state.completedSections.filter((id) =>
      CHAPTERS.some((ch) => ch.sections.some((sec) => sec.id === id))
    ).length;
    return Math.round((validCompleted / totalSections) * 100);
  }, [state.completedSections]);

  const checklistProgressPct = useMemo(() => {
    if (CHECKLIST_ITEMS.length === 0) return 0;
    const validChecked = state.checkedItems.filter((id) =>
      CHECKLIST_ITEMS.some((item) => item.id === id)
    ).length;
    return Math.round((validChecked / CHECKLIST_ITEMS.length) * 100);
  }, [state.checkedItems]);

  const value = useMemo<LearningContextValue>(
    () => ({
      ...state,
      overallProgressPct,
      checklistProgressPct,
      toggleChapterComplete,
      toggleSectionComplete,
      toggleBookmark,
      isBookmarked,
      toggleKeyPoint,
      isKeyPoint,
      setChapterNote,
      toggleChecklistItem,
      setLastVisited,
      setFontSize,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    }),
    [
      state,
      overallProgressPct,
      checklistProgressPct,
      toggleChapterComplete,
      toggleSectionComplete,
      toggleBookmark,
      isBookmarked,
      toggleKeyPoint,
      isKeyPoint,
      setChapterNote,
      toggleChecklistItem,
      setLastVisited,
      setFontSize,
      exportBackupJson,
      importBackupJson,
      resetAllProgress,
    ]
  );

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearningStore(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearningStore must be used inside LearningProvider');
  }
  return ctx;
}
