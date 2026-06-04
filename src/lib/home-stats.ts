import type { TaskRow } from '@/lib/tasks';
import type { Task } from '@/types/task';

export type HomeStats = {
  progressPercent: number;
  completedTasks: number;
  totalTasks: number;
  activeTasks: number;
  dueThisWeek: number;
  statusLabel: string;
  encouragement: string;
};

function parseDueDate(dueDate: string): Date | null {
  const [year, month, day] = dueDate.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function getWeekBounds(date = new Date()) {
  const start = new Date(date);
  const day = start.getDay();
  start.setDate(start.getDate() - day);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 7);

  return { start, end };
}

function isDueThisWeek(dueDate: string | null): boolean {
  if (!dueDate) return false;

  const due = parseDueDate(dueDate);
  if (!due) return false;

  const { start, end } = getWeekBounds();
  return due >= start && due < end;
}

function getStatusLabel(progressPercent: number, totalTasks: number): string {
  if (totalTasks === 0) return 'Add your first task';
  if (progressPercent === 100) return 'All done!';
  if (progressPercent >= 85) return 'Near completion';
  if (progressPercent >= 50) return 'Halfway there';
  if (progressPercent > 0) return 'Keep going';
  return 'Get started';
}

function getEncouragement(progressPercent: number, totalTasks: number): string {
  if (totalTasks === 0) return 'Create a task to start tracking your progress.';
  if (progressPercent === 100) return 'Amazing work! You completed everything.';
  if (progressPercent >= 85) return 'You are doing great! Keep the momentum going.';
  if (progressPercent >= 50) return 'Solid progress. Finish strong today.';
  return 'Every task done counts. You’ve got this.';
}

function buildHomeStats(
  totalTasks: number,
  completedTasks: number,
  activeTasks: number,
  dueThisWeek: number,
): HomeStats {
  const progressPercent =
    totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return {
    progressPercent,
    completedTasks,
    totalTasks,
    activeTasks,
    dueThisWeek,
    statusLabel: getStatusLabel(progressPercent, totalTasks),
    encouragement: getEncouragement(progressPercent, totalTasks),
  };
}

export function computeHomeStats(rows: TaskRow[]): HomeStats {
  const totalTasks = rows.length;
  const completedTasks = rows.filter((row) => row.completed).length;
  const activeTasks = rows.filter((row) => !row.completed).length;
  const dueThisWeek = rows.filter(
    (row) => !row.completed && isDueThisWeek(row.due_date),
  ).length;

  return buildHomeStats(totalTasks, completedTasks, activeTasks, dueThisWeek);
}

/** Stats for a filtered task list (e.g. active category on home). */
export function computeHomeStatsFromTasks(tasks: Task[]): HomeStats {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const activeTasks = tasks.filter((task) => !task.completed).length;
  const dueThisWeek = tasks.filter(
    (task) => !task.completed && isDueThisWeek(task.dueDateIso),
  ).length;

  return buildHomeStats(totalTasks, completedTasks, activeTasks, dueThisWeek);
}

export const EMPTY_HOME_STATS: HomeStats = computeHomeStats([]);
