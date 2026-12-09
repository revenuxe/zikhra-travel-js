import { describe, expect, it } from 'vitest';
import { classifyEnquiry } from '@/lib/enquiry-classification';
import { enquirySchema } from '@/lib/enquiry-schema';

describe('service-specific enquiries', () => {
  it('separates form origin from the requested service', () => {
    expect(classifyEnquiry({ source: 'agency-contact', project_type: 'Family Umrah' })).toEqual({ enquiry_scope: 'agency', service_type: 'umrah' });
    expect(classifyEnquiry({ source: 'umrah-contact', project_type: 'Hajj enquiry' })).toEqual({ enquiry_scope: 'religious', service_type: 'hajj' });
  });
  it('classifies legacy enquiries without inventing a category for unknown records', () => {
    expect(classifyEnquiry({ source: 'contact', package_name: 'Zikhra Harmony Umrah' })).toEqual({ enquiry_scope: 'religious', service_type: 'umrah' });
    expect(classifyEnquiry({ project_type: 'Corporate travel' })).toEqual({ enquiry_scope: 'agency', service_type: 'corporate' });
    expect(classifyEnquiry({ source: 'website' })).toEqual({ enquiry_scope: 'unspecified', service_type: 'general' });
  });
  it('preserves explicitly recorded origin when a package is religious', () => {
    expect(classifyEnquiry({ enquiry_scope: 'agency', package_name: 'Family Umrah', service_type: 'umrah' })).toEqual({ enquiry_scope: 'agency', service_type: 'umrah' });
  });
  it('rejects query strings and external URLs in the recorded form path', () => {
    const path = enquirySchema.shape.page_path;
    expect(path.safeParse('/contact').success).toBe(true);
    expect(path.safeParse('/religious/umrah-hajj/bangalore/contact').success).toBe(true);
    expect(path.safeParse('/contact?phone=9999999999').success).toBe(false);
    expect(path.safeParse('https://example.com').success).toBe(false);
    expect(path.safeParse('//example.com').success).toBe(false);
  });
});
