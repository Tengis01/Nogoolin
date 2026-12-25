import { AuthCard } from '@/components/auth/auth-card';
import { LoginForm } from '@/components/auth/login-form';

export const metadata = { title: 'Админ нэвтрэх — Ногоолин' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const { next } = await searchParams;
  return (
    <AuthCard title="Админ нэвтрэх">
      <LoginForm next={typeof next === 'string' ? next : undefined} />
    </AuthCard>
  );
}
