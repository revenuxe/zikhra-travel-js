import { z } from 'zod';

const selectionSchema = z.object({
  flightId: z.string().max(200), departure: z.string().max(10), city: z.string().max(80),
  adults: z.number().int().min(1).max(20), children: z.number().int().min(0).max(20),
  infants: z.number().int().min(0).max(20), seniors: z.number().int().min(0).max(20),
});
export type PackageBookingSelection = z.infer<typeof selectionSchema>;
const key = (slug: string) => `zikhra-package-selection:${slug}`;
const maxAge = 30 * 60 * 1000;

export function savePackageBookingSelection(slug: string, selection: PackageBookingSelection) {
  try { sessionStorage.setItem(key(slug), JSON.stringify({ selection, savedAt: Date.now() })); } catch { /* Clean links still work without storage. */ }
}

export function readPackageBookingSelection(slug: string): PackageBookingSelection | undefined {
  try {
    const entry = JSON.parse(sessionStorage.getItem(key(slug)) || 'null');
    if (!entry || !Number.isFinite(entry.savedAt) || Date.now() - entry.savedAt < 0 || Date.now() - entry.savedAt > maxAge) return;
    const parsed = selectionSchema.safeParse(entry.selection);
    if (parsed.success) return parsed.data;
  } catch { /* Use package defaults when storage is unavailable or invalid. */ }
}
