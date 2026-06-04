import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/auth/auth-ui';
import { TaskDetailScreen } from '@/components/task/task-detail-screen';
import { useAuth } from '@/contexts/auth-context';
import type { TaskDetail } from '@/types/task';
import { deleteTask, fetchTaskById } from '@/lib/tasks';

export default function TaskDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { session } = useAuth();
  const [task, setTask] = useState<TaskDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const taskId = typeof id === 'string' ? id : undefined;

  const loadTask = useCallback(async () => {
    if (!taskId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(null);

    const { data, error } = await fetchTaskById(taskId);
    setLoading(false);

    if (error) {
      setLoadError(error);
      setTask(null);
      return;
    }

    setTask(data);
  }, [taskId]);

  useFocusEffect(
    useCallback(() => {
      loadTask();
    }, [loadTask]),
  );

  const fullName =
    session?.user.user_metadata?.full_name ??
    session?.user.email?.split('@')[0] ??
    'U';
  const initial = fullName.charAt(0).toUpperCase();

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-taskflow-bg">
        <ActivityIndicator size="large" color="#7C3AED" />
      </SafeAreaView>
    );
  }

  if (loadError || !task) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-taskflow-bg px-6">
        <Text className="text-lg font-semibold text-taskflow-navy">
          {loadError ?? 'Task not found'}
        </Text>
        <View className="mt-6 w-full">
          <PrimaryButton label="Go Back" onPress={() => router.replace({ pathname: '/home' })} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <TaskDetailScreen
      task={task}
      userInitial={initial}
      onTaskChange={setTask}
      onDeleted={() => router.replace({ pathname: '/home' })}
    />
  );
}
