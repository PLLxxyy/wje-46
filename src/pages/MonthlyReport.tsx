import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, ChevronLeft, ChevronRight, Train, Bus, Car, Bike, Footprints, CircleDot, BookOpen, Clock, Flame, Calendar } from 'lucide-react';
import { useStats } from '@/hooks/useStats';
import { useStore } from '@/store/useStore';
import { TRANSPORT_OPTIONS, formatDuration, getMonthName, getTransportInfo } from '@/utils';
import type { TransportType } from '@/types';

const transportIcons: Record<string, typeof Train> = {
  subway: Train,
  bus: Bus,
  car: Car,
  bike: Bike,
  walk: Footprints,
  other: CircleDot,
};

export default function MonthlyReport() {
  const navigate = useNavigate();
  const { streak } = useStore();
  const { getMonthlyReport } = useStats();
  
  const now = new Date();
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);

  const report = getMonthlyReport(selectedYear, selectedMonth);
  const transport = getTransportInfo(report.mostUsedTransport);
  const TransportIcon = transportIcons[report.mostUsedTransport];

  const prevMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12);
      setSelectedYear(prev => prev - 1);
    } else {
      setSelectedMonth(prev => prev - 1);
    }
  };

  const nextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1);
      setSelectedYear(prev => prev + 1);
    } else {
      setSelectedMonth(prev => prev + 1);
    }
  };

  const totalDaysWithReading = Object.keys(report.dailyRecords).length;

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
            <button onClick={prevMonth} className="p-1 hover:bg-cream-200 rounded-full transition-colors">
              <ChevronLeft className="w-5 h-5 text-brown-600" />
            </button>
            <span className="font-serif text-lg font-semibold text-brown-700">
              {selectedYear}年{selectedMonth}月
            </span>
            <button onClick={nextMonth} className="p-1 hover:bg-cream-200 rounded-full transition-colors">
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

      <div id="report-content" className="container max-w-2xl py-8 px-4">
        {report.totalRecords === 0 ? (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-cream-200 rounded-full flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-brown-400" />
            </div>
            <h2 className="text-2xl font-serif text-brown-700 mb-2">这个月还没有记录</h2>
            <p className="text-brown-500">开始记录你的通勤阅读吧</p>
          </div>
        ) : (
          <div className="bg-gradient-to-b from-cream-50 to-white rounded-3xl shadow-soft-xl overflow-hidden animate-fade-in">
            <div className="relative bg-gradient-to-br from-brown-500 via-brown-600 to-brown-700 text-white p-8 text-center overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white" />
                <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-white" />
              </div>
              
              <div className="relative z-10">
                <p className="text-cream-200 text-sm tracking-widest mb-2">COMMUTE READING</p>
                <h1 className="font-serif text-4xl font-bold mb-2">
                  {getMonthName(selectedMonth)}阅读报告
                </h1>
                <p className="text-cream-200">{selectedYear}年</p>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-2 bg-green-100 rounded-2xl flex items-center justify-center">
                    <BookOpen className="w-7 h-7 text-green-600" />
                  </div>
                  <p className="text-3xl font-bold text-brown-700 font-serif">{report.totalPages}</p>
                  <p className="text-sm text-brown-500">阅读页数</p>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-2 bg-orange-100 rounded-2xl flex items-center justify-center">
                    <Clock className="w-7 h-7 text-orange-500" />
                  </div>
                  <p className="text-3xl font-bold text-brown-700 font-serif">{Math.round(report.totalDuration / 60)}</p>
                  <p className="text-sm text-brown-500">小时</p>
                </div>
                <div className="text-center">
                  <div className="w-14 h-14 mx-auto mb-2 bg-brown-100 rounded-2xl flex items-center justify-center">
                    <Calendar className="w-7 h-7 text-brown-500" />
                  </div>
                  <p className="text-3xl font-bold text-brown-700 font-serif">{totalDaysWithReading}</p>
                  <p className="text-sm text-brown-500">阅读天数</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-pink-50 rounded-2xl p-6 mb-8 border border-orange-100">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-soft">
                    <Flame className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-brown-500">当前连续阅读</p>
                    <p className="text-3xl font-bold font-serif text-brown-700">
                      {streak.currentStreak} <span className="text-lg">天</span>
                    </p>
                  </div>
                  {streak.currentStreak >= 7 && (
                    <div className="ml-auto">
                      <span className="inline-block bg-orange-400 text-white text-xs px-3 py-1 rounded-full font-medium">
                        🔥 太棒了！
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-brown-500 rounded-full" />
                  本月书单
                </h3>
                <div className="space-y-3">
                  {report.booksRead.map((item, index) => (
                    <div
                      key={item.book.id}
                      className="bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="w-12 h-16 rounded-lg flex items-center justify-center text-white font-serif text-xl flex-shrink-0 shadow-soft"
                          style={{ backgroundColor: item.book.color }}
                        >
                          {item.book.title.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-brown-700 truncate">{item.book.title}</h4>
                          <p className="text-sm text-brown-500">{item.book.author}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xl font-bold text-brown-700 font-serif">{item.pagesRead}</p>
                          <p className="text-xs text-brown-400">页</p>
                        </div>
                      </div>
                      <div className="mt-3 h-2 bg-cream-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${Math.min(100, (item.pagesRead / item.book.totalPages) * 100)}%`,
                            backgroundColor: item.book.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h3 className="font-serif text-lg font-semibold text-brown-700 mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-green-500 rounded-full" />
                  通勤伴侣
                </h3>
                <div className="bg-white rounded-2xl p-5 shadow-soft">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white"
                      style={{ backgroundColor: transport.color }}
                    >
                      <TransportIcon className="w-7 h-7" />
                    </div>
                    <div>
                      <p className="text-sm text-brown-500">本月最常坐</p>
                      <p className="text-2xl font-bold text-brown-700 font-serif">{transport.label}</p>
                    </div>
                    <div className="ml-auto text-right">
                      <p className="text-2xl font-bold text-brown-700">
                        {report.transportStats[report.mostUsedTransport] || 0}
                      </p>
                      <p className="text-xs text-brown-400">次</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {TRANSPORT_OPTIONS.map(opt => {
                      const count = report.transportStats[opt.value as TransportType] || 0;
                      if (count === 0) return null;
                      const Icon = transportIcons[opt.value];
                      return (
                        <div
                          key={opt.value}
                          className="flex-1 text-center py-3 bg-cream-50 rounded-xl"
                        >
                          <Icon className="w-5 h-5 mx-auto mb-1" style={{ color: opt.color }} />
                          <p className="text-xs text-brown-500">{count}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="text-center py-6 border-t border-cream-200">
                <p className="font-serif text-brown-700 mb-1">
                  📖 通勤读书 · 记录旅途上的阅读时光
                </p>
                <p className="text-xs text-brown-400">
                  {selectedYear}年{selectedMonth}月 · 累计阅读 {formatDuration(report.totalDuration)}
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
          #report-content, #report-content * {
            visibility: visible;
          }
          #report-content {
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
