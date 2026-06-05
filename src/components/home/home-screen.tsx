import { Feather } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomNav, useFabBottomOffset } from '@/components/home/bottom-nav';
import { HomeHeader } from '@/components/home/home-header';
import { CategoryChip } from '@/components/task/category-chip';
import { ProgressCard } from '@/components/home/progress-card';
import { SectionHeader } from '@/components/home/section-header';
import { StatCard } from '@/components/home/stat-card';
import { TaskItem } from '@/components/home/task-item';
import type { Task } from '@/types/task';
import { TASK_FORM_CATEGORIES, type TaskFormCategory } from '@/data/task-form';
import { computeHomeStatsFromTasks } from '@/lib/home-stats';
import { fetchTasks, updateTaskCompleted } from '@/lib/tasks';

type HomeScreenProps = {
  userName: string;
};

function getTodayLabel() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

function getFirstName(fullName: string) {
  return fullName.trim().split(' ')[0] || fullName;
}

export function HomeScreen({ userName }: HomeScreenProps) {
  const fabBottomOffset = useFabBottomOffset();
  const [activeCategory, setActiveCategory] = useState<TaskFormCategory>('Work');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadTasks = useCallback(async (options?: { silent?: boolean }) => {
    if (!options?.silent) {
      setLoading(true);
    }
    setLoadError(null);
    const { data, error } = await fetchTasks();
    if (!options?.silent) {
      setLoading(false);
    }
    if (error) {
      setLoadError(error);
      return;
    }
    setTasks(data ?? []);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks]),
  );

  async function toggleTask(id: string) {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    const nextCompleted = !task.completed;
    setTasks((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: nextCompleted } : item,
      ),
    );

    const { error } = await updateTaskCompleted(id, nextCompleted);
    if (error) {
      setTasks((current) =>
        current.map((item) =>
          item.id === id ? { ...item, completed: task.completed } : item,
        ),
      );
      setLoadError(error);
      return;
    }

    await loadTasks({ silent: true });
  }

  const filteredTasks = useMemo(
    () => tasks.filter((task) => task.category === activeCategory),
    [tasks, activeCategory],
  );

  const stats = useMemo(
    () => computeHomeStatsFromTasks(filteredTasks),
    [filteredTasks],
  );

  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg" edges={['top']}>
      <View className="flex-1">
        <ScrollView
          className="flex-1 px-6"
          contentContainerClassName="pb-28 pt-2"
          showsVerticalScrollIndicator={false}>
          <HomeHeader userName={getFirstName(userName)} dateLabel={getTodayLabel()} />

          <View className="mt-6">
            <ProgressCard stats={stats} />
          </View>

          <View className="mt-4 flex-row gap-3">
            <StatCard
              value={String(stats.activeTasks).padStart(2, '0')}
              label="Active Projects"
              variant="purple"
            />
            <StatCard
              value={String(stats.dueThisWeek).padStart(2, '0')}
              label="Due This Week"
              variant="blue"
            />
          </View>

          <View className="mt-8">
            <SectionHeader title="CATEGORIES" uppercase />
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {TASK_FORM_CATEGORIES.map((item) => (
                <CategoryChip
                  key={item.id}
                  label={item.label}
                  icon={item.icon}
                  active={activeCategory === item.id}
                  onPress={() => setActiveCategory(item.id)}
                />
              ))}
            </ScrollView>
          </View>

          <View className="mt-8">
            <SectionHeader title="Daily Tasks" actionLabel="View All" />
            {loadError ? (
              <Text className="text-sm text-red-600">{loadError}</Text>
            ) : null}
            {loading ? (
              <ActivityIndicator className="mt-4" color="#7C3AED" />
            ) : filteredTasks.length === 0 ? (
              <Text className="mt-2 text-sm text-taskflow-muted">
                {tasks.length === 0
                  ? 'No tasks yet. Tap + to create one.'
                  : `No ${activeCategory} tasks yet. Tap + to add one.`}
              </Text>
            ) : (
              filteredTasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
              ))
            )}
          </View>
        </ScrollView>

        <Pressable
          onPress={() => router.push({ pathname: '/create-task' })}
          style={{ bottom: fabBottomOffset, zIndex: 10 }}
          className="absolute right-6 h-14 w-14 items-center justify-center rounded-full bg-taskflow-navy shadow-lg active:opacity-90">
          <Feather name="plus" size={28} color="#FFFFFF" />
        </Pressable>

        <BottomNav />
      </View>
    </SafeAreaView>
  );
}
