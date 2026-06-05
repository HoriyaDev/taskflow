import { Feather } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  findNodeHandle,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryChip } from '@/components/task/category-chip';
import { DueDatePicker, getTodayIso } from '@/components/task/due-date-picker';
import { PrioritySegment } from '@/components/task/priority-segment';
import { FormLabel } from '@/components/ui/form-label';
import { formInputClass } from '@/components/ui/form-styles';
import { ScreenTopBar } from '@/components/ui/screen-top-bar';
import { useAuth } from '@/contexts/auth-context';
import {
  parseFormCategory,
  parseFormPriority,
  TASK_FORM_CATEGORIES,
  type TaskFormCategory,
  type TaskFormPriority,
} from '@/data/task-form';
import { addTask, fetchTaskRowById, updateTask } from '@/lib/tasks';

type CreateTaskScreenProps = {
  userInitial: string;
};

export function CreateTaskScreen({ userInitial }: CreateTaskScreenProps) {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const taskId = typeof id === 'string' ? id : undefined;
  const isEditing = Boolean(taskId);

  const { session } = useAuth();

  const scrollViewRef = useRef<ScrollView>(null);
  const titleInputRef = useRef<TextInput>(null);
  const descriptionInputRef = useRef<TextInput>(null);

  const scrollToInput = useCallback((ref: RefObject<TextInput | null>) => {
    const node = findNodeHandle(ref.current);
    if (!node) return;
    scrollViewRef.current?.scrollResponderScrollNativeHandleToKeyboard(node);
  }, []);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TaskFormCategory>('Work');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskFormPriority>('low');
  const [dueDate, setDueDate] = useState('');
  const [loadedDueDate, setLoadedDueDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [loadingTask, setLoadingTask] = useState(isEditing);

  const loadTaskForEdit = useCallback(async () => {
    if (!taskId) return;

    setLoadingTask(true);
    setError(null);

    const { data, error: fetchError } = await fetchTaskRowById(taskId);
    setLoadingTask(false);

    if (fetchError) {
      setError(fetchError);
      return;
    }

    if (!data) {
      setError('Task not found.');
      return;
    }

    const isoDueDate = data.due_date ?? '';
    setTitle(data.title);
    setDescription(data.description ?? '');
    setCategory(parseFormCategory(data.category));
    setPriority(parseFormPriority(data.priority));
    setDueDate(isoDueDate);
    setLoadedDueDate(isoDueDate);
  }, [taskId]);

  useEffect(() => {
    if (isEditing) {
      loadTaskForEdit();
    }
  }, [isEditing, loadTaskForEdit]);

  async function handleSave() {
    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    const today = getTodayIso();
    const dueDateUnchanged = isEditing && dueDate === loadedDueDate;
    if (dueDate && dueDate < today && !dueDateUnchanged) {
      setError('Due date must be today or in the future.');
      return;
    }

    setError(null);
    setSaving(true);

    if (isEditing && taskId) {
      const { error: saveError } = await updateTask({
        taskId,
        title,
        description,
        category,
        priority,
        dueDate,
      });
      setSaving(false);

      if (saveError) {
        setError(saveError);
        return;
      }

      router.replace({ pathname: '/task/[id]', params: { id: taskId } });
      return;
    }

    const userId = session?.user.id;
    if (!userId) {
      setSaving(false);
      setError('You must be signed in to save a task.');
      return;
    }

    const { error: saveError } = await addTask({
      userId,
      title,
      description,
      category,
      priority,
      dueDate,
    });

    setSaving(false);

    if (saveError) {
      setError(saveError);
      return;
    }

    router.replace({ pathname: '/home' });
  }

  function handleBack() {
    if (isEditing && taskId) {
      router.replace({ pathname: '/task/[id]', params: { id: taskId } });
      return;
    }
    router.replace({ pathname: '/home' });
  }

  if (loadingTask) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-taskflow-bg">
        <ActivityIndicator size="large" color="#7C3AED" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-taskflow-bg" edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1">
        <ScrollView
          ref={scrollViewRef}
          className="flex-1 px-6"
          contentContainerClassName="pb-24 pt-2"
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}>
          <ScreenTopBar userInitial={userInitial} onBack={handleBack} />

          <Text className="mt-8 text-3xl font-bold text-taskflow-navy">
            {isEditing ? 'Edit Task' : 'Create Task'}
          </Text>
          <Text className="mt-2 text-base text-taskflow-muted">
            {isEditing
              ? 'Update your task details below.'
              : 'Define your next milestone with clarity.'}
          </Text>

          {error ? <Text className="mt-4 text-sm text-red-600">{error}</Text> : null}

          <View className="mt-8 gap-2">
            <FormLabel text="Task title" />
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="What needs to be done?"
              placeholderTextColor="#94A3B8"
              className={formInputClass}
              ref={titleInputRef}
              onFocus={() => scrollToInput(titleInputRef)}
            />
          </View>

          <View className="mt-6 gap-2">
            <FormLabel text="Category" />
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {TASK_FORM_CATEGORIES.map((item) => (
                <CategoryChip
                  key={item.id}
                  label={item.label}
                  icon={item.icon}
                  active={category === item.id}
                  onPress={() => setCategory(item.id)}
                />
              ))}
            </ScrollView>
          </View>

          <View className="mt-6 gap-2">
            <FormLabel text="Description" />
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Add details, notes or sub-tasks..."
              placeholderTextColor="#94A3B8"
              multiline
              textAlignVertical="top"
              className={`${formInputClass} min-h-[120px]`}
              ref={descriptionInputRef}
              onFocus={() => scrollToInput(descriptionInputRef)}
            />
          </View>

          <View className="mt-6 gap-2">
            <FormLabel text="Priority" />
            <PrioritySegment value={priority} onChange={setPriority} />
          </View>

          <View className="mt-6 gap-2">
            <FormLabel text="Due date" />
            <DueDatePicker value={dueDate} onChange={setDueDate} />
          </View>

          <Pressable
            onPress={handleSave}
            disabled={saving}
            className={`mt-8 flex-row items-center justify-center gap-2 rounded-2xl bg-taskflow-primary py-4 active:opacity-90 ${saving ? 'opacity-60' : ''}`}>
            <View className="h-6 w-6 items-center justify-center rounded-full bg-white/20">
              <Feather name="check" size={16} color="#FFFFFF" />
            </View>
            <Text className="text-base font-semibold text-white">
              {saving ? 'Saving…' : isEditing ? 'Save Changes' : 'Save Task'}
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
