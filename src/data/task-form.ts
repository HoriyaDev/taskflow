import type { ComponentProps } from 'react';
import type { Feather } from '@expo/vector-icons';

export type TaskFormCategory = 'Work' | 'Personal' | 'Finance';
export type TaskFormPriority = 'low' | 'medium' | 'high';

export const TASK_FORM_CATEGORIES: {
  id: TaskFormCategory;
  label: string;
  icon: ComponentProps<typeof Feather>['name'];
}[] = [
  { id: 'Work', label: 'Work', icon: 'briefcase' },
  { id: 'Personal', label: 'Personal', icon: 'user' },
  { id: 'Finance', label: 'Finance', icon: 'credit-card' },
];

export const TASK_PRIORITIES: { id: TaskFormPriority; label: string }[] = [
  { id: 'low', label: 'Low' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' },
];

export function parseFormCategory(value: string): TaskFormCategory {
  return TASK_FORM_CATEGORIES.some((item) => item.id === value)
    ? (value as TaskFormCategory)
    : 'Work';
}

export function parseFormPriority(value: string): TaskFormPriority {
  return TASK_PRIORITIES.some((item) => item.id === value)
    ? (value as TaskFormPriority)
    : 'low';
}
