import { useState } from 'react';
import { Plus, Trash2, Train, Bus, Car, Bike, Footprints, CircleDot, X, Check, BookOpen, Clock, Calendar } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useStats } from '@/hooks/useStats';
import { TRANSPORT_OPTIONS, getTodayStr, formatDisplayDate, formatDuration, calculatePagesRead } from '@/utils';
import { cn } from '@/lib/utils';
import type { TransportType, CommuteRecord } from '@/types';

const transportIcons: Record<string, typeof Train> = {
  subway: Train,
  bus: Bus,
  car: Car,
  bike: Bike,
  walk: Footprints,
  other: CircleDot,
};

export default function Records() {
  const { books, records, addRecord, deleteRecord } = useStore();
  const { booksProgress } = useStats();
  const [showForm, setShowForm] = useState(true);
  const [formData, setFormData] = useState({
    bookId: '',
    date: getTodayStr(),
    transport: 'subway' as TransportType,
    duration: '30',
    startPage: '',
    endPage: '',
    notes: '',
  });

  const readingBooks = books.filter(b => b.status === 'reading');

  const autoPagesRead = formData.startPage && formData.endPage
    ? calculatePagesRead(parseInt(formData.startPage), parseInt(formData.endPage))
    : 0;

  const getLastReadPage = (bookId: string): number => {
    const progress = booksProgress.find(p => p.bookId === bookId);
    return progress?.lastReadPage || 0;
  };

  const handleBookChange = (bookId: string) => {
    const lastPage = getLastReadPage(bookId);
    setFormData(prev => ({
      ...prev,
      bookId,
      startPage: lastPage > 0 ? (lastPage + 1).toString() : '1',
      endPage: '',
    }));
  };

  const resetForm = () => {
    setFormData({
      bookId: '',
      date: getTodayStr(),
      transport: 'subway',
      duration: '30',
      startPage: '',
      endPage: '',
      notes: '',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.bookId || !formData.startPage || !formData.endPage) return;

    const start = parseInt(formData.startPage);
    const end = parseInt(formData.endPage);
    
    if (end < start) {
      alert('结束页码不能小于起始页码');
      return;
    }

    addRecord({
      bookId: formData.bookId,
      date: formData.date,
      transport: formData.transport,
      duration: parseInt(formData.duration),
      startPage: start,
      endPage: end,
      notes: formData.notes.trim() || undefined,
    });

    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这条记录吗？')) {
      deleteRecord(id);
    }
  };

  const getBookById = (id: string) => books.find(b => b.id === id);

  const groupedRecords = records.reduce((acc, record) => {
    if (!acc[record.date]) {
      acc[record.date] = [];
    }
    acc[record.date].push(record);
    return acc;
  }, {} as Record<string, CommuteRecord[]>);

  const sortedDates = Object.keys(groupedRecords).sort((a, b) => b.localeCompare(a));

  if (readingBooks.length === 0) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-brown-700">通勤记录</h2>
        </div>
        <div className="bg-white rounded-2xl p-12 shadow-soft text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-cream-100 rounded-full flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-brown-400" />
          </div>
          <h3 className="text-lg font-medium text-brown-700 mb-2">先添加一本书吧</h3>
          <p className="text-brown-500 mb-6">需要先在书架中添加书籍，才能记录阅读</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold text-brown-700">通勤记录</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-orange-400 hover:bg-orange-500 text-white px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-soft-lg"
          >
            <Plus className="w-5 h-5" />
            <span>添加记录</span>
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl p-5 shadow-soft animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-lg font-semibold text-brown-700">记录这次阅读</h3>
            <button
              onClick={() => setShowForm(false)}
              className="p-2 hover:bg-cream-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-brown-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brown-600 mb-2">选择书籍 *</label>
              <select
                value={formData.bookId}
                onChange={(e) => handleBookChange(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
              >
                <option value="">请选择正在阅读的书</option>
                {readingBooks.map(book => (
                  <option key={book.id} value={book.id}>
                    {book.title} — {book.author}
                  </option>
                ))}
              </select>
              {formData.bookId && getLastReadPage(formData.bookId) > 0 && (
                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  上次读到第 {getLastReadPage(formData.bookId)} 页
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-brown-600 mb-2">交通方式 *</label>
              <div className="grid grid-cols-3 gap-2">
                {TRANSPORT_OPTIONS.map(option => {
                  const Icon = transportIcons[option.value];
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, transport: option.value }))}
                      className={cn(
                        "flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all duration-200",
                        formData.transport === option.value
                          ? "border-brown-500 bg-cream-50 text-brown-700"
                          : "border-cream-200 hover:border-cream-300 text-brown-500"
                      )}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1 flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  日期
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  单程时长(分钟)
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                  placeholder="30"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1">起始页 *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.startPage}
                  onChange={(e) => setFormData(prev => ({ ...prev, startPage: e.target.value }))}
                  placeholder="1"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1">结束页 *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.endPage}
                  onChange={(e) => setFormData(prev => ({ ...prev, endPage: e.target.value }))}
                  placeholder="20"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                />
              </div>
            </div>

            {autoPagesRead > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
                <p className="text-green-700">
                  这次读了 <span className="font-bold text-xl">{autoPagesRead}</span> 页
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-brown-600 mb-1">备注</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="记录一些读书感想..."
                rows={2}
                className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={!formData.bookId || !formData.startPage || !formData.endPage || autoPagesRead <= 0}
              className="w-full py-4 rounded-xl bg-orange-400 text-white hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 font-medium text-lg shadow-soft hover:shadow-soft-lg"
            >
              <Check className="w-5 h-5" />
              保存记录
            </button>
          </form>
        </div>
      )}

      <div>
        <h3 className="font-medium text-brown-600 mb-3">历史记录</h3>
        
        {records.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 shadow-soft text-center">
            <div className="w-16 h-16 mx-auto mb-3 bg-cream-100 rounded-full flex items-center justify-center">
              <Clock className="w-8 h-8 text-brown-400" />
            </div>
            <p className="text-brown-600">还没有阅读记录</p>
            <p className="text-sm text-brown-400 mt-1">开始记录你的通勤阅读吧</p>
          </div>
        ) : (
          <div className="space-y-6">
            {sortedDates.map((date, dateIndex) => (
              <div key={date} className="animate-slide-up" style={{ animationDelay: `${dateIndex * 50}ms` }}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium text-brown-600">{formatDisplayDate(date)}</span>
                  <div className="flex-1 h-px bg-cream-200" />
                  <span className="text-xs text-brown-400">
                    {groupedRecords[date].reduce((sum, r) => sum + r.pagesRead, 0)} 页
                  </span>
                </div>
                <div className="space-y-3">
                  {groupedRecords[date].map((record, index) => {
                    const book = getBookById(record.bookId);
                    const transport = TRANSPORT_OPTIONS.find(t => t.value === record.transport);
                    const Icon = transportIcons[record.transport];
                    if (!book) return null;
                    
                    return (
                      <div
                        key={record.id}
                        className="bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all group"
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0"
                            style={{ backgroundColor: book.color }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h4 className="font-medium text-brown-700 truncate">{book.title}</h4>
                                <p className="text-sm text-brown-500 flex items-center gap-2">
                                  <span>{transport?.label}</span>
                                  <span className="w-1 h-1 bg-brown-300 rounded-full" />
                                  <span>{formatDuration(record.duration)}</span>
                                </p>
                              </div>
                              <button
                                onClick={() => handleDelete(record.id)}
                                className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-red-50 rounded-lg transition-all"
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </button>
                            </div>
                            <div className="mt-2 flex items-center gap-2">
                              <span className="text-xs bg-cream-100 text-brown-600 px-2 py-1 rounded-md">
                                第 {record.startPage} - {record.endPage} 页
                              </span>
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md font-medium">
                                +{record.pagesRead} 页
                              </span>
                            </div>
                            {record.notes && (
                              <p className="text-sm text-brown-500 mt-2 italic">"{record.notes}"</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
