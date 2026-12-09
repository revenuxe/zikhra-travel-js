import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import PackageExplorer from '@/views/marketing/PackageExplorer';
import { brochurePackages } from '@/lib/brochure-packages';
import type { CmsCategory, CmsPackage } from '@/lib/travel-cms-model';
import { matchingFlightOptions, sortPackagesByPrice } from '@/lib/package-selection';
import { readPackageBookingSelection } from '@/lib/package-booking-selection';

vi.mock('@/components/Header', () => ({ default: () => null }));
vi.mock('@/components/Footer', () => ({ default: () => null }));
vi.mock('@/components/BottomNav', () => ({ default: () => null }));
vi.mock('@/components/RamadanUmrahContent', () => ({ default: () => null }));
vi.mock('@/lib/travel-cms', async () => {
  const model = await import('@/lib/travel-cms-model');
  return { ...model, useTravelCatalogue: (initial: object) => ({ ...initial, loading: false, error: '' }) };
});

const category: CmsCategory = { id: 'classic', slug: 'classic', name: 'Umrah Packages', description: '', image_url: '/travel/makkah.webp', image_alt: 'Makkah', sort_order: 0, published: true, created_at: '', updated_at: '' };
const packages = brochurePackages(category.id).map((p, i) => ({ ...p, id: `package-${i}`, created_at: '', updated_at: '' })) as CmsPackage[];
const catalogue = { categories: [category], packages: [...packages].reverse() };

beforeEach(() => {
  sessionStorage.clear();
  window.history.replaceState(null, '', '/religious/umrah-hajj/bangalore/packages');
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('package selection and prices', () => {
  it('shows populated journeys and hides empty categories, including after choosing a journey', () => {
    const ramadan = { ...category, id: 'ramadan', slug: 'ramadan', name: 'Ramadan Umrah' };
    const hajj = { ...category, id: 'hajj', slug: 'hajj', name: 'Hajj Packages' };
    render(<PackageExplorer initialCatalogue={{ categories: [category, hajj, ramadan], packages: [...packages, { ...packages[0], id: 'ramadan-package', category_id: ramadan.id }] }} />);
    const journeys = screen.getByTestId('journey-scroll');
    expect(within(journeys).getByRole('button', { name: /Umrah Packages/ })).toBeInTheDocument();
    expect(within(journeys).getByRole('button', { name: /Ramadan Umrah/ })).toBeInTheDocument();
    expect(within(journeys).queryByRole('button', { name: /Hajj Packages/ })).not.toBeInTheDocument();
    fireEvent.click(within(journeys).getByRole('button', { name: /Umrah Packages/ }));
    expect(within(journeys).getByRole('button', { name: /Ramadan Umrah/ })).toBeInTheDocument();
    expect(within(journeys).queryByRole('button', { name: /Hajj Packages/ })).not.toBeInTheDocument();
  });
  it('defaults to All and renders every card and package button cheapest first', () => {
    render(<PackageExplorer initialCategory="classic" initialCatalogue={catalogue} />);
    expect(screen.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('heading', { level: 3 }).map(el => el.textContent)).toEqual(packages.map(p => p.name));
    const selection = screen.getByLabelText('Package selection');
    expect(within(selection).getAllByRole('link').map(el => el.textContent)).toEqual(packages.map(p => p.name));
    expect(within(selection).getAllByRole('link')[0]).toHaveAttribute('href', `/religious/umrah-hajj/bangalore/packages/${packages[0].slug}`);
  });
  it('links packages to their own pages, and All restores every card from a focused view', () => {
    render(<PackageExplorer initialCategory="classic" initialPackageId={packages[2].id} initialCatalogue={catalogue} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1);
    const selection = screen.getByLabelText('Package selection');
    expect(within(selection).getByRole('link', { name: packages[2].name, exact: true })).toHaveAttribute('href', `/religious/umrah-hajj/bangalore/packages/${packages[2].slug}`);
    fireEvent.click(screen.getByRole('button', { name: 'All', exact: true }));
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
    expect(window.location.search).toBe('');
  });
  it('preserves direct package links', () => {
    render(<PackageExplorer initialCategory="classic" initialPackageSlug={packages[1].slug} initialCatalogue={catalogue} />);
    expect(screen.getAllByRole('heading', { level: 3 }).map(el => el.textContent)).toEqual([packages[1].name]);
  });
  it('keeps flight selection and enquiry prices independent between cards', () => {
    const flights = (base: number) => [
      { id: 'saudia', airline: 'Saudia', rate: base + 10000, dates: [] },
      { id: 'indigo', airline: 'IndiGo', rate: base, dates: [] },
    ];
    const items = [{ ...packages[0], options: flights(80000) }, { ...packages[1], options: flights(100000) }];
    render(<PackageExplorer initialCategory="classic" initialCatalogue={{ categories: [category], packages: items }} />);
    const cards = screen.getAllByRole('article');
    const enquiryFlight = (card: HTMLElement, index: number) => {
      const link = within(card).getByRole('link', { name: /Enquire now/ });
      expect(link).toHaveAttribute('href', `/religious/umrah-hajj/bangalore/packages/${items[index].slug}`);
      link.addEventListener('click', event=>event.preventDefault(), { once: true });
      fireEvent.click(link);
      return readPackageBookingSelection(items[index].slug)?.flightId;
    };
    expect(enquiryFlight(cards[0], 0)).toBe('indigo');
    expect(enquiryFlight(cards[1], 1)).toBe('indigo');
    fireEvent.click(within(cards[0]).getByRole('button', { name: /Saudia/ }));
    expect(enquiryFlight(cards[0], 0)).toBe('saudia');
    expect(enquiryFlight(cards[1], 1)).toBe('indigo');
  });
  it('sorts by the cheapest matching option, handles shared flight IDs, and leaves source data unchanged', () => {
    const mixed: CmsPackage[] = [
      { ...packages[0], options: [{ id: 'shared', airline: 'Saudia', rate: 150000, dates: ['2027-01-01'] }, { id: 'cheap', airline: 'IndiGo', rate: 80000, dates: [] }] },
      { ...packages[1], options: [{ id: 'shared', airline: 'Saudia', rate: 100000, dates: ['2027-01-01'] }] },
    ];
    const snapshot = JSON.stringify(mixed);
    expect(sortPackagesByPrice(mixed).map(p => p.id)).toEqual([mixed[0].id, mixed[1].id]);
    expect(sortPackagesByPrice(mixed, 'Saudia').map(p => p.id)).toEqual([mixed[1].id, mixed[0].id]);
    expect(sortPackagesByPrice(mixed, 'all', '2027-01-01').map(p => p.id)).toEqual([mixed[1].id, mixed[0].id]);
    expect(sortPackagesByPrice(mixed, 'all', '2027-02-01')).toEqual([]);
    expect(matchingFlightOptions(mixed[0])[0].rate).toBe(80000);
    expect(JSON.stringify(mixed)).toBe(snapshot);
  });
});
