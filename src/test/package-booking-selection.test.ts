import { beforeEach, describe, expect, it, vi, afterEach } from 'vitest';
import { readPackageBookingSelection, savePackageBookingSelection } from '@/lib/package-booking-selection';

const selection = { flightId: 'saudia', departure: '2027-01-01', adults: 2, children: 1, infants: 0, seniors: 1, city: 'Bangalore' };
beforeEach(() => sessionStorage.clear());
afterEach(() => vi.restoreAllMocks());
describe('clean package links', () => {
  it('preserves choices per package without putting them in the URL', () => {
    savePackageBookingSelection('umrah', selection);
    expect(readPackageBookingSelection('umrah')).toEqual(selection);
    expect(readPackageBookingSelection('ramadan')).toBeUndefined();
  });
  it('ignores expired, invalid and unavailable browser storage', () => {
    savePackageBookingSelection('umrah', selection);
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 31 * 60_000);
    expect(readPackageBookingSelection('umrah')).toBeUndefined();
    sessionStorage.setItem('zikhra-package-selection:umrah', '{bad');
    expect(readPackageBookingSelection('umrah')).toBeUndefined();
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw Error('disabled'); });
    expect(() => savePackageBookingSelection('umrah', selection)).not.toThrow();
  });
});
