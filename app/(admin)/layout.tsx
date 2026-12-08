import type { ReactNode } from 'react';
import AdminFeedback from '@/components/AdminFeedback';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <>{children}<AdminFeedback/></>;
}
