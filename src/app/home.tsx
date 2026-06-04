import { HomeScreen } from '@/components/home/home-screen';
import { useAuth } from '@/contexts/auth-context';

export default function HomeRoute() {
  const { session } = useAuth();
  const name =
    session?.user.user_metadata?.full_name ??
    session?.user.email?.split('@')[0] ??
    'Alex';

  return <HomeScreen userName={name} />;
}
