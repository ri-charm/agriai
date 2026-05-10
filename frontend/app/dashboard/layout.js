'use client';
import Sidebar from '@/components/Sidebar';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  useEffect(() => {
    if (!localStorage.getItem('agriai_farmer')) {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0f0d' }}>
      <Sidebar />
      <main className="main-content gradient-bg" style={{ flex: 1 }}>
        {children}
      </main>
    </div>
  );
}
