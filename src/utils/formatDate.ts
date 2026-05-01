import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date: string | Date, pattern: string = 'MMM d, yyyy') => {
  return format(new Date(date), pattern);
};

export const formatRelativeDate = (date: string | Date) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};
