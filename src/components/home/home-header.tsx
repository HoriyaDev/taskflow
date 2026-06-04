import { Feather } from '@expo/vector-icons';
import { Text, View } from 'react-native';

type HomeHeaderProps = {
  userName: string;
  dateLabel: string;
};

export function HomeHeader({ userName, dateLabel }: HomeHeaderProps) {
  const initial = userName.charAt(0).toUpperCase();

  return (
    <View>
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

      <Text className="mt-6 text-sm text-taskflow-muted">{dateLabel}</Text>
      <Text className="mt-1 text-3xl font-bold text-taskflow-navy">Hello, {userName}</Text>
    </View>
  );
}
