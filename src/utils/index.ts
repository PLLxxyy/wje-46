import type { TransportOption, TransportType } from '@/types';

export const TRANSPORT_OPTIONS: TransportOption[] = [
  { value: 'subway', label: '地铁', icon: 'train', color: '#4A6350' },
  { value: 'bus', label: '公交', icon: 'bus', color: '#8B6F47' },
  { value: 'car', label: '私家车', icon: 'car', color: '#E8A87C' },
  { value: 'bike', label: '骑行', icon: 'bike', color: '#6B8E6B' },
  { value: 'walk', label: '步行', icon: 'footprints', color: '#C4A77D' },
  { value: 'other', label: '其他', icon: 'circle-dot', color: '#9B9B9B' },
];

const BOOK_COLORS = [
  '#8B6F47', '#4A6350', '#E8A87C', '#6B8E6B', '#C4A77D',
  '#A68A64', '#DC8F5E', '#6E5638', '#9B7E5C', '#7A8B6A'
];

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatDisplayDate = (dateStr: string): string => {
  const d = new Date(dateStr);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  return `${month}月${day}日 ${weekdays[d.getDay()]}`;
};

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes}分钟`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}小时${mins}分钟` : `${hours}小时`;
};

export const calculatePagesRead = (startPage: number, endPage: number): number => {
  return Math.max(0, endPage - startPage + 1);
};

export const getBookColor = (): string => {
  return BOOK_COLORS[Math.floor(Math.random() * BOOK_COLORS.length)];
};

export const getTodayStr = (): string => {
  return formatDate(new Date());
};

export const getTransportInfo = (type: TransportType): TransportOption => {
  return TRANSPORT_OPTIONS.find(t => t.value === type) || TRANSPORT_OPTIONS[5];
};

export const isSameDay = (date1: string, date2: string): boolean => {
  return date1 === date2;
};

export const isConsecutiveDay = (dateStr: string, compareTo: string): boolean => {
  const d1 = new Date(dateStr);
  const d2 = new Date(compareTo);
  const diffTime = d1.getTime() - d2.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  return diffDays === 1;
};

export const getYesterdayStr = (): string => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return formatDate(yesterday);
};

export const getMonthName = (month: number): string => {
  const names = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
  return names[month - 1];
};
