import { CreateTaskScreen } from '@/components/task/create-task-screen';
import { useAuth } from '@/contexts/auth-context';

export default function CreateTaskRoute() {
  const { session } = useAuth();
  const fullName =
    session?.user.user_metadata?.full_name ??
    session?.user.email?.split('@')[0] ??
    'U';
  const initial = fullName.charAt(0).toUpperCase();

  return <CreateTaskScreen userInitial={initial} />;
}
