import { z } from 'zod';

const optionalText = (max: number) => z.string().trim().max(max).nullable();
export const enquirySchema = z.object({
  id: z.string().uuid(), name: z.string().trim().min(1).max(120),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{7,30}$/),
  area: z.string().trim().min(1).max(120), project_type: optionalText(120),
  message: optionalText(8000), source: z.string().trim().min(1).max(60),
  package_id: z.string().uuid().nullable(), package_name: optionalText(120),
  flight_option_id: optionalText(120), airline: optionalText(120), sharing: optionalText(120),
  preferred_departure: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(date => {
    const parsed = new Date(`${date}T12:00:00Z`);
    return !isNaN(parsed.getTime()) && parsed.toISOString().slice(0,10) === date;
  }).nullable(),
  travellers: z.number().int().min(1).max(200).nullable(),
  price_per_adult: z.number().positive().finite().max(9999999999).nullable(),
}).strict();
