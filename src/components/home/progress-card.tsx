import { LinearGradient } from 'expo-linear-gradient';
import { Text, View } from 'react-native';
import * as Progress from 'react-native-progress';

import type { HomeStats } from '@/lib/home-stats';

const CARD_RADIUS = 24;
const CARD_PADDING = 20;

type ProgressCardProps = {
  stats: HomeStats;
};

export function ProgressCard({ stats }: ProgressCardProps) {
  const { progressPercent, completedTasks, totalTasks, statusLabel, encouragement } = stats;
  const progress = totalTasks === 0 ? 0 : progressPercent / 100;

  return (
    <View
      className="overflow-hidden rounded-3xl"
      style={{ borderRadius: CARD_RADIUS, overflow: 'hidden' }}>
      <LinearGradient
        colors={['#5B4FD9', '#3B82F6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: CARD_PADDING, borderRadius: CARD_RADIUS }}>
      <Text className="text-2xl font-bold leading-8 text-white">
        {progressPercent}% of tasks{'\n'}completed
      </Text>
      <Text className="mt-2 text-sm text-white/80">{encouragement}</Text>

      <View className="mt-4 w-full">
        <Progress.Bar
          progress={progress}
          width={null}
          height={8}
          color="#FFFFFF"
          unfilledColor="rgba(255, 255, 255, 0.25)"
          borderWidth={0}
          borderRadius={999}
        />
      </View>

      <View className="mt-3 flex-row justify-between">
        <Text className="text-xs text-white/90">
          {completedTasks} / {totalTasks} tasks
        </Text>
        <Text className="text-xs text-white/90">{statusLabel}</Text>
      </View>
      </LinearGradient>
    </View>
  );
}
