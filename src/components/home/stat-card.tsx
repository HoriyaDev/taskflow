import { Text, View } from 'react-native';

type StatCardProps = {
  value: string;
  label: string;
  variant: 'purple' | 'blue';
};

const variantStyles = {
  purple: 'bg-taskflow-card',
  blue: 'bg-blue-50',
};

export function StatCard({ value, label, variant }: StatCardProps) {
  return (
    <View className={`flex-1 rounded-2xl p-4 ${variantStyles[variant]}`}>
      <Text className="text-3xl font-bold text-taskflow-navy">{value}</Text>
      <Text className="mt-1 text-sm text-taskflow-muted">{label}</Text>
    </View>
  );
}
