import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { Calendar, type DateData } from 'react-native-calendars';

import { formInputClass } from '@/components/ui/form-styles';

type DueDatePickerProps = {
  value: string;
  onChange: (isoDate: string) => void;
};

/** Local date as yyyy-mm-dd (for minDate / validation). */
export function getTodayIso() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** ISO yyyy-mm-dd → mm/dd/yyyy for display */
function formatDisplay(isoDate: string) {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return '';
  return `${month}/${day}/${year}`;
}

export function DueDatePicker({ value, onChange }: DueDatePickerProps) {
  const [open, setOpen] = useState(false);
  const display = formatDisplay(value);
  const minDate = getTodayIso();

  function handleDayPress(day: DateData) {
    if (day.dateString < minDate) return;
    onChange(day.dateString);
    setOpen(false);
  }

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        className={`${formInputClass} flex-row items-center gap-2 active:opacity-90`}>
        <Feather name="calendar" size={18} color="#94A3B8" />
        <Text
          className={`flex-1 text-base ${display ? 'text-taskflow-navy' : 'text-slate-400'}`}>
          {display || 'mm/dd/yyyy'}
        </Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <View className="flex-1 justify-end">
          <Pressable className="absolute inset-0 bg-black/40" onPress={() => setOpen(false)} />
          <View className="rounded-t-3xl bg-white p-4 pb-8">
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-lg font-bold text-taskflow-navy">Select due date</Text>
              <Pressable onPress={() => setOpen(false)} hitSlop={8}>
                <Feather name="x" size={22} color="#464555" />
              </Pressable>
            </View>

            <Calendar
              minDate={minDate}
              disableAllTouchEventsForDisabledDays
              onDayPress={handleDayPress}
              markedDates={
                value
                  ? {
                      [value]: {
                        selected: true,
                        selectedColor: '#5B4FD9',
                      },
                    }
                  : undefined
              }
              theme={{
                todayTextColor: '#5B4FD9',
                arrowColor: '#5B4FD9',
                selectedDayBackgroundColor: '#5B4FD9',
              }}
            />

            {value ? (
              <Pressable onPress={() => onChange('')} className="mt-3 items-center py-2">
                <Text className="text-sm font-medium text-taskflow-primary">Clear date</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
}
