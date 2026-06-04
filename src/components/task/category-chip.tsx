import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, Text } from 'react-native';

type CategoryChipProps = {
  label: string;
  icon: ComponentProps<typeof Feather>['name'];
  active: boolean;
  onPress: () => void;
};

export function CategoryChip({ label, icon, active, onPress }: CategoryChipProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`mr-2 flex-row items-center gap-2 rounded-full px-4 py-2.5 ${
        active ? 'bg-taskflow-primary' : 'bg-indigo-50'
      }`}>
      <Feather name={icon} size={16} color={active ? '#FFFFFF' : '#5B4FD9'} />
      <Text className={`text-sm font-medium ${active ? 'text-white' : 'text-taskflow-navy'}`}>
        {label}
      </Text>
    </Pressable>
  );
}
