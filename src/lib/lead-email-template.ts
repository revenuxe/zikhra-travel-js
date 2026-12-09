import { scopeLabels, serviceLabels } from './enquiry-classification';
import type { Database } from '@/integrations/supabase/types';

export type NotificationLead = Database['public']['Tables']['leads']['Row'];
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);

export function leadEmailContent(lead: NotificationLead) {
  const fields = [
    ['Name', lead.name], ['Phone', lead.phone], ['Email', lead.email],
    ['Form', lead.enquiry_scope ? scopeLabels[lead.enquiry_scope] : null], ['Service', lead.service_type ? serviceLabels[lead.service_type] : null], ['Destination', lead.destination], ['Page', lead.page_path],
    ['Departure city', lead.area], ['Journey', lead.project_type], ['Package', lead.package_name],
    ['Airline / flight option', lead.airline], ['Room sharing', lead.sharing],
    ['Preferred departure', lead.preferred_departure || 'Flexible / to discuss'],
    ['Travellers', lead.travellers == null ? 'To discuss' : String(lead.travellers)],
    ['Indicative price per adult', lead.price_per_adult == null ? null : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(lead.price_per_adult)],
    ['Source', lead.source || 'website'], ['Enquiry ID', lead.id],
  ].filter((pair): pair is [string, string] => pair[1] != null && pair[1] !== '');
  const subject = `New Zikhra enquiry: ${lead.name} — ${lead.package_name || lead.project_type || 'Travel enquiry'}`.replace(/[\r\n]/g, ' ').slice(0, 180);
  const text = ['New website enquiry — Zikhra Tours & Travels', '', ...fields.map(([key,value])=>`${key}: ${value}`), '', 'Message / travel requirements', lead.message || 'No additional message.', '', 'Manage enquiries: https://www.zikhra.com/admin/dashboard'].join('\n');
  const html = `<div style="background:#f5f5f0;padding:24px;font-family:Arial,sans-serif;color:#172c22"><div style="max-width:620px;margin:auto;background:white;border:1px solid #dedbd0;border-radius:18px;overflow:hidden"><div style="background:#102e21;color:white;padding:24px"><p style="margin:0 0 8px;font-size:12px;letter-spacing:2px">ZIKHRA TOURS &amp; TRAVELS</p><h1 style="margin:0;font-size:24px">New website enquiry</h1></div><div style="padding:24px"><table style="width:100%;border-collapse:collapse;font-size:14px">${fields.map(([key,value])=>`<tr><th style="text-align:left;vertical-align:top;padding:10px 12px 10px 0;color:#666;font-weight:normal;width:38%;border-bottom:1px solid #eee">${escapeHtml(key)}</th><td style="padding:10px 0;border-bottom:1px solid #eee;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`).join('')}</table><h2 style="font-size:16px;margin-top:24px">Message / travel requirements</h2><div style="padding:16px;background:#f5f7f2;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.7">${escapeHtml(lead.message || 'No additional message.')}</div><a href="https://www.zikhra.com/admin/dashboard" style="display:inline-block;margin-top:24px;border-radius:10px;background:#102e21;color:white;padding:13px 20px;text-decoration:none;font-size:14px">Open admin dashboard</a><p style="margin-top:20px;font-size:11px;color:#777">This is an enquiry notification. Prices and availability require confirmation.</p></div></div></div>`;
  return { subject, html, text };
}
