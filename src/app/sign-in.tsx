import { useState } from 'react';

import {
  AuthInput,
  AuthLayout,
  AuthLink,
  AuthMessage,
  PrimaryButton,
} from '@/components/auth/auth-ui';
import { useAuth } from '@/contexts/auth-context';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignIn() {
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    const message = await signIn(email, password);
    setLoading(false);

    if (message) {
      setError(message);
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue organizing your day with TaskFlow."
      footer={
        <AuthLink text="Don't have an account?" linkText="Sign up" href="/sign-up" />
      }>
      {error ? <AuthMessage message={error} /> : null}
      <AuthInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="you@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <AuthInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Enter your password"
        secureTextEntry
        autoComplete="password"
      />
      <PrimaryButton label="Sign In" onPress={handleSignIn} loading={loading} />
    </AuthLayout>
  );
}
