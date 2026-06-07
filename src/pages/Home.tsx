import { NavLink } from 'react-router-dom';
import { Flame, BookOpen, Clock, Train, CheckCircle2, Plus, TrendingUp } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useStats } from '@/hooks/useStats';
import { formatDuration, getTransportInfo, getTodayStr } from '@/utils';
import { cn } from '@/lib/utils';

export default function Home() {
  const { books, streak } = useStore();
  const { readingStats, booksProgress } = useStats();
  const todayStr = getTodayStr();

  const readingBooks = books.filter(b => b.status === 'reading');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl p-6 text-white shadow-soft-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm">连续阅读</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold font-serif">{streak.currentStreak}</span>
                <span className="text-lg">天</span>
              </div>
            </div>
            <div className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full",
              streak.todayRead ? "bg-white/20" : "bg-white/10"
            )}>
              {streak.todayRead ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="text-sm font-medium">今日已打卡</span>
                </>
              ) : (
                <>
                  <Flame className="w-5 h-5 animate-flame" />
                  <span className="text-sm font-medium">今日待打卡</span>
                </>
              )}
            </div>
          </div>
          
          {streak.longestStreak > 0 && (
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>最长连续 {streak.longestStreak} 天</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-4 shadow-soft text-center">
          <div className="w-10 h-10 mx-auto mb-2 bg-green-100 rounded-full flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold text-brown-700">{readingStats.totalPages}</p>
          <p className="text-xs text-brown-500">总页数</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-soft text-center">
          <div className="w-10 h-10 mx-auto mb-2 bg-orange-100 rounded-full flex items-center justify-center">
            <Clock className="w-5 h-5 text-orange-400" />
          </div>
          <p className="text-2xl font-bold text-brown-700">{formatDuration(readingStats.totalDuration)}</p>
          <p className="text-xs text-brown-500">总时长</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-soft text-center">
          <div className="w-10 h-10 mx-auto mb-2 bg-brown-100 rounded-full flex items-center justify-center">
            <Train className="w-5 h-5 text-brown-500" />
          </div>
          <p className="text-2xl font-bold text-brown-700">{getTransportInfo(readingStats.mostUsedTransport).label}</p>
          <p className="text-xs text-brown-500">最常乘坐</p>
        </div>
      </div>

      <div className="flex gap-3">
        <NavLink
          to="/records"
          className="flex-1 bg-brown-500 hover:bg-brown-600 text-white rounded-xl py-4 px-4 flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-soft-lg active:scale-98"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">记录阅读</span>
        </NavLink>
        <NavLink
          to="/books"
          className="flex-1 bg-white hover:bg-cream-50 text-brown-700 rounded-xl py-4 px-4 flex items-center justify-center gap-2 border border-cream-200 transition-all duration-300 hover:shadow-soft active:scale-98"
        >
          <BookOpen className="w-5 h-5" />
          <span className="font-medium">添加新书</span>
        </NavLink>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg font-semibold text-brown-700">正在阅读</h2>
          <NavLink to="/books" className="text-sm text-brown-500 hover:text-brown-700">
            查看全部 →
          </NavLink>
        </div>
        
        {readingBooks.length === 0 ? (
          <NavLink
            to="/books"
            className="block bg-white rounded-xl p-8 shadow-soft text-center border-2 border-dashed border-cream-200 hover:border-brown-300 transition-colors"
          >
            <div className="w-16 h-16 mx-auto mb-3 bg-cream-100 rounded-full flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-brown-400" />
            </div>
            <p className="text-brown-600 font-medium">还没有正在读的书</p>
            <p className="text-sm text-brown-400 mt-1">点击添加你的第一本书</p>
          </NavLink>
        ) : (
          <div className="space-y-3">
            {readingBooks.slice(0, 3).map((book, index) => {
              const progress = booksProgress.find(p => p.bookId === book.id);
              return (
                <div
                  key={book.id}
                  className="bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-20 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-serif text-2xl shadow-soft"
                      style={{ backgroundColor: book.color }}
                    >
                      {book.title.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-brown-700 truncate">{book.title}</h3>
                      <p className="text-sm text-brown-500">{book.author}</p>
                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-brown-500 mb-1">
                          <span>进度</span>
                          <span className="font-medium text-brown-700">{progress?.progress || 0}%</span>
                        </div>
                        <div className="h-2 bg-cream-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 ease-out"
                            style={{
                              width: `${progress?.progress || 0}%`,
                              backgroundColor: '#4A6350'
                            }}
                          />
                        </div>
                        <p className="text-xs text-brown-400 mt-1">
                          {progress?.pagesRead || 0} / {book.totalPages} 页
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
