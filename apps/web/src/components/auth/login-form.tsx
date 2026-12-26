'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInAdmin } from '@/app/login/actions';
import { inputClass, primaryButtonClass } from './auth-card';

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      const result = await signInAdmin(email, password, next);
      if ('destination' in result) {
        router.push(result.destination);
        router.refresh();
      } else {
        setError(result.error);
      }
    } catch {
      setError('Нэвтэрч чадсангүй. Дахин оролдоно уу.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <input
        type="email"
        required
        placeholder="И-мэйл"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClass}
      />
      <input
        type="password"
        required
        placeholder="Нууц үг"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={inputClass}
      />
      {error && <p className="text-xs text-[#a9861b]">{error}</p>}
      <button type="submit" disabled={pending} className={primaryButtonClass}>
        {pending ? 'Нэвтэрч байна…' : 'Нэвтрэх'}
      </button>
      <div className="text-xs text-[var(--muted)]">
        <Link href="/reset-password" className="hover:text-[var(--act)]">
          Нууц үг мартсан?
        </Link>
      </div>
    </form>
  );
}
