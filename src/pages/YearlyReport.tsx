import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, ChevronLeft, ChevronRight, Train, Bus, Car, Bike, Footprints, CircleDot, BookOpen, Clock, Flame, Trophy, Star, TrendingUp } from 'lucide-react';
import { useStats } from '@/hooks/useStats';
import { useStore } from '@/store/useStore';
import { TRANSPORT_OPTIONS, getMonthName, formatDuration } from '@/utils';
import type { TransportType } from '@/types';

const transportIcons: Record<string, typeof Train> = {
  subway: Train,
  bus: Bus,
  car: Car,
  bike: Bike,
  walk: Footprints,
  other: CircleDot,
};

export default function YearlyReport() {
  const navigate = useNavigate();
  const { streak } = useStore();
  const { getYearlyReport } = useStats();
  
  const now = new Date();
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());

  const report = getYearlyReport(selectedYear);
  const maxMonthlyPages = Math.max(...report.monthlyBreakdown.map(m => m.pages), 1);

  const prevYear = () => setSelectedYear(prev => prev - 1);
  const nextYear = () => setSelectedYear(prev => prev + 1);

  return (
    <div className="min-h-screen bg-cream-100">
      <div className="sticky top-0 z-10 bg-cream-100/95 backdrop-blur-sm border-b border-cream-200">
        <div className="container max-w-2xl py-3 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-cream-200 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-brown-600" />
          </button>
          <div className="flex items-center gap-4">
            <button onClick={prevYear} className="p-1 hover:bg-cream-200 rounded-full transition-colors">
              <ChevronLeft className="w-5 h-5 text-brown-600" />
            </button>
            <span className="font-serif text-xl font-semibold text-brown-700">
              {selectedYear}年度报告
            </span>
            <button onClick={nextYear} className="p-1 hover:bg-cream-200 rounded-full transition-colors">
              <ChevronRight className="w-5 h-5 text-brown-600" />
            </button>
          </div>
          <button
            onClick={() => window.print()}
            className="p-2 hover:bg-cream-200 rounded-full transition-colors"
          >
            <Download className="w-5 h-5 text-brown-600" />
          </button>
        </div>
      </div>

      <div id="yearly-report" className="container max-w-2xl py-8 px-4">
        {report.totalRecords === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-cream-200 rounded-full flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-brown-400" />
            </div>
            <h2 className="text-2xl font-serif text-brown-700 mb-2">这一年还没有记录</h2>
            <p className="text-brown-500">开始记录你的通勤阅读吧</p>
          </div>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-br from-brown-600 via-brown-700 to-brown-800 rounded-3xl p-8 text-white text-center relative overflow-hidden shadow-soft-xl">
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white -translate-y-1/3 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white translate-y-1/3 -translate-x-1/3" />
              </div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-yellow-300" />
                </div>
                <p className="text-cream-200 text-sm tracking-widest mb-2">ANNUAL READING REPORT</p>
                <h1 className="font-serif text-5xl font-bold mb-2">{selectedYear}</h1>
                <p className="text-cream-200">年度阅读总结</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-6 shadow-soft text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-green-100 rounded-2xl flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-green-600" />
                </div>
                <p className="text-4xl font-bold font-serif text-brown-700">{report.totalPages}</p>
                <p className="text-sm text-brown-500">总阅读页数</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-soft text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-orange-100 rounded-2xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-orange-500" />
                </div>
                <p className="text-4xl font-bold font-serif text-brown-700">{Math.round(report.totalDuration / 60)}</p>
                <p className="text-sm text-brown-500">总小时数</p>
                <p className="text-xs text-brown-400 mt-1">({formatDuration(report.totalDuration)})</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-soft text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-brown-100 rounded-2xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-brown-500" />
                </div>
                <p className="text-4xl font-bold font-serif text-brown-700">{report.totalBooks}</p>
                <p className="text-sm text-brown-500">阅读书籍</p>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-soft text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-pink-100 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-pink-500" />
                </div>
                <p className="text-4xl font-bold font-serif text-brown-700">{report.averagePerDay}</p>
                <p className="text-sm text-brown-500">日均页数</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-2xl p-6 text-white shadow-soft-lg">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Flame className="w-9 h-9" />
                </div>
                <div className="flex-1">
                  <p className="text-white/80 text-sm">今年最长连续阅读</p>
                  <p className="text-4xl font-bold font-serif">{streak.longestStreak} 天</p>
                </div>
                {streak.longestStreak >= 30 && (
                  <div className="text-right">
                    <span className="inline-block bg-white/20 text-white text-sm px-4 py-2 rounded-full font-medium">
                      🏆 月度达人
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <h3 className="font-serif text-lg font-semibold text-brown-700 mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                月度阅读趋势
              </h3>
              <div className="flex items-end justify-between h-48 gap-1">
                {report.monthlyBreakdown.map((month, index) => {
                  const height = maxMonthlyPages > 0 ? (month.pages / maxMonthlyPages) * 100 : 0;
                  const isCurrentMonth = new Date().getMonth() + 1 === month.month && selectedYear === new Date().getFullYear();
                  return (
                    <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                      <div className="w-full flex flex-col justify-end h-36">
                        <div
                          className={cn(
                            "w-full rounded-t-lg transition-all duration-1000 ease-out animate-slide-up",
                            isCurrentMonth ? "bg-gradient-to-t from-orange-500 to-orange-400" : "bg-gradient-to-t from-brown-400 to-brown-300"
                          )}
                          style={{
                            height: `${Math.max(height, 5)}%`,
                            animationDelay: `${index * 80}ms`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-brown-500">{getMonthName(month.month).charAt(0)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between mt-2 text-xs text-brown-400">
                <span>1月</span>
                <span>6月</span>
                <span>12月</span>
              </div>
            </div>

            {report.topBook.book && (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100">
                <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  年度最爱书籍
                </h3>
                <div className="flex items-center gap-4">
                  <div
                    className="w-20 h-28 rounded-xl flex items-center justify-center text-white font-serif text-3xl shadow-soft-lg flex-shrink-0"
                    style={{ backgroundColor: report.topBook.book.color }}
                  >
                    {report.topBook.book.title.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-green-600 mb-1">本年度阅读最多</p>
                    <h4 className="font-serif text-xl font-bold text-brown-700 truncate mb-1">
                      {report.topBook.book.title}
                    </h4>
                    <p className="text-sm text-brown-500">{report.topBook.book.author}</p>
                    <p className="text-lg font-bold text-green-600 mt-2">
                      {report.topBook.pagesRead} 页
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-brown-500" />
                年度完整书单 ({report.booksRead.length}本)
              </h3>
              <div className="space-y-3">
                {report.booksRead.map((item, index) => (
                  <div
                    key={item.book.id}
                    className="bg-cream-50 rounded-xl p-4 hover:bg-cream-100 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-14 h-20 rounded-lg flex items-center justify-center text-white font-serif text-2xl shadow-soft flex-shrink-0"
                        style={{ backgroundColor: item.book.color }}
                      >
                        {item.book.title.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-brown-700 truncate">{item.book.title}</h4>
                        <p className="text-sm text-brown-500">{item.book.author}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-brown-600 font-medium">{item.pagesRead} 页</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-orange-500" />
                            <span className="text-sm text-brown-600">{formatDuration(item.duration)}</span>
                          </div>
                          <div className="ml-auto">
                            <span className="text-xs bg-cream-200 text-brown-600 px-2 py-1 rounded-md">
                              {Math.round((item.pagesRead / item.book.totalPages) * 100)}%
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 h-1.5 bg-cream-200 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700 ease-out"
                            style={{
                              width: `${Math.min(100, (item.pagesRead / item.book.totalPages) * 100)}%`,
                              backgroundColor: item.book.color,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-cream-200 text-center">
                <p className="text-sm text-brown-500">
                  年度合计：<span className="font-bold text-brown-700">{report.totalPages}</span> 页 · 
                  <span className="font-bold text-brown-700"> {formatDuration(report.totalDuration)}</span>
                </p>
              </div>
            </div>

            {report.finishedBooks.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-soft">
                <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  已读完 ({report.finishedBooks.length}本)
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {report.finishedBooks.map((book, index) => (
                    <div
                      key={book.id}
                      className="text-center animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div
                        className="w-full aspect-[3/4] rounded-lg flex items-center justify-center text-white font-serif text-xl mb-2 shadow-soft mx-auto"
                        style={{ backgroundColor: book.color, maxWidth: '60px' }}
                      >
                        {book.title.charAt(0)}
                      </div>
                      <p className="text-xs text-brown-600 truncate">{book.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
                <Train className="w-5 h-5 text-brown-500" />
                通勤方式统计
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {TRANSPORT_OPTIONS.map(opt => {
                  const count = report.transportStats[opt.value as TransportType] || 0;
                  if (count === 0) return null;
                  const Icon = transportIcons[opt.value];
                  return (
                    <div
                      key={opt.value}
                      className="text-center p-4 bg-cream-50 rounded-xl"
                    >
                      <div
                        className="w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center text-white"
                        style={{ backgroundColor: opt.color }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <p className="text-2xl font-bold text-brown-700">{count}</p>
                      <p className="text-xs text-brown-500">{opt.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-brown-100 to-cream-200 rounded-2xl p-6 text-center">
              <p className="font-serif text-2xl text-brown-700 mb-2">
                📚 {selectedYear}年，谢谢你与书同行
              </p>
              <p className="text-brown-500 mb-4">
                共阅读 {report.totalPages} 页，约 {Math.round(report.totalPages / 300)} 本书的厚度
              </p>
              <div className="inline-block bg-white px-6 py-3 rounded-full shadow-soft">
                <p className="text-sm text-brown-600">
                  通勤读书 · 记录旅途上的阅读时光
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #yearly-report, #yearly-report * {
            visibility: visible;
          }
          #yearly-report {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .sticky {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}
