import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { useTravelCatalogue } from '@/lib/travel-cms';

const connection = vi.hoisted(() => ({ from: vi.fn(() => ({ select: () => ({ eq: () => ({ order: () => ({ order: async () => ({ data: [], error: null }) }) }) }) })) }));
vi.mock('@/integrations/supabase/client', () => ({ getSupabaseClient: () => connection }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('public catalogue loading', () => {
  it('uses server data without a duplicate browser request', () => {
    const initial = { categories: [], packages: [] };
    const { result } = renderHook(() => useTravelCatalogue(initial));
    expect(result.current.loading).toBe(false);
    expect(connection.from).not.toHaveBeenCalled();
  });
  it('shares one fetch between simultaneous fallback consumers and reuses the result', async () => {
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 120_000);
    const { result } = renderHook(() => ({ first: useTravelCatalogue(), second: useTravelCatalogue() }));
    await waitFor(() => expect(result.current.first.loading).toBe(false));
    expect(result.current.second.loading).toBe(false);
    expect(connection.from).toHaveBeenCalledTimes(2); // One categories query and one packages query.
    const next = renderHook(() => useTravelCatalogue());
    expect(next.result.current.loading).toBe(false);
    expect(connection.from).toHaveBeenCalledTimes(2);
  });
});
