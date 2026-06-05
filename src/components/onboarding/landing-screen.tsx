import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const onboardingHero = require('../../../assets/images/onboarding-hero.png');

/**
 * TaskFlow landing / onboarding screen.
 * Built top → bottom, same order as your Figma frame.
 */
export function LandingScreen() {
  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg">
      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-10"
        showsVerticalScrollIndicator={false}>
        <Header />
        <HeroImage />
        <ProductivityBadge />
        <Headline />
        <ActionButtons />
        <FeatureCards />
      </ScrollView>
    </SafeAreaView>
  );
}

/** Top row: logo icon + "TaskFlow" */
function Header() {
  return (
    <View className="w-full flex-row items-center gap-2 pt-2">
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-indigo-100">
        <Feather name="check-square" size={20} color="#4338CA" />
      </View>
      <Text className="text-xl font-bold text-taskflow-navy">TaskFlow</Text>
    </View>
  );
}

/** Main illustration — assets/images/onboarding-hero.png */
function HeroImage() {
  const { width } = useWindowDimensions();
  const size = width - 48; // matches ScrollView px-6 padding

  return (
    <View className="mt-6 items-center">
      <Image
        source={onboardingHero}
        style={{ width: size, height: size, borderRadius: 24 }}
        contentFit="cover"
        accessibilityLabel="Person meditating in a calm workspace"
      />
    </View>
  );
}

/** Pill under the image: "Productivity Elevated" */
function ProductivityBadge() {
  return (
    <View className="mt-4 self-center flex-row items-center gap-2 rounded-full bg-indigo-100 px-4 py-2">
      <Feather name="star" size={14} color="#4338CA" />
      <Text className="text-sm font-medium text-indigo-700">Productivity Elevated</Text>
    </View>
  );
}

/** Title + description */
function Headline() {
  return (
    <View className="mt-6 items-center">
      <Text className="text-center text-3xl font-bold text-taskflow-navy">Master your day</Text>
      <Text className="mt-3 text-center text-base leading-6 text-taskflow-muted">
        Streamline your workflow with a minimalist workspace designed to help you stay focused
        on what truly matters.
      </Text>
    </View>
  );
}

/** Purple "Get Started" + white "Sign In" */
function ActionButtons() {
  return (
    <View className="mt-8 w-full gap-3">
      <Pressable
        onPress={() => router.push({ pathname: '/sign-up' })}
        className="w-full flex-row items-center justify-center gap-2 rounded-2xl bg-taskflow-primary py-4 active:opacity-90">
        <Text className="text-base font-semibold text-white">Get Started</Text>
        <Feather name="arrow-right" size={20} color="#FFFFFF" />
      </Pressable>

      <Pressable
        onPress={() => router.push({ pathname: '/sign-in' })}
        className="w-full items-center justify-center rounded-2xl bg-white py-4 shadow-sm active:opacity-90">
        <Text className="text-base font-semibold text-taskflow-navy">Sign In</Text>
      </Pressable>
    </View>
  );
}

/** Bottom two cards: Fast Setup + Cloud Sync */
function FeatureCards() {
  return (
    <View className="mt-8 w-full flex-row gap-3">
      <View className="flex-1 items-center rounded-2xl bg-taskflow-card px-3 py-5">
        <Feather name="zap" size={22} color="#6366F1" />
        <Text className="mt-2 text-sm font-medium text-taskflow-navy">Fast Setup</Text>
      </View>

      <View className="flex-1 items-center rounded-2xl bg-taskflow-card px-3 py-5">
        <Feather name="refresh-cw" size={22} color="#EA580C" />
        <Text className="mt-2 text-sm font-medium text-taskflow-navy">Cloud Sync</Text>
      </View>
    </View>
  );
}
