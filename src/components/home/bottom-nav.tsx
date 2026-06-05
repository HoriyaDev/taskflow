import { Feather } from '@expo/vector-icons';
import { router, useSegments } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TabId = 'home' | 'calendar' | 'stats' | 'profile';

type Tab = {
  id: TabId;
  label: string;
  icon: ComponentProps<typeof Feather>['name'];
  path: '/home' | '/calendar' | '/stats' | '/profile';
};

const TABS: Tab[] = [
  { id: 'home', label: 'Home', icon: 'home', path: '/home' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar', path: '/calendar' },
  { id: 'stats', label: 'Stats', icon: 'bar-chart-2', path: '/stats' },
  { id: 'profile', label: 'Profile', icon: 'user', path: '/profile' },
];

/** Matches BottomNav padding + tab row height (icon, label, gaps). */
const BOTTOM_NAV_CONTENT_HEIGHT = 70;
const FAB_GAP_ABOVE_NAV = 16;

export function useBottomNavHeight() {
  const insets = useSafeAreaInsets();
  return BOTTOM_NAV_CONTENT_HEIGHT + Math.max(insets.bottom, 12);
}

export function useFabBottomOffset() {
  return useBottomNavHeight() + FAB_GAP_ABOVE_NAV;
}

function getActiveTab(segment: string | undefined): TabId {
  if (segment === 'profile') return 'profile';
  if (segment === 'calendar') return 'calendar';
  if (segment === 'stats') return 'stats';
  return 'home';
}

export function BottomNav() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();
  const activeTab = getActiveTab(segments[0]);

  return (
    <View
      className="border-t border-slate-200 bg-white px-6 pt-2"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}>
      <View className="flex-row justify-between">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <Pressable
              key={tab.id}
              onPress={() => {
                if (!isActive) {
                  router.replace({ pathname: tab.path });
                }
              }}
              className="items-center gap-1 px-2 py-1">
              <View
                className={`h-9 w-9 items-center justify-center rounded-full ${
                  isActive ? 'bg-blue-100' : ''
                }`}>
                <Feather
                  name={tab.icon}
                  size={20}
                  color={isActive ? '#5B4FD9' : '#94A3B8'}
                />
              </View>
              <Text
                className={`text-xs ${isActive ? 'font-semibold text-taskflow-primary' : 'text-slate-400'}`}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
