import { Text } from 'react-native';

import { formLabelClass } from '@/components/ui/form-styles';

type FormLabelProps = {
  text: string;
};

export function FormLabel({ text }: FormLabelProps) {
  return <Text className={formLabelClass}>{text}</Text>;
}
