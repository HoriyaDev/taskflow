import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

type TaskDetailHeaderProps = {
  userInitial: string;
};

export function TaskDetailHeader({ userInitial }: TaskDetailHeaderProps) {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-2">
        <Pressable
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-80">
          <Feather name="arrow-left" size={22} color="#1E1B4B" />
        </Pressable>
      </View>

      <Text className="text-lg font-bold text-taskflow-navy">TaskFlow</Text>

      <View className="h-10 w-10 items-center justify-center rounded-full bg-indigo-200">
        <Text className="text-sm font-bold text-taskflow-navy">{userInitial}</Text>
      </View>
    </View>
  );
}
