import { useState } from 'react';

import {
  AuthInput,
  AuthLayout,
  AuthLink,
  AuthMessage,
  PrimaryButton,
} from '@/components/auth/auth-ui';
import { useAuth } from '@/contexts/auth-context';

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    setError(null);
    setSuccess(null);

    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const result = await signUp(email, password, name);

      if (result.error) {
        setError(result.error);
        return;
      }

      if (result.needsEmailConfirmation) {
        setSuccess('Account created! Check your email to confirm, then sign in.');
        return;
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create account"
      subtitle="Join TaskFlow and start building a calmer, more focused workflow."
      footer={
        <AuthLink text="Already have an account?" linkText="Sign in" href="/sign-in" />
      }>
      {error ? <AuthMessage message={error} /> : null}
      {success ? <AuthMessage message={success} type="success" /> : null}
      <AuthInput
        label="Full name"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        autoComplete="name"
      />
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
        placeholder="Create a password (min 6 characters)"
        secureTextEntry
        autoComplete="new-password"
      />
      <PrimaryButton label="Create Account" onPress={handleSignUp} loading={loading} />
    </AuthLayout>
  );
}
