import { Pressable, Text, View } from 'react-native';

import { TASK_PRIORITIES, type TaskFormPriority } from '@/data/task-form';

type PrioritySegmentProps = {
  value: TaskFormPriority;
  onChange: (value: TaskFormPriority) => void;
};

export function PrioritySegment({ value, onChange }: PrioritySegmentProps) {
  return (
    <View className="flex-row rounded-2xl bg-indigo-50 p-1">
      {TASK_PRIORITIES.map((option) => {
        const isActive = value === option.id;

        return (
          <Pressable
            key={option.id}
            onPress={() => onChange(option.id)}
            className={`flex-1 items-center rounded-xl py-2.5 ${
              isActive ? 'bg-white shadow-sm' : ''
            }`}>
            <Text
              className={`text-sm font-medium ${
                isActive ? 'text-taskflow-navy' : 'text-taskflow-muted'
              }`}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
