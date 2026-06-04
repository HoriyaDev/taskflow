import type { TaskFormCategory, TaskFormPriority } from '@/data/task-form';
import { supabase } from '@/lib/supabase';
import type { Task, TaskDetail, TaskPriority } from '@/types/task';

export type TaskRow = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  category: string;
  priority: string;
  due_date: string | null;
  completed: boolean;
  created_at: string;
};

export type AddTaskInput = {
  userId: string;
  title: string;
  description: string;
  category: TaskFormCategory;
  priority: TaskFormPriority;
  dueDate: string;
};

export type UpdateTaskInput = {
  taskId: string;
  title: string;
  description: string;
  category: TaskFormCategory;
  priority: TaskFormPriority;
  dueDate: string;
};

function mapPriorityToUi(priority: string): TaskPriority {
  if (priority === 'high') return 'high';
  if (priority === 'medium') return 'medium';
  return 'normal';
}

export function formatDueDate(dueDate: string | null): string {
  if (!dueDate) return 'No due date';

  const [year, month, day] = dueDate.split('-').map(Number);
  if (!year || !month || !day) return dueDate;

  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatTaskLabel(priority: string, category: string): string {
  const priorityLabel =
    priority === 'high' ? 'High Priority' : priority === 'medium' ? 'Medium' : 'Low';
  return `${priorityLabel} • ${category}`;
}

export function mapTaskRowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    label: formatTaskLabel(row.priority, row.category),
    category: row.category,
    priority: mapPriorityToUi(row.priority),
    completed: row.completed,
    dueDateIso: row.due_date,
  };
}

export function mapTaskRowToTaskDetail(row: TaskRow): TaskDetail {
  const base = mapTaskRowToTask(row);
  return {
    ...base,
    description: row.description?.trim() || 'No description provided.',
    dueDate: formatDueDate(row.due_date),
  };
}

export async function fetchTaskRowById(
  taskId: string,
): Promise<{ data: TaskRow | null; error: string | null }> {
  const { data, error } = await supabase.from('tasks').select('*').eq('id', taskId).maybeSingle();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: (data as TaskRow | null) ?? null, error: null };
}

export async function fetchTaskById(
  taskId: string,
): Promise<{ data: TaskDetail | null; error: string | null }> {
  const { data, error } = await fetchTaskRowById(taskId);

  if (error) {
    return { data: null, error };
  }

  if (!data) {
    return { data: null, error: null };
  }

  return { data: mapTaskRowToTaskDetail(data), error: null };
}

export async function deleteTask(taskId: string): Promise<{ error: string | null }> {
  const { error } = await supabase.from('tasks').delete().eq('id', taskId);

  return { error: error?.message ?? null };
}

export async function fetchTasks(): Promise<{
  data: Task[] | null;
  error: string | null;
}> {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }

  const rows = (data ?? []) as TaskRow[];

  return {
    data: rows.map(mapTaskRowToTask),
    error: null,
  };
}

export async function addTask(
  input: AddTaskInput,
): Promise<{ data: Task | null; error: string | null }> {
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      user_id: input.userId,
      title: input.title.trim(),
      description: input.description.trim() || null,
      category: input.category,
      priority: input.priority,
      due_date: input.dueDate || null,
      completed: false,
    })
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: mapTaskRowToTask(data as TaskRow), error: null };
}

export async function updateTask(
  input: UpdateTaskInput,
): Promise<{ data: Task | null; error: string | null }> {
  const { data, error } = await supabase
    .from('tasks')
    .update({
      title: input.title.trim(),
      description: input.description.trim() || null,
      category: input.category,
      priority: input.priority,
      due_date: input.dueDate || null,
    })
    .eq('id', input.taskId)
    .select()
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: mapTaskRowToTask(data as TaskRow), error: null };
}

export async function updateTaskCompleted(
  taskId: string,
  completed: boolean,
): Promise<{ error: string | null }> {
  const { error } = await supabase.from('tasks').update({ completed }).eq('id', taskId);

  return { error: error?.message ?? null };
}
