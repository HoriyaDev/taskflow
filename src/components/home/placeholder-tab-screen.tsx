import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomNav } from '@/components/home/bottom-nav';

type PlaceholderTabScreenProps = {
  title: string;
};

export function PlaceholderTabScreen({ title }: PlaceholderTabScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg" edges={['top']}>
      <View className="flex-1 justify-center px-6 pb-28">
        <Text className="text-center text-2xl font-bold text-taskflow-navy">{title}</Text>
        <Text className="mt-2 text-center text-base text-taskflow-muted">Coming soon</Text>
      </View>
      <BottomNav />
    </SafeAreaView>
  );
}
