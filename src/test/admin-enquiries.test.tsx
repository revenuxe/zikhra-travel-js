import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import AdminDashboard from '@/legacy-pages/AdminDashboard';

const mocks = vi.hoisted(() => ({ update: vi.fn(), single: vi.fn(), push: vi.fn() }));
const records = [
  { id: 'agency', name: 'Holiday traveller', phone: '9999999999', area: 'Bengaluru', project_type: 'Domestic holidays', destination: 'Kerala', source: 'agency-contact', enquiry_scope: 'agency', service_type: 'domestic', status: 'new', created_at: '2026-12-09T10:00:00Z' },
  { id: 'faith', name: 'Umrah traveller', phone: '9888888888', area: 'Bengaluru', project_type: 'Umrah', source: 'umrah-contact', enquiry_scope: 'religious', service_type: 'umrah', status: 'quoted', created_at: '2026-12-09T09:00:00Z' },
];
vi.mock('@/integrations/supabase/client', () => ({ getSupabaseClient: () => ({
  auth: { getSession: async () => ({ data: { session: { user: { id: 'admin', app_metadata: { role: 'admin' } } } } }), signOut: vi.fn() },
  from: () => ({ select: () => ({ order: async () => ({ data: records, error: null }) }), update: (value: unknown) => { mocks.update(value); return { eq: () => ({ select: () => ({ single: mocks.single }) }) }; } }),
}) }));
vi.mock('next/navigation', () => ({ useRouter: () => ({ push: mocks.push }) }));
vi.mock('next/link', () => ({ default: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a> }));
vi.mock('@/components/AdminListings', () => ({ default: () => null }));
vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }));

beforeEach(() => { localStorage.clear(); window.history.replaceState(null, '', '/admin/dashboard'); vi.clearAllMocks(); });
describe('admin enquiry workflow', () => {
  it('combines form, service and destination filters and saves status changes', async () => {
    mocks.single.mockResolvedValue({ data: { ...records[0], status: 'contacted' }, error: null });
    render(<AdminDashboard />);
    await screen.findByText('Holiday traveller');
    fireEvent.click(screen.getByRole('button', { name: /Travel agency/ }));
    expect(screen.queryByText('Umrah traveller')).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Search enquiries'), { target: { value: 'Kerala' } });
    fireEvent.change(screen.getByLabelText('Filter by service'), { target: { value: 'domestic' } });
    expect(screen.getByText('Holiday traveller')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'View enquiry from Holiday traveller' }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('Kerala')).toBeInTheDocument();
    fireEvent.change(within(dialog).getByLabelText('Enquiry status'), { target: { value: 'contacted' } });
    await waitFor(() => expect(mocks.update).toHaveBeenCalledWith({ status: 'contacted' }));
    await waitFor(() => expect(within(dialog).getByLabelText('Enquiry status')).toHaveValue('contacted'));
  });
});
