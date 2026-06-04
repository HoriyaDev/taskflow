import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';

type ScreenTopBarProps = {
  userInitial: string;
  showBack?: boolean;
  onBack?: () => void;
};

export function ScreenTopBar({ userInitial, showBack = true, onBack }: ScreenTopBarProps) {
  function handleBack() {
    if (onBack) {
      onBack();
      return;
    }
    router.back();
  }

  return (
    <View className="flex-row items-center justify-between">
      {showBack ? (
        <Pressable
          onPress={handleBack}
          className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-80">
          <Feather name="arrow-left" size={22} color="#1E1B4B" />
        </Pressable>
      ) : (
        <View className="h-10 w-10" />
      )}

      <Text className="text-lg font-bold text-taskflow-navy">TaskFlow</Text>

      <View className="h-10 w-10 items-center justify-center rounded-full bg-indigo-200">
        <Text className="text-sm font-bold text-taskflow-navy">{userInitial}</Text>
      </View>
    </View>
  );
}
