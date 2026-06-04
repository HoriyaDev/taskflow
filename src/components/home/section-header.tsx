import { Pressable, Text, View } from 'react-native';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  uppercase?: boolean;
};

export function SectionHeader({
  title,
  actionLabel,
  onActionPress,
  uppercase = false,
}: SectionHeaderProps) {
  return (
    <View className="mb-3 flex-row items-center justify-between">
      <Text
        className={`font-semibold text-taskflow-navy ${
          uppercase ? 'text-xs tracking-wider text-taskflow-muted' : 'text-lg'
        }`}>
        {title}
      </Text>
      {actionLabel ? (
        <Pressable onPress={onActionPress}>
          <Text className="text-sm font-semibold text-taskflow-primary">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
