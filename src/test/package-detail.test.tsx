import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import PackageDetail from '@/views/marketing/PackageDetail';
import { brochurePackages } from '@/lib/brochure-packages';
import type { CmsCategory, CmsPackage } from '@/lib/travel-cms-model';

vi.mock('@/components/Header', () => ({ default: () => null }));
vi.mock('@/components/Footer', () => ({ default: () => null }));
vi.mock('@/lib/travel-cms', async () => ({ useTravelCatalogue: (initial: object) => ({ ...initial, loading: false, error: '' }) }));

const category: CmsCategory = { id: 'classic', slug: 'classic', name: 'Umrah Packages', description: '', image_url: '', image_alt: '', sort_order: 0, published: true, created_at: '', updated_at: '' };
const pkg = { ...brochurePackages(category.id)[0], id: 'package', created_at: '', updated_at: '', itinerary: ['Stay in Makkah', 'Continue to Madinah'], exclusions: ['Personal expenses'], options: [
  { id: 'saudia', airline: 'Saudia', rate: 100000, dates: ['2099-01-01'], seatsByDate: { '2099-01-01': 7 } },
  { id: 'indigo', airline: 'IndiGo', rate: 80000, dates: [] },
] } as CmsPackage;
const catalogue = { categories: [category], packages: [pkg] };

beforeEach(() => {
  sessionStorage.clear();
  window.history.replaceState(null, '', `/religious/umrah-hajj/bangalore/packages/${pkg.slug}`);
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} });
  HTMLElement.prototype.scrollIntoView = vi.fn();
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('dedicated package details', () => {
  it('shows structured package content and synchronizes both booking links with the quote', () => {
    render(<PackageDetail slug={pkg.slug} initialCatalogue={catalogue}/>);
    for (const name of ['Package overview', 'Hotels & accommodation', 'What’s included', 'Your travel plan', 'Not included', 'Before you book']) {
      expect(screen.getByRole('heading', { name, exact: true })).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(pkg.name);
    expect(within(screen.getByLabelText('Quick booking')).getByText('₹1,60,000')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Saudia/ }));
    fireEvent.change(screen.getByLabelText('Adults (12+)'), { target: { value: '3' } });
    expect(within(screen.getByLabelText('Quick booking')).getByText('₹3,00,000')).toBeInTheDocument();
    expect(screen.getByText('₹1,00,000 per adult × 3')).toBeInTheDocument();
    const links = screen.getAllByRole('link', { name: /Book Now/ });
    expect(links).toHaveLength(2);
    expect(links[0].getAttribute('href')).toBe(links[1].getAttribute('href'));
    const url = new URL(links[0].getAttribute('href')!, 'https://example.com');
    expect(url.searchParams.get('packageId')).toBe(pkg.id);
    expect(url.searchParams.get('flightId')).toBe('saudia');
    expect(url.searchParams.get('departure')).toBe('2099-01-01');
    expect(url.searchParams.get('travellers')).toBe('3');
    expect(url.searchParams.get('message')).toContain('₹3,00,000');
  });
  it('restores flight, departure and traveller choices passed from the package card', () => {
    window.history.replaceState(null, '', `?flightId=saudia&departure=2099-01-01&adults=4&children=1&city=Mysuru`);
    render(<PackageDetail slug={pkg.slug} initialCatalogue={catalogue}/>);
    expect(screen.getByLabelText('Adults (12+)')).toHaveValue(4);
    expect(screen.getByLabelText('Children (2–11)')).toHaveValue(1);
    const url = new URL(screen.getAllByRole('link', { name: /Book Now/ })[0].getAttribute('href')!, 'https://example.com');
    expect(url.searchParams.get('flightId')).toBe('saudia');
    expect(url.searchParams.get('city')).toBe('Mysuru');
    expect(url.searchParams.get('travellers')).toBe('5');
    expect(window.location.search).toBe('');
  });
  it('prevents booking a sold-out departure', () => {
    render(<PackageDetail slug={pkg.slug} initialCatalogue={{ ...catalogue, packages: [{ ...pkg, options: [{ id: 'sold', airline: 'Saudia', rate: 90000, dates: ['2099-01-01'], seatsByDate: { '2099-01-01': 0 } }] }] }}/>);
    expect(screen.queryByRole('link', { name: /Book Now/ })).not.toBeInTheDocument();
    for (const button of screen.getAllByRole('button', { name: 'Sold out', exact: true })) expect(button).toBeDisabled();
  });
  it('updates the subtotal for one adult and keeps child fares separate', () => {
    render(<PackageDetail slug={pkg.slug} initialCatalogue={catalogue}/>);
    fireEvent.change(screen.getByLabelText('Adults (12+)'), { target: { value: '1' } });
    fireEvent.change(screen.getByLabelText('Children (2–11)'), { target: { value: '2' } });
    const bar = within(screen.getByLabelText('Quick booking'));
    expect(bar.getByText('1 adult · subtotal')).toBeInTheDocument();
    expect(bar.getByText('₹80,000')).toBeInTheDocument();
    expect(bar.getByText('Child / infant fares extra')).toBeInTheDocument();
    expect(screen.getByText('Subtotal for 1 adult')).toBeInTheDocument();
  });
  it('supports traveller steppers and keeps seniors within the adult count', () => {
    render(<PackageDetail slug={pkg.slug} initialCatalogue={catalogue}/>);
    fireEvent.click(screen.getByRole('button', { name: 'Add Adults', exact: true }));
    expect(screen.getByLabelText('Adults (12+)')).toHaveValue(3);
    fireEvent.change(screen.getByLabelText('Seniors, within adults'), { target: { value: '3' } });
    expect(screen.getByRole('button', { name: 'Add Seniors', exact: true })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Remove Adults', exact: true }));
    expect(screen.getByLabelText('Seniors, within adults')).toHaveValue(2);
    expect(screen.getByRole('button', { name: 'Remove Children', exact: true })).toBeDisabled();
    expect(within(screen.getByLabelText('Quick booking')).getByText('₹1,60,000')).toBeInTheDocument();
  });
});
