import { create } from 'zustand';
import type { Book, CommuteRecord, StreakInfo } from '@/types';
import { generateId, getTodayStr, isSameDay, isConsecutiveDay, calculatePagesRead, getBookColor } from '@/utils';

const STORAGE_KEYS = {
  BOOKS: 'commute_reader_books',
  RECORDS: 'commute_reader_records',
  STREAK: 'commute_reader_streak',
};

interface AppState {
  books: Book[];
  records: CommuteRecord[];
  streak: StreakInfo;
  init: () => void;
  addBook: (book: Omit<Book, 'id' | 'color' | 'createdAt' | 'status'>) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  addRecord: (record: Omit<CommuteRecord, 'id' | 'pagesRead' | 'createdAt'>) => void;
  deleteRecord: (id: string) => void;
  updateStreakOnAdd: (recordDate: string) => void;
}

const loadFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveToStorage = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

const defaultStreak: StreakInfo = {
  currentStreak: 0,
  longestStreak: 0,
  lastReadDate: null,
  todayRead: false,
};

const recalculateStreak = (records: CommuteRecord[]): StreakInfo => {
  const today = getTodayStr();
  const uniqueDates = Array.from(new Set(records.map(r => r.date))).sort((a, b) => b.localeCompare(a));
  
  if (uniqueDates.length === 0) {
    return { ...defaultStreak };
  }

  const todayRead = uniqueDates.some(d => isSameDay(d, today));
  const lastReadDate = uniqueDates[0];

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;
  let prevDate: string | null = null;

  const sortedDatesAsc = [...uniqueDates].sort();
  
  for (const date of sortedDatesAsc) {
    if (!prevDate) {
      tempStreak = 1;
    } else if (isConsecutiveDay(date, prevDate)) {
      tempStreak++;
    } else if (isSameDay(date, prevDate)) {
      // 同一天，不改变
    } else {
      tempStreak = 1;
    }
    longestStreak = Math.max(longestStreak, tempStreak);
    prevDate = date;
  }

  const lastRead = new Date(lastReadDate);
  const todayDate = new Date(today);
  const diffTime = todayDate.getTime() - lastRead.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0 || diffDays === 1) {
    currentStreak = tempStreak;
  } else {
    currentStreak = 0;
  }

  return {
    currentStreak,
    longestStreak,
    lastReadDate,
    todayRead,
  };
};

export const useStore = create<AppState>((set, get) => ({
  books: [],
  records: [],
  streak: defaultStreak,

  init: () => {
    const books = loadFromStorage<Book[]>(STORAGE_KEYS.BOOKS, []);
    const records = loadFromStorage<CommuteRecord[]>(STORAGE_KEYS.RECORDS, []);
    
    const streak = recalculateStreak(records);
    saveToStorage(STORAGE_KEYS.STREAK, streak);
    
    set({
      books,
      records,
      streak,
    });
  },

  addBook: (bookData) => {
    const newBook: Book = {
      ...bookData,
      id: generateId(),
      color: getBookColor(),
      createdAt: new Date().toISOString(),
      status: 'reading',
    };
    const books = [...get().books, newBook];
    saveToStorage(STORAGE_KEYS.BOOKS, books);
    set({ books });
  },

  updateBook: (id, updates) => {
    const books = get().books.map(book =>
      book.id === id ? { ...book, ...updates } : book
    );
    saveToStorage(STORAGE_KEYS.BOOKS, books);
    set({ books });
  },

  deleteBook: (id) => {
    const books = get().books.filter(book => book.id !== id);
    const records = get().records.filter(record => record.bookId !== id);
    saveToStorage(STORAGE_KEYS.BOOKS, books);
    saveToStorage(STORAGE_KEYS.RECORDS, records);
    set({ books, records });
  },

  addRecord: (recordData) => {
    const newRecord: CommuteRecord = {
      ...recordData,
      id: generateId(),
      pagesRead: calculatePagesRead(recordData.startPage, recordData.endPage),
      createdAt: new Date().toISOString(),
    };
    const records = [newRecord, ...get().records];
    saveToStorage(STORAGE_KEYS.RECORDS, records);
    set({ records });
    get().updateStreakOnAdd(recordData.date);
    
    const book = get().books.find(b => b.id === recordData.bookId);
    if (book && recordData.endPage >= book.totalPages) {
      get().updateBook(book.id, { status: 'finished' });
    }
  },

  deleteRecord: (id) => {
    const records = get().records.filter(record => record.id !== id);
    saveToStorage(STORAGE_KEYS.RECORDS, records);
    set({ records });
  },

  updateStreakOnAdd: (recordDate) => {
    const today = getTodayStr();
    const { streak } = get();
    const newStreak = { ...streak };

    if (isSameDay(recordDate, today)) {
      newStreak.todayRead = true;
    }

    if (!streak.lastReadDate) {
      newStreak.currentStreak = 1;
      newStreak.longestStreak = 1;
    } else if (isSameDay(recordDate, streak.lastReadDate)) {
      // 同一天打卡，不改变连续天数
    } else if (isConsecutiveDay(recordDate, streak.lastReadDate)) {
      newStreak.currentStreak = streak.currentStreak + 1;
      if (newStreak.currentStreak > streak.longestStreak) {
        newStreak.longestStreak = newStreak.currentStreak;
      }
    } else {
      const recordDateObj = new Date(recordDate);
      const lastReadObj = new Date(streak.lastReadDate);
      if (recordDateObj > lastReadObj) {
        newStreak.currentStreak = 1;
      }
    }

    const recordDateObj = new Date(recordDate);
    const lastReadObj = streak.lastReadDate ? new Date(streak.lastReadDate) : null;
    if (!lastReadObj || recordDateObj > lastReadObj) {
      newStreak.lastReadDate = recordDate;
    }

    saveToStorage(STORAGE_KEYS.STREAK, newStreak);
    set({ streak: newStreak });
  },
}));
