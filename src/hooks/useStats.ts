import { useMemo } from 'react';
import { useStore } from '@/store/useStore';
import type { ReadingStats, MonthlyReport, YearlyReport, TransportType, BookProgress } from '@/types';
import { TRANSPORT_OPTIONS } from '@/utils';

export const useStats = () => {
  const { books, records, streak } = useStore();

  const booksProgress = useMemo((): BookProgress[] => {
    return books.map(book => {
      const bookRecords = records.filter(r => r.bookId === book.id);
      const pagesRead = bookRecords.reduce((sum, r) => sum + r.pagesRead, 0);
      const lastReadPage = bookRecords.length > 0 
        ? Math.max(...bookRecords.map(r => r.endPage))
        : 0;
      const progress = book.totalPages > 0 
        ? Math.min(100, Math.round((pagesRead / book.totalPages) * 100))
        : 0;
      
      return {
        bookId: book.id,
        progress,
        pagesRead,
        lastReadPage,
      };
    });
  }, [books, records]);

  const transportStats = useMemo(() => {
    const stats: Record<TransportType, number> = {
      subway: 0, bus: 0, car: 0, bike: 0, walk: 0, other: 0,
    };
    records.forEach(r => {
      stats[r.transport]++;
    });
    return stats;
  }, [records]);

  const mostUsedTransport = useMemo((): TransportType => {
    let maxCount = 0;
    let maxType: TransportType = 'subway';
    Object.entries(transportStats).forEach(([type, count]) => {
      if (count > maxCount) {
        maxCount = count;
        maxType = type as TransportType;
      }
    });
    return maxType;
  }, [transportStats]);

  const readingStats = useMemo((): ReadingStats => {
    const totalPages = records.reduce((sum, r) => sum + r.pagesRead, 0);
    const totalDuration = records.reduce((sum, r) => sum + r.duration, 0);

    return {
      totalBooks: books.length,
      totalPages,
      totalDuration,
      totalRecords: records.length,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      mostUsedTransport,
      transportStats,
      booksProgress,
    };
  }, [books, records, streak, mostUsedTransport, transportStats, booksProgress]);

  const getMonthlyReport = (year: number, month: number): MonthlyReport => {
    const monthRecords = records.filter(r => {
      const d = new Date(r.date);
      return d.getFullYear() === year && d.getMonth() === month - 1;
    });

    const totalPages = monthRecords.reduce((sum, r) => sum + r.pagesRead, 0);
    const totalDuration = monthRecords.reduce((sum, r) => sum + r.duration, 0);

    const bookStats = new Map<string, { pagesRead: number; duration: number }>();
    monthRecords.forEach(r => {
      const existing = bookStats.get(r.bookId) || { pagesRead: 0, duration: 0 };
      bookStats.set(r.bookId, {
        pagesRead: existing.pagesRead + r.pagesRead,
        duration: existing.duration + r.duration,
      });
    });

    const booksRead = Array.from(bookStats.entries())
      .map(([bookId, stats]) => ({
        book: books.find(b => b.id === bookId)!,
        pagesRead: stats.pagesRead,
        duration: stats.duration,
      }))
      .filter(item => item.book)
      .sort((a, b) => b.pagesRead - a.pagesRead);

    const mStats: Record<TransportType, number> = {
      subway: 0, bus: 0, car: 0, bike: 0, walk: 0, other: 0,
    };
    monthRecords.forEach(r => {
      mStats[r.transport]++;
    });

    let mMaxCount = 0;
    let mMaxType: TransportType = 'subway';
    Object.entries(mStats).forEach(([type, count]) => {
      if (count > mMaxCount) {
        mMaxCount = count;
        mMaxType = type as TransportType;
      }
    });

    const dailyRecords: Record<string, number> = {};
    monthRecords.forEach(r => {
      dailyRecords[r.date] = (dailyRecords[r.date] || 0) + r.pagesRead;
    });

    return {
      year,
      month,
      totalPages,
      totalDuration,
      totalRecords: monthRecords.length,
      booksRead,
      transportStats: mStats,
      mostUsedTransport: mMaxType,
      dailyRecords,
    };
  };

  const getYearlyReport = (year: number): YearlyReport => {
    const yearRecords = records.filter(r => {
      const d = new Date(r.date);
      return d.getFullYear() === year;
    });

    const totalPages = yearRecords.reduce((sum, r) => sum + r.pagesRead, 0);
    const totalDuration = yearRecords.reduce((sum, r) => sum + r.duration, 0);

    const monthlyBreakdown: { month: number; pages: number; duration: number }[] = [];
    for (let m = 1; m <= 12; m++) {
      const monthRecs = yearRecords.filter(r => {
        const d = new Date(r.date);
        return d.getMonth() === m - 1;
      });
      monthlyBreakdown.push({
        month: m,
        pages: monthRecs.reduce((sum, r) => sum + r.pagesRead, 0),
        duration: monthRecs.reduce((sum, r) => sum + r.duration, 0),
      });
    }

    const bookStats = new Map<string, { pagesRead: number; duration: number }>();
    yearRecords.forEach(r => {
      const existing = bookStats.get(r.bookId) || { pagesRead: 0, duration: 0 };
      bookStats.set(r.bookId, {
        pagesRead: existing.pagesRead + r.pagesRead,
        duration: existing.duration + r.duration,
      });
    });

    const booksRead = Array.from(bookStats.entries())
      .map(([bookId, stats]) => ({
        book: books.find(b => b.id === bookId)!,
        pagesRead: stats.pagesRead,
        duration: stats.duration,
      }))
      .filter(item => item.book)
      .sort((a, b) => b.pagesRead - a.pagesRead);

    let topBookId = '';
    let topPages = 0;
    bookStats.forEach((stats, bookId) => {
      if (stats.pagesRead > topPages) {
        topPages = stats.pagesRead;
        topBookId = bookId;
      }
    });

    const finishedBooks = books.filter(b => {
      if (b.status !== 'finished') return false;
      const bookRecords = records.filter(r => r.bookId === b.id);
      return bookRecords.some(r => {
        const d = new Date(r.date);
        return d.getFullYear() === year;
      });
    });

    const yStats: Record<TransportType, number> = {
      subway: 0, bus: 0, car: 0, bike: 0, walk: 0, other: 0,
    };
    yearRecords.forEach(r => {
      yStats[r.transport]++;
    });

    const uniqueDays = new Set(yearRecords.map(r => r.date)).size;
    const averagePerDay = uniqueDays > 0 ? Math.round(totalPages / uniqueDays) : 0;

    return {
      year,
      totalPages,
      totalDuration,
      totalRecords: yearRecords.length,
      totalBooks: booksRead.length,
      booksRead,
      finishedBooks,
      monthlyBreakdown,
      topBook: {
        book: books.find(b => b.id === topBookId) || books[0],
        pagesRead: topPages,
      },
      transportStats: yStats,
      averagePerDay,
    };
  };

  return {
    readingStats,
    booksProgress,
    transportStats,
    mostUsedTransport,
    getMonthlyReport,
    getYearlyReport,
    TRANSPORT_OPTIONS,
  };
};
