import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerClassName="grow px-6 pb-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="mt-2 flex-row items-center gap-3">
            <Pressable
              onPress={() => router.push('/')}
              className="h-10 w-10 items-center justify-center rounded-full bg-white active:opacity-80"
              accessibilityLabel="Go back">
              <Feather name="arrow-left" size={22} color="#1E1B4B" />
            </Pressable>
            <BrandHeader />
          </View>

          <Text className="mt-8 text-3xl font-bold text-taskflow-navy">{title}</Text>
          <Text className="mt-2 text-base leading-6 text-taskflow-muted">{subtitle}</Text>

          <View className="mt-8 gap-4">{children}</View>

          <View className="mt-8">{footer}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export function BrandHeader() {
  return (
    <View className="flex-row items-center gap-2">
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-indigo-100">
        <Feather name="check-square" size={20} color="#4338CA" />
      </View>
      <Text className="text-xl font-bold text-taskflow-navy">TaskFlow</Text>
    </View>
  );
}

type AuthInputProps = TextInputProps & {
  label: string;
};

export function AuthInput({ label, ...props }: AuthInputProps) {
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-taskflow-navy">{label}</Text>
      <TextInput
        placeholderTextColor="#94A3B8"
        className="rounded-2xl border border-indigo-100 bg-white px-4 py-3.5 text-base text-taskflow-navy"
        {...props}
      />
    </View>
  );
}

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, loading, disabled }: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={`mt-2 w-full items-center justify-center rounded-2xl bg-taskflow-primary py-4 active:opacity-90 ${
        isDisabled ? 'opacity-60' : ''
      }`}>
      <Text className="text-base font-semibold text-white">{loading ? 'Please wait...' : label}</Text>
    </Pressable>
  );
}

export function AuthMessage({ message, type = 'error' }: { message: string; type?: 'error' | 'success' }) {
  const styles =
    type === 'error'
      ? 'border-red-200 bg-red-50 text-red-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700';

  return (
    <View className={`rounded-2xl border px-4 py-3 ${styles}`}>
      <Text className={`text-sm ${type === 'error' ? 'text-red-700' : 'text-emerald-700'}`}>
        {message}
      </Text>
    </View>
  );
}

type AuthLinkProps = {
  text: string;
  linkText: string;
  href: '/sign-in' | '/sign-up' | '/';
};

export function AuthLink({ text, linkText, href }: AuthLinkProps) {
  return (
    <View className="flex-row flex-wrap items-center justify-center gap-1">
      <Text className="text-sm text-taskflow-muted">{text}</Text>
      <Pressable onPress={() => router.push({ pathname: href })}>
        <Text className="text-sm font-semibold text-taskflow-primary">{linkText}</Text>
      </Pressable>
    </View>
  );
}
