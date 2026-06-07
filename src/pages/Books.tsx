import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Check, BookOpen, CheckCircle } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useStats } from '@/hooks/useStats';
import { cn } from '@/lib/utils';
import type { Book } from '@/types';

export default function Books() {
  const { books, addBook, updateBook, deleteBook } = useStore();
  const { booksProgress } = useStats();
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    totalPages: '',
  });

  const resetForm = () => {
    setFormData({ title: '', author: '', totalPages: '' });
    setShowForm(false);
    setEditingBook(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.totalPages) return;

    if (editingBook) {
      updateBook(editingBook.id, {
        title: formData.title.trim(),
        author: formData.author.trim(),
        totalPages: parseInt(formData.totalPages),
      });
    } else {
      addBook({
        title: formData.title.trim(),
        author: formData.author.trim(),
        totalPages: parseInt(formData.totalPages),
      });
    }
    resetForm();
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      author: book.author,
      totalPages: book.totalPages.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这本书吗？相关的阅读记录也会被删除。')) {
      deleteBook(id);
    }
  };

  const toggleStatus = (book: Book) => {
    updateBook(book.id, {
      status: book.status === 'reading' ? 'finished' : 'reading',
    });
  };

  const readingBooks = books.filter(b => b.status === 'reading');
  const finishedBooks = books.filter(b => b.status === 'finished');

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold text-brown-700">我的书架</h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-brown-500 hover:bg-brown-600 text-white px-4 py-2 rounded-xl transition-all duration-300 hover:shadow-soft-lg active:scale-98"
        >
          <Plus className="w-5 h-5" />
          <span>添加新书</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 animate-fade-in">
          <div className="bg-cream-100 rounded-2xl p-6 w-full max-w-md animate-scale-in shadow-soft-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-lg font-semibold text-brown-700">
                {editingBook ? '编辑书籍' : '添加新书'}
              </h3>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-cream-200 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-brown-500" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1">书名 *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="输入书名"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1">作者</label>
                <input
                  type="text"
                  value={formData.author}
                  onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                  placeholder="输入作者名"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brown-600 mb-1">总页数 *</label>
                <input
                  type="number"
                  min="1"
                  value={formData.totalPages}
                  onChange={(e) => setFormData(prev => ({ ...prev, totalPages: e.target.value }))}
                  placeholder="输入总页数"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-white focus:outline-none focus:border-brown-400 focus:ring-2 focus:ring-brown-100 transition-all"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 py-3 rounded-xl border border-cream-200 text-brown-600 hover:bg-cream-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={!formData.title.trim() || !formData.totalPages}
                  className="flex-1 py-3 rounded-xl bg-brown-500 text-white hover:bg-brown-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  {editingBook ? '保存' : '添加'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {books.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 shadow-soft text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-cream-100 rounded-full flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-brown-400" />
          </div>
          <h3 className="text-lg font-medium text-brown-700 mb-2">书架空空如也</h3>
          <p className="text-brown-500 mb-6">添加你的第一本书，开始记录通勤阅读时光</p>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex items-center gap-2 bg-brown-500 hover:bg-brown-600 text-white px-6 py-3 rounded-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            添加第一本书
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {readingBooks.length > 0 && (
            <div>
              <h3 className="font-medium text-brown-600 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                正在阅读 ({readingBooks.length})
              </h3>
              <div className="space-y-3">
                {readingBooks.map((book, index) => {
                  const progress = booksProgress.find(p => p.bookId === book.id);
                  return (
                    <div
                      key={book.id}
                      className="bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all animate-slide-up"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="w-16 h-22 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-serif text-3xl shadow-soft"
                          style={{ backgroundColor: book.color, height: '5.5rem' }}
                        >
                          {book.title.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="font-medium text-brown-700 truncate">{book.title}</h4>
                              <p className="text-sm text-brown-500">{book.author || '佚名'}</p>
                            </div>
                            <div className="flex gap-1 flex-shrink-0">
                              <button
                                onClick={() => toggleStatus(book)}
                                className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                                title="标记为已读完"
                              >
                                <CheckCircle className="w-4 h-4 text-brown-400 group-hover:text-green-500" />
                              </button>
                              <button
                                onClick={() => handleEdit(book)}
                                className="p-2 hover:bg-cream-100 rounded-lg transition-colors"
                              >
                                <Edit2 className="w-4 h-4 text-brown-400" />
                              </button>
                              <button
                                onClick={() => handleDelete(book.id)}
                                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4 text-brown-400 hover:text-red-500" />
                              </button>
                            </div>
                          </div>
                          <div className="mt-3">
                            <div className="flex justify-between text-xs text-brown-500 mb-1">
                              <span>阅读进度</span>
                              <span className="font-medium text-brown-700">{progress?.progress || 0}%</span>
                            </div>
                            <div className="h-2 bg-cream-200 rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all duration-700 ease-out bg-green-500"
                                style={{ width: `${progress?.progress || 0}%` }}
                              />
                            </div>
                            <p className="text-xs text-brown-400 mt-1">
                              已读 {progress?.pagesRead || 0} / {book.totalPages} 页
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {finishedBooks.length > 0 && (
            <div>
              <h3 className="font-medium text-brown-600 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                已读完 ({finishedBooks.length})
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {finishedBooks.map((book, index) => {
                  const progress = booksProgress.find(p => p.bookId === book.id);
                  return (
                    <div
                      key={book.id}
                      className="bg-white rounded-xl p-4 shadow-soft hover:shadow-soft-lg transition-all animate-slide-up group"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="relative">
                        <div
                          className="w-full aspect-[3/4] rounded-lg flex items-center justify-center text-white font-serif text-4xl shadow-soft mb-3"
                          style={{ backgroundColor: book.color }}
                        >
                          {book.title.charAt(0)}
                        </div>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <button
                            onClick={() => toggleStatus(book)}
                            className="p-1.5 bg-white/90 rounded-lg hover:bg-white"
                            title="重新开始阅读"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-brown-500" />
                          </button>
                          <button
                            onClick={() => handleDelete(book.id)}
                            className="p-1.5 bg-white/90 rounded-lg hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-500" />
                          </button>
                        </div>
                      </div>
                      <h4 className="font-medium text-brown-700 text-sm truncate">{book.title}</h4>
                      <p className="text-xs text-brown-500 truncate">{book.author || '佚名'}</p>
                      <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
                        <CheckCircle className="w-3 h-3" />
                        <span>{progress?.pagesRead || book.totalPages} 页</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
