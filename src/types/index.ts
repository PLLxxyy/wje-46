export interface Book {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  color: string;
  createdAt: string;
  status: 'reading' | 'finished';
}

export type TransportType = 'subway' | 'bus' | 'car' | 'bike' | 'walk' | 'other';

export interface CommuteRecord {
  id: string;
  bookId: string;
  date: string;
  transport: TransportType;
  duration: number;
  startPage: number;
  endPage: number;
  pagesRead: number;
  notes?: string;
  createdAt: string;
}

export interface StreakInfo {
  currentStreak: number;
  longestStreak: number;
  lastReadDate: string | null;
  todayRead: boolean;
}

export interface BookProgress {
  bookId: string;
  progress: number;
  pagesRead: number;
  lastReadPage: number;
}

export interface ReadingStats {
  totalBooks: number;
  totalPages: number;
  totalDuration: number;
  totalRecords: number;
  currentStreak: number;
  longestStreak: number;
  mostUsedTransport: TransportType;
  transportStats: Record<TransportType, number>;
  booksProgress: BookProgress[];
}

export interface MonthlyReport {
  year: number;
  month: number;
  totalPages: number;
  totalDuration: number;
  totalRecords: number;
  booksRead: {
    book: Book;
    pagesRead: number;
    duration: number;
  }[];
  transportStats: Record<TransportType, number>;
  mostUsedTransport: TransportType;
  dailyRecords: Record<string, number>;
}

export interface YearlyReport {
  year: number;
  totalPages: number;
  totalDuration: number;
  totalRecords: number;
  totalBooks: number;
  booksRead: {
    book: Book;
    pagesRead: number;
    duration: number;
  }[];
  finishedBooks: Book[];
  monthlyBreakdown: {
    month: number;
    pages: number;
    duration: number;
  }[];
  topBook: {
    book: Book;
    pagesRead: number;
  };
  transportStats: Record<TransportType, number>;
  averagePerDay: number;
}

export interface TransportOption {
  value: TransportType;
  label: string;
  icon: string;
  color: string;
}
