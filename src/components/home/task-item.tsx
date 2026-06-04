import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

import { PRIORITY_DOT, type Task } from '@/types/task';

type TaskItemProps = {
  task: Task;
  onToggle?: () => void;
};

export function TaskItem({ task, onToggle }: TaskItemProps) {
  function openDetail() {
    router.push({ pathname: '/task/[id]', params: { id: task.id } });
  }

  return (
    <View className="mb-3 flex-row items-center rounded-2xl bg-white p-4 shadow-sm">
      <Pressable
        onPress={onToggle}
        className={`mr-3 h-6 w-6 items-center justify-center rounded-md border-2 ${
          task.completed ? 'border-taskflow-primary bg-taskflow-primary' : 'border-slate-300'
        }`}>
        {task.completed ? <Feather name="check" size={14} color="#FFFFFF" /> : null}
      </Pressable>

      <Pressable onPress={openDetail} className="flex-1 flex-row items-center active:opacity-95">
        <View className="flex-1">
          <Text
            className={`text-base font-semibold text-taskflow-navy ${
              task.completed ? 'text-slate-400 line-through' : ''
            }`}>
            {task.title}
          </Text>
          <View className="mt-1 flex-row items-center gap-2">
            <View className={`h-2 w-2 rounded-full ${PRIORITY_DOT[task.priority]}`} />
            <Text className="text-xs text-taskflow-muted">{task.label}</Text>
          </View>
        </View>
        <Feather name="more-vertical" size={18} color="#94A3B8" />
      </Pressable>
    </View>
  );
}
