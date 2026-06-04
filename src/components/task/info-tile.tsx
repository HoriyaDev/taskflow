import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Text, View } from 'react-native';

type InfoTileProps = {
  icon: ComponentProps<typeof Feather>['name'];
  iconColor: string;
  label: string;
  value: string;
};

export function InfoTile({ icon, iconColor, label, value }: InfoTileProps) {
  return (
    <View className="flex-1 rounded-2xl bg-blue-50 p-4">
      <Feather name={icon} size={20} color={iconColor} />
      <Text className="mt-2 text-xs text-taskflow-muted">{label}</Text>
      <Text className="mt-1 text-sm font-semibold text-taskflow-navy">{value}</Text>
    </View>
  );
}
