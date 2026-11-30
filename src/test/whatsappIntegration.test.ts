import { describe, it, expect } from 'vitest';
import { SITE, SITE_LOCATION, MARKETS } from '@/data/site';
import { buildWhatsAppUrl, AURELIA_PHONE_NUMBER, AURELIA_WHATSAPP_NUMBER } from '@/lib/whatsapp';

describe('Global Phone Number & WhatsApp Integration', () => {
  it('uses the single official phone number across all site configurations', () => {
    expect(SITE.phones[0].display).toBe('+91 86239 80239');
    expect(SITE.phones[0].href).toBe('tel:+918623980239');
    expect(SITE.phones[1].display).toBe('+91 86239 80239');
    expect(SITE.phones[1].href).toBe('tel:+918623980239');

    expect(SITE_LOCATION.Pune.phone.display).toBe('+91 86239 80239');
    expect(SITE_LOCATION.Pune.phone.href).toBe('tel:+918623980239');
    expect(SITE_LOCATION.Dubai.phone.display).toBe('+91 86239 80239');
    expect(SITE_LOCATION.Dubai.phone.href).toBe('tel:+918623980239');

    expect(MARKETS[0].phone.display).toBe('+91 86239 80239');
    expect(MARKETS[1].phone.display).toBe('+91 86239 80239');

    expect(SITE.whatsapp).toBe('https://wa.me/918623980239');
    expect(SITE_LOCATION.Pune.whatsapp).toBe('https://wa.me/918623980239');
    expect(SITE_LOCATION.Dubai.whatsapp).toBe('https://wa.me/918623980239');
  });

  it('builds a properly encoded WhatsApp URL with all form parameters', () => {
    const url = buildWhatsAppUrl({
      type: 'property',
      market: 'Pune',
      propertyOrProject: 'Lodha Massimo (Baner, Pune)',
      data: {
        'Full name': 'Rahul Sharma',
        'Mobile': '+91 9876543210',
        'Email': 'rahul@example.com',
        'Message': 'Interested in 4.5 BHK layout and payment schedule.',
      },
    });

    expect(url).toContain(`https://wa.me/${AURELIA_WHATSAPP_NUMBER}?text=`);
    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('Property Enquiry');
    expect(decoded).toContain('Pune, India');
    expect(decoded).toContain('Lodha Massimo (Baner, Pune)');
    expect(decoded).toContain('Rahul Sharma');
    expect(decoded).toContain('+91 9876543210');
    expect(decoded).toContain('rahul@example.com');
    expect(decoded).toContain('Interested in 4.5 BHK layout');
  });

  it('formats Dubai project enquiries correctly', () => {
    const url = buildWhatsAppUrl({
      type: 'project',
      market: 'Dubai',
      propertyOrProject: 'Palm Jebel Ali (Jebel Ali, Dubai)',
      data: {
        'Full name': 'Sara Al-Maktoum',
        'Mobile': '+971 50 1234567',
        'Email': 'sara@example.com',
        'Message': 'Requesting brochure for 6 BR Beach Villa.',
      },
    });

    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('Project Enquiry');
    expect(decoded).toContain('Dubai, UAE');
    expect(decoded).toContain('Palm Jebel Ali (Jebel Ali, Dubai)');
    expect(decoded).toContain('Sara Al-Maktoum');
    expect(decoded).toContain('+971 50 1234567');
  });

  it('formats List Property submissions with owner details', () => {
    const url = buildWhatsAppUrl({
      type: 'list-property',
      market: 'Pune',
      data: {
        'I want to': 'Sell my property',
        'I am a': 'Property owner',
        'First name': 'Vikram',
        'Last name': 'Patil',
        'Mobile': '9822012345',
        'Email': 'vikram@example.com',
        'Property location': 'Koregaon Park, Pune',
        'Property type': 'Villa',
        'Additional details (optional)': '3,500 sq ft independent bungalow',
      },
    });

    const decoded = decodeURIComponent(url);
    expect(decoded).toContain('List Property Submission');
    expect(decoded).toContain('Sell my property');
    expect(decoded).toContain('Property owner');
    expect(decoded).toContain('Vikram Patil');
    expect(decoded).toContain('Koregaon Park, Pune');
    expect(decoded).toContain('Villa');
    expect(decoded).toContain('3,500 sq ft independent bungalow');
  });
});
