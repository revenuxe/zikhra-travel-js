import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import AdminListings from '@/components/AdminListings';

const fixtures = vi.hoisted(() => ({
  categories: [
    { id: 'umrah', name: 'Umrah Packages', slug: 'classic', published: true, sort_order: 0 },
    { id: 'ramadan', name: 'Ramadan Umrah', slug: 'ramadan', published: true, sort_order: 1 },
    { id: 'hajj', name: 'Hajj Packages', slug: 'hajj', published: true, sort_order: 2 },
  ],
  packages: [
    { id: 'one', category_id: 'umrah', name: 'Umrah Stay', published: true, image_url: '' },
    { id: 'two', category_id: 'ramadan', name: 'Ramadan Stay', published: false, image_url: '' },
  ],
}));

vi.mock('@/integrations/supabase/client', () => ({
  getSupabaseClient: () => ({ from: (table: string) => ({ select: () => ({ order: () => ({ order: async () => ({ data: table === 'travel_categories' ? fixtures.categories : fixtures.packages, error: null }) }) }) }) }),
}));

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  window.history.replaceState(null, '', '/admin');
  vi.stubGlobal('crypto', { randomUUID: () => 'new-flight-id' });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('admin package category filters', () => {
  it('filters by category alongside search, labels cards and supports empty categories', async () => {
    render(<AdminListings adminId="admin" active />);
    const nav = await screen.findByRole('navigation', { name: 'Filter packages by category' });
    await screen.findByRole('button', { name: 'Edit Umrah Stay' });
    fireEvent.click(within(nav).getByRole('button', { name: 'Ramadan Umrah (1)', exact: true }));
    expect(screen.queryByRole('button', { name: 'Edit Umrah Stay' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Edit Ramadan Stay' })).toBeInTheDocument();
    expect(screen.getByText(/Ramadan Umrah.*Draft/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Search listings'), { target: { value: 'unmatched' } });
    expect(screen.getByText('No listings match your search.')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Search listings'), { target: { value: '' } });
    fireEvent.click(within(nav).getByRole('button', { name: 'Hajj Packages (0)', exact: true }));
    expect(screen.getByText('No packages in this category yet. Add a package to get started.')).toBeInTheDocument();
    fireEvent.click(within(nav).getByRole('button', { name: 'All packages (2)', exact: true }));
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
  it('remembers the category and preselects it for new packages', async () => {
    const view = render(<AdminListings adminId="admin" active />);
    const nav = await screen.findByRole('navigation', { name: 'Filter packages by category' });
    await screen.findByRole('button', { name: 'Edit Umrah Stay' });
    fireEvent.click(within(nav).getByRole('button', { name: 'Ramadan Umrah (1)', exact: true }));
    await waitFor(() => expect(JSON.parse(localStorage.getItem('zikhra-listings-workspace:admin')!).packageCategory).toBe('ramadan'));
    view.unmount();
    render(<AdminListings adminId="admin" active />);
    await waitFor(() => expect(screen.getByRole('button', { name: 'Ramadan Umrah (1)', exact: true })).toHaveAttribute('aria-pressed', 'true'));
    fireEvent.click(screen.getByRole('button', { name: 'Add package', exact: true }));
    expect(await screen.findByLabelText('Category')).toHaveValue('ramadan');
  });
});
