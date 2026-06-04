export type TaskPriority = 'high' | 'medium' | 'normal';

export type Task = {
  id: string;
  title: string;
  label: string;
  category: string;
  priority: TaskPriority;
  completed: boolean;
  dueDateIso: string | null;
};

export type TaskDetail = Task & {
  description: string;
  dueDate: string;
};

export const PRIORITY_DOT: Record<TaskPriority, string> = {
  high: 'bg-red-500',
  medium: 'bg-violet-400',
  normal: 'bg-amber-600',
};

export const PRIORITY_TAG: Record<
  TaskPriority,
  { label: string; container: string; text: string }
> = {
  high: { label: 'High Priority', container: 'bg-orange-100', text: 'text-red-700' },
  medium: { label: 'Medium Priority', container: 'bg-violet-100', text: 'text-violet-700' },
  normal: { label: 'Normal Priority', container: 'bg-amber-100', text: 'text-amber-800' },
};
