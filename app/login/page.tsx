'use client';

import { useState, useEffect, type SubmitEvent } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/src/lib/api';
import { jwtDecode } from 'jwt-decode';
import type { AuthPayload } from '@/src/types/auth';

// Replace with a seeded demo account in your TaskFlow PostgreSQL database
const DEMO_EMAIL = 'demo@taskflow.dev';
const DEMO_PASSWORD = 'DemoUser123';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isWakingUp, setIsWakingUp] = useState(false);

  // 1. Silently wake up the Render backend as soon as the page opens
  useEffect(() => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      fetch(`${apiUrl}/health`).catch(() => {});
    }
  }, []);

  // 2. Shared login handler for both normal and one-click demo logins
  async function authenticateUser(loginEmail: string, loginPassword: string) {
    setError('');
    setIsSubmitting(true);
    setIsWakingUp(false);

    // If Render takes > 3 seconds to wake up, let the recruiter know it's booting
    const wakeUpTimer = setTimeout(() => {
      setIsWakingUp(true);
    }, 3000);

    try {
      const { response, data } = await login(loginEmail.trim(), loginPassword);

      if (!response.ok) {
        setError(data.message ?? 'Login failed.');
        return;
      }

      const token = data.data.token;

      const decoded = jwtDecode<AuthPayload>(token);

      sessionStorage.setItem('token', token);

      if (decoded.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('Login failed:', err);
      setError('Server is waking up or unreachable. Please try again in a few seconds.');
    } finally {
      clearTimeout(wakeUpTimer);
      setIsSubmitting(false);
      setIsWakingUp(false);
    }
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    await authenticateUser(email, password);
  }

  async function handleDemoLogin() {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    await authenticateUser(DEMO_EMAIL, DEMO_PASSWORD);
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border p-8 shadow-sm">
        <h1 className="mb-3 text-center text-3xl font-bold">
          Login
        </h1>

        {/* Clear Cold-Start Notice for Recruiters */}
        <div className="mb-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
          <strong>Demo Note:</strong> Hosted on a free tier — the backend API may take <strong>30–50 seconds</strong> to wake up on your first request.
        </div>

        {/* One-Click Demo Login Button */}
        <button
          type="button"
          onClick={handleDemoLogin}
          disabled={isSubmitting}
          className="mb-5 w-full rounded bg-emerald-600 p-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? isWakingUp
              ? 'Waking up server (almost ready)...'
              : 'Logging into Demo...'
            : 'One-Click Demo Login'}
        </button>

        <div className="relative mb-5 flex items-center">
          <div className="grow border-t border-gray-200" />
          <span className="mx-3 shrink text-xs uppercase text-gray-400">
            or sign in manually
          </span>
          <div className="grow border-t border-gray-200" />
        </div>

        {error && (
          <p className="mb-4 text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded border p-3"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded border p-3"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded bg-black p-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? isWakingUp
                ? 'Waking up server...'
                : 'Logging in...'
              : 'Login'}
          </button>
        </form>
      </div>
    </main>
  );
}