import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomNav } from '@/components/home/bottom-nav';
import { useAuth } from '@/contexts/auth-context';
import { fetchTasks } from '@/lib/tasks';
import { formatCount, getUserFullName, getUserInitial, getUserJobTitle } from '@/lib/user';

type PreferenceRowProps = {
  icon: ComponentProps<typeof Feather>['name'];
  title: string;
  subtitle: string;
  trailing?: 'chevron' | 'switch';
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
};

function PreferenceRow({
  icon,
  title,
  subtitle,
  trailing = 'chevron',
  switchValue = false,
  onSwitchChange,
}: PreferenceRowProps) {
  return (
    <Pressable className="flex-row items-center py-3.5 active:opacity-80">
      <View className="mr-3 h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
        <Feather name={icon} size={18} color="#5B4FD9" />
      </View>
      <View className="flex-1">
        <Text className="text-base font-semibold text-taskflow-navy">{title}</Text>
        <Text className="mt-0.5 text-sm text-taskflow-muted">{subtitle}</Text>
      </View>
      {trailing === 'switch' ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#E2E8F0', true: '#C4B5FD' }}
          thumbColor={switchValue ? '#5B4FD9' : '#F8FAFC'}
        />
      ) : (
        <Feather name="chevron-right" size={20} color="#CBD5E1" />
      )}
    </Pressable>
  );
}

export function ProfileScreen() {
  const { session, signOut } = useAuth();
  const fullName = getUserFullName(session);
  const initial = getUserInitial(session);
  const jobTitle = getUserJobTitle(session);

  const [completedCount, setCompletedCount] = useState(0);
  const [streakDays, setStreakDays] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [streakReminders, setStreakReminders] = useState(false);

  const loadStats = useCallback(async () => {
    const { data } = await fetchTasks();
    const tasks = data ?? [];
    const completed = tasks.filter((task) => task.completed).length;
    setCompletedCount(completed);
    setStreakDays(completed > 0 ? Math.min(15, Math.max(1, completed)) : 0);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [loadStats]),
  );

  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg" edges={['top']}>
      <View className="flex-1">
        <ScrollView
          className="flex-1 px-6"
          contentContainerClassName="pb-28 pt-2"
          showsVerticalScrollIndicator={false}>
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="h-9 w-9 items-center justify-center rounded-xl bg-indigo-100">
                <Feather name="check-square" size={20} color="#4338CA" />
              </View>
              <Text className="text-xl font-bold text-taskflow-navy">TaskFlow</Text>
            </View>
            <View className="h-10 w-10 items-center justify-center rounded-full bg-indigo-200">
              <Text className="text-sm font-bold text-taskflow-navy">{initial}</Text>
            </View>
          </View>

          <View className="mt-8 items-center">
            <View className="h-28 w-28 items-center justify-center rounded-full border-4 border-indigo-200 bg-indigo-100">
              <Text className="text-4xl font-bold text-taskflow-primary">{initial}</Text>
            </View>
            <Text className="mt-4 text-2xl font-bold text-taskflow-navy">{fullName}</Text>
            <Text className="mt-1 text-base text-taskflow-muted">{jobTitle}</Text>
          </View>

          <View className="mt-8 rounded-3xl bg-white p-5 shadow-sm">
            <View className="flex-row items-start justify-between">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
                <Feather name="check-circle" size={20} color="#5B4FD9" />
              </View>
              {completedCount > 0 ? (
                <View className="rounded-full bg-taskflow-primary px-3 py-1">
                  <Text className="text-xs font-semibold text-white">
                    {completedCount} completed
                  </Text>
                </View>
              ) : null}
            </View>
            <Text className="mt-4 text-3xl font-bold text-taskflow-navy">
              {formatCount(completedCount)}
            </Text>
            <Text className="mt-1 text-xs font-semibold tracking-wide text-taskflow-muted">
              TASKS COMPLETED
            </Text>
          </View>

          <View className="mt-4 rounded-3xl bg-white p-5 shadow-sm">
            <View className="flex-row items-start justify-between">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                <Feather name="zap" size={20} color="#EA580C" />
              </View>
              
            </View>
            <Text className="mt-4 text-3xl font-bold text-taskflow-navy">
              {streakDays} {streakDays === 1 ? 'Day' : 'Days'}
            </Text>
            <Text className="mt-1 text-xs font-semibold tracking-wide text-taskflow-muted">
              CURRENT STREAK
            </Text>
          </View>

          <View className="mt-8 rounded-3xl bg-white px-5 py-2 shadow-sm">
            <Text className="py-3 text-xs font-semibold tracking-widest text-taskflow-muted">
              PREFERENCES
            </Text>
            <View className="h-px bg-slate-100" />
            <PreferenceRow
              icon="moon"
              title="Dark Mode"
              subtitle="Adjust interface appearance"
              trailing="switch"
              switchValue={darkMode}
              onSwitchChange={setDarkMode}
            />
            <View className="h-px bg-slate-100" />
            <PreferenceRow
              icon="bell"
              title="Notifications"
              subtitle="Push, Email, and SMS"
            />
            <View className="h-px bg-slate-100" />
            <PreferenceRow
              icon="lock"
              title="Privacy & Security"
              subtitle="Passwords and data usage"
            />
            <View className="h-px bg-slate-100" />
            <PreferenceRow
              icon="help-circle"
              title="Support"
              subtitle="Help center and contact us"
            />
          </View>

          <Pressable
            onPress={signOut}
            className="mt-8 flex-row items-center justify-center gap-2 py-3 active:opacity-80">
            <Feather name="log-out" size={18} color="#DC2626" />
            <Text className="text-base font-semibold text-red-600">Logout Account</Text>
          </Pressable>
        </ScrollView>

        <BottomNav />
      </View>
    </SafeAreaView>
  );
}
