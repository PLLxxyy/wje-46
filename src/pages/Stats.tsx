import { Train, Bus, Car, Bike, Footprints, CircleDot, BookOpen, Clock, TrendingUp, Flame } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useStats } from '@/hooks/useStats';
import { TRANSPORT_OPTIONS, formatDuration } from '@/utils';
import { cn } from '@/lib/utils';
import type { TransportType } from '@/types';

const transportIcons: Record<string, typeof Train> = {
  subway: Train,
  bus: Bus,
  car: Car,
  bike: Bike,
  walk: Footprints,
  other: CircleDot,
};

export default function Stats() {
  const { books, streak } = useStore();
  const { readingStats, booksProgress, transportStats } = useStats();

  const totalTransportCount = Object.values(transportStats).reduce((a, b) => a + b, 0);

  const getBookById = (id: string) => books.find(b => b.id === id);

  const sortedBooksProgress = [...booksProgress]
    .filter(p => p.pagesRead > 0)
    .sort((a, b) => b.pagesRead - a.pagesRead);

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="font-serif text-xl font-semibold text-brown-700">阅读统计</h2>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-5 text-white shadow-soft-lg">
          <div className="flex items-center gap-2 mb-2 text-white/80">
            <Flame className="w-5 h-5" />
            <span className="text-sm">连续阅读</span>
          </div>
          <p className="text-4xl font-bold font-serif">{streak.currentStreak}</p>
          <p className="text-white/80 text-sm">天</p>
        </div>
        <div className="bg-gradient-to-br from-green-400 to-green-500 rounded-2xl p-5 text-white shadow-soft-lg">
          <div className="flex items-center gap-2 mb-2 text-white/80">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm">最长连续</span>
          </div>
          <p className="text-4xl font-bold font-serif">{streak.longestStreak}</p>
          <p className="text-white/80 text-sm">天</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-soft text-center">
          <div className="w-10 h-10 mx-auto mb-2 bg-brown-100 rounded-full flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-brown-500" />
          </div>
          <p className="text-2xl font-bold text-brown-700">{readingStats.totalBooks}</p>
          <p className="text-xs text-brown-500">本书籍</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-soft text-center">
          <div className="w-10 h-10 mx-auto mb-2 bg-green-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-brown-700">{readingStats.totalPages}</p>
          <p className="text-xs text-brown-500">总页数</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-soft text-center">
          <div className="w-10 h-10 mx-auto mb-2 bg-orange-100 rounded-full flex items-center justify-center">
            <Clock className="w-5 h-5 text-orange-400" />
          </div>
          <p className="text-2xl font-bold text-brown-700">{Math.round(readingStats.totalDuration / 60)}</p>
          <p className="text-xs text-brown-500">小时</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-soft">
        <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brown-500" />
          书籍阅读进度
        </h3>
        
        {sortedBooksProgress.length === 0 ? (
          <div className="text-center py-8 text-brown-500">
            <p>还没有阅读记录</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedBooksProgress.map((progress, index) => {
              const book = getBookById(progress.bookId);
              if (!book) return null;
              
              return (
                <div key={progress.bookId} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-serif flex-shrink-0"
                      style={{ backgroundColor: book.color }}
                    >
                      {book.title.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-brown-700 truncate">{book.title}</p>
                        <span className="text-sm font-semibold text-brown-600">{progress.progress}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-3 bg-cream-200 rounded-full overflow-hidden ml-11">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${progress.progress}%`,
                        backgroundColor: book.color,
                      }}
                    />
                  </div>
                  <p className="text-xs text-brown-400 mt-1 ml-11">
                    已读 {progress.pagesRead} / {book.totalPages} 页
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-soft">
        <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
          <Train className="w-5 h-5 text-brown-500" />
          通勤方式分布
        </h3>
        
        {totalTransportCount === 0 ? (
          <div className="text-center py-8 text-brown-500">
            <p>还没有通勤记录</p>
          </div>
        ) : (
          <div className="space-y-4">
            {TRANSPORT_OPTIONS.map((option, index) => {
              const count = transportStats[option.value as TransportType] || 0;
              const percentage = totalTransportCount > 0 ? Math.round((count / totalTransportCount) * 100) : 0;
              const Icon = transportIcons[option.value];
              
              return (
                <div key={option.value} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white flex-shrink-0"
                      style={{ backgroundColor: option.color }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-brown-700">{option.label}</span>
                        <span className="text-sm font-medium text-brown-600">
                          {count} 次 ({percentage}%)
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="h-2 bg-cream-200 rounded-full overflow-hidden ml-11">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: option.color,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="bg-gradient-to-br from-brown-500 to-brown-600 rounded-2xl p-5 text-white shadow-soft-lg">
        <h3 className="font-serif text-lg font-semibold mb-3">📊 累计统计</h3>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2 border-b border-white/20">
            <span className="text-white/80">累计阅读次数</span>
            <span className="font-semibold">{readingStats.totalRecords} 次</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/20">
            <span className="text-white/80">累计阅读时长</span>
            <span className="font-semibold">{formatDuration(readingStats.totalDuration)}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-white/20">
            <span className="text-white/80">累计阅读页数</span>
            <span className="font-semibold">{readingStats.totalPages} 页</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-white/80">平均每次阅读</span>
            <span className="font-semibold">
              {readingStats.totalRecords > 0 
                ? Math.round(readingStats.totalPages / readingStats.totalRecords) 
                : 0} 页
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
