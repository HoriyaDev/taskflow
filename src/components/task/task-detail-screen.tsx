import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { InfoTile } from '@/components/task/info-tile';
import { TaskDetailHeader } from '@/components/task/task-detail-header';
import { PRIORITY_TAG, type TaskDetail } from '@/types/task';
import { deleteTask, updateTaskCompleted } from '@/lib/tasks';

type TaskDetailScreenProps = {
  task: TaskDetail;
  userInitial: string;
  onTaskChange: (task: TaskDetail) => void;
  onDeleted: () => void;
};

export function TaskDetailScreen({
  task,
  userInitial,
  onTaskChange,
  onDeleted,
}: TaskDetailScreenProps) {
  const priority = PRIORITY_TAG[task.priority];
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  async function handleMarkComplete() {
    const nextCompleted = !task.completed;
    setBusy(true);
    setActionError(null);

    const { error } = await updateTaskCompleted(task.id, nextCompleted);
    setBusy(false);

    if (error) {
      setActionError(error);
      return;
    }

    onTaskChange({ ...task, completed: nextCompleted });
  }

  async function handleDelete() {
    setBusy(true);
    setActionError(null);

    const { error } = await deleteTask(task.id);
    setBusy(false);

    if (error) {
      setActionError(error);
      return;
    }

    onDeleted();
  }

  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg" edges={['top']}>
      <ScrollView
        className="flex-1 px-6"
        contentContainerClassName="pb-8 pt-2"
        showsVerticalScrollIndicator={false}>
        <TaskDetailHeader userInitial={userInitial} />

        <View className="mt-6 flex-row flex-wrap gap-2">
          <View className="rounded-full bg-indigo-100 px-4 py-1.5">
            <Text className="text-sm font-medium text-taskflow-primary">{task.category}</Text>
          </View>
          <View className={`rounded-full px-4 py-1.5 ${priority.container}`}>
            <Text className={`text-sm font-medium ${priority.text}`}>! {priority.label}</Text>
          </View>
        </View>

        <Text
          className={`mt-4 text-3xl font-bold leading-9 text-taskflow-navy ${
            task.completed ? 'text-slate-400 line-through' : ''
          }`}>
          {task.title}
        </Text>

        {actionError ? (
          <Text className="mt-3 text-sm text-red-600">{actionError}</Text>
        ) : null}

        <View className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
          <Text className="text-lg font-bold text-taskflow-navy">Description</Text>
          <Text className="mt-3 text-base leading-6 text-taskflow-muted">{task.description}</Text>

          <View className="mt-4">
            <InfoTile
              icon="calendar"
              iconColor="#5B4FD9"
              label="Due Date"
              value={task.dueDate}
            />
          </View>
        </View>

        <Pressable
          onPress={handleMarkComplete}
          disabled={busy}
          className={`mt-8 flex-row items-center justify-center gap-2 rounded-2xl bg-taskflow-primary py-4 active:opacity-90 ${busy ? 'opacity-60' : ''}`}>
          <Feather name="check-circle" size={20} color="#FFFFFF" />
          <Text className="text-base font-semibold text-white">
            {task.completed ? 'Mark as Incomplete' : 'Mark as Completed'}
          </Text>
        </Pressable>

        <View className="mt-3 flex-row gap-3">
          <Pressable
            onPress={() =>
              router.push({ pathname: '/create-task', params: { id: task.id } })
            }
            className="flex-1 items-center justify-center rounded-2xl bg-indigo-100 py-4 active:opacity-90">
            <Text className="text-base font-semibold text-taskflow-primary">Edit</Text>
          </Pressable>
          <Pressable
            onPress={handleDelete}
            disabled={busy}
            className={`flex-1 items-center justify-center rounded-2xl bg-red-50 py-4 active:opacity-90 ${busy ? 'opacity-60' : ''}`}>
            <Text className="text-base font-semibold text-red-600">Delete</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
