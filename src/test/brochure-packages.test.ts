import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { brochurePackages } from '@/lib/brochure-packages';
import { flightSchema } from '@/lib/travel-cms-model';

describe('Zikhra brochure collection', () => {
  const packages = brochurePackages('umrah-category');
  it('preserves all four brochure prices with editable, unannounced dates', () => {
    expect(packages.map(pkg => flightSchema.parse(pkg.options)[0].rate)).toEqual([85313, 95313, 105313, 125313]);
    expect(new Set(packages.map(pkg => pkg.slug)).size).toBe(4);
    for (const pkg of packages) {
      const flight = flightSchema.parse(pkg.options)[0];
      expect(flight.dates).toEqual([]);
      expect(flight.seatsByDate).toBeUndefined();
      expect(pkg.name).toMatch(/^Zikhra /);
      expect(pkg.category_id).toBe('umrah-category');
      expect(pkg.duration_days).toBe(14);
      expect(pkg.image_url).toMatch(/\.webp$/);
      expect(existsSync(`public${pkg.image_url}`)).toBe(true);
    }
  });
  it('keeps tier-specific services and distances accurate', () => {
    expect(packages[0].inclusions).toContain('Shuttle bus service');
    expect(packages[0].inclusions).not.toContain('Laundry service');
    expect(packages[1].inclusions).toContain('Laundry service');
    expect(packages[2].hotel_details).toContain('550 metres');
    expect(packages[3].hotel_details).toContain('350 metres');
    expect(flightSchema.parse(packages[3].options)[0].airline).toBe('Saudia');
  });
});
