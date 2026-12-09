import { describe, expect, it } from 'vitest';
import config from '../../next.config';
import { backHubPath, servicesIndexPath, serviceDetailPath, projectTypeDetailPath, projectsIndexPath, portfolioDetailPath } from '@/lib/marketing-paths';
import { getStaticSiteIndexSections } from '@/lib/site-index-data';
import { match, compile } from 'next/dist/compiled/path-to-regexp';

const base = '/religious/umrah-hajj/bangalore';
describe('religious travel URL migration', () => {
  it('redirects old city, area and service URLs without redirecting canonical routes', async () => {
    const rules = await config.redirects!();
    const redirect = (pathname: string) => {
      for (const rule of rules) {
        const result = match(rule.source)(pathname);
        if (result) {
          expect(rule.permanent).toBe(true);
          return compile(rule.destination)(result.params);
        }
      }
    };
    const oldBase = '/religious/umrah-hajj';
    for (const suffix of ['', '/rt-nagar', '/services', '/services/visa-assistance', '/packages/umrah', '/contact']) {
      expect(redirect(oldBase + suffix)).toBe(base + suffix);
      expect(redirect(base + suffix)).toBeUndefined();
    }
    for (const prefix of [oldBase, base]) {
      expect(redirect(prefix + '/services/family-umrah')).toBe(base + '/packages/family-umrah');
      expect(redirect(prefix + '/destinations')).toBe(base + '/destinations/makkah');
    }
  });
  it('generates canonical URLs for every religious travel navigation helper', () => {
    expect(backHubPath('bangalore')).toBe(base);
    expect(servicesIndexPath('bangalore')).toBe(base + '/services');
    expect(projectsIndexPath('bangalore')).toBe(base + '/journeys');
    expect(projectTypeDetailPath('bangalore', 'umrah')).toBe(base + '/packages/umrah');
    expect(projectTypeDetailPath('bangalore', 'group-umrah')).toBe(base + '/packages/family-umrah');
    expect(serviceDetailPath('bangalore', 'umrah-packages')).toBe(base + '/packages/umrah');
    expect(portfolioDetailPath('bangalore', 'makkah')).toBe(base + '/destinations/makkah');
  });
  it('permanently redirects legacy package paths and guides into the new namespace', async () => {
    const rules = await config.redirects!();
    expect(rules).toEqual(expect.arrayContaining([
      expect.objectContaining({ source: '/bangalore/:path*', destination: base + '/:path*', permanent: true }),
      expect.objectContaining({ source: '/packages/:path*', destination: base + '/packages/:path*', permanent: true }),
      expect.objectContaining({ source: '/umrah-package-guide-bangalore', destination: base + '/umrah-package-guide', permanent: true }),
    ]));
    for (const rule of rules) {
      expect(rule.destination).not.toMatch(/^\/bangalore(?:\/|$)/);
      expect(rule.source).not.toBe(rule.destination);
    }
  });
  it('keeps old Bangalore URLs out of the site index', () => {
    const links = getStaticSiteIndexSections().flatMap(section => section.links);
    expect(links.some(link => link.href.startsWith('/bangalore'))).toBe(false);
    expect(links.some(link => link.href === base + '/packages')).toBe(true);
  });
});
