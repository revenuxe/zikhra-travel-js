import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { ramadanBrochurePackages } from '@/lib/ramadan-brochure-packages';
import { flightSchema } from '@/lib/travel-cms-model';

describe('Ramadan 2027 brochure', () => {
  const packages = ramadanBrochurePackages('ramadan-category');
  it('retains the brochure names, prices and variable durations', () => {
    expect(packages.map(p => p.name)).toEqual(['First 15 Days', 'Last 20 Days', 'Full Month', 'Shuttle Package']);
    expect(packages.map(p => flightSchema.parse(p.options)[0].rate)).toEqual([130313, 175313, 230313, 185313]);
    expect(packages.map(p => p.duration_days)).toEqual([15, null, null, null]);
    expect(packages[1].description).toContain('18/20 days');
    expect(packages[2].description).toContain('32/34 days');
    expect(packages[1].itinerary).toEqual(['First stay: 5 days in Madinah', 'Second stay: 12 days in Makkah']);
    expect(packages[3].hotel_details).toContain('1,850 metres');
    expect(packages[3].hotel_details).toContain('1,950 metres');
    expect(packages[0].inclusions).not.toContain('Eid in Makkah');
    expect(packages[1].inclusions).toContain('Eid in Makkah');
  });
  it('uses existing WebP assets, no invented departure dates and matching migration data', () => {
    for (const pkg of packages) {
      expect(existsSync(`public${pkg.image_url}`)).toBe(true);
      expect(flightSchema.parse(pkg.options)[0].dates).toEqual([]);
      expect(pkg.category_id).toBe('ramadan-category');
    }
    const sql = readFileSync('supabase/migrations/20261208130000_ramadan_2027_packages.sql', 'utf8');
    const payload = sql.split('$packages$')[1];
    expect(JSON.parse(payload)).toEqual(ramadanBrochurePackages('00000000-0000-0000-0000-000000000000'));
  });
});
