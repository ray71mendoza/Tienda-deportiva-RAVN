import { describe, expect, it } from 'vitest';
import {
  assertProductionReadiness,
  filterByEnvironmentProvenance,
} from '@/data/content-source';
import { DEMO_ORGANIZATION, DEMO_SOCIAL_PROJECTS } from '@/data/fixtures/organization';
import { DEMO_PRODUCTS } from '@/data/fixtures/products';
import { DEMO_SERVICES } from '@/data/fixtures/services';
import { DEMO_HOME_PAGE, getDemoSiteSettings } from '@/data/fixtures/site';
import { DEMO_FAQS, DEMO_POLICY_PAGES, DEMO_SIZE_GUIDES } from '@/data/fixtures/support';
import { DEMO_CATEGORIES, DEMO_COLLECTIONS } from '@/data/fixtures/taxonomy';

describe('Production demo-content and readiness guards', () => {
  it('excludes all demo-provenance products when environment is production', () => {
    const prodProducts = filterByEnvironmentProvenance(DEMO_PRODUCTS, 'production');
    expect(prodProducts).toEqual([]);

    const previewProducts = filterByEnvironmentProvenance(DEMO_PRODUCTS, 'preview');
    expect(previewProducts).toHaveLength(30);
  });

  it('reports blocking production-readiness issues when brand, policies, WhatsApp, or verified catalog are incomplete', () => {
    const demoSite = {
      ...getDemoSiteSettings(),
      environment: 'production' as const,
      contentSource: 'fixtures' as const,
      whatsappNumber: undefined,
    };

    const issues = assertProductionReadiness({
      site: demoSite,
      homePage: DEMO_HOME_PAGE,
      categories: DEMO_CATEGORIES,
      collections: DEMO_COLLECTIONS,
      products: [],
      services: DEMO_SERVICES,
      organization: DEMO_ORGANIZATION,
      socialProjects: DEMO_SOCIAL_PROJECTS,
      faqs: DEMO_FAQS,
      sizeGuides: DEMO_SIZE_GUIDES,
      policyPages: DEMO_POLICY_PAGES,
    });

    expect(issues.length).toBeGreaterThanOrEqual(5);
    expect(issues.some((i) => i.includes('Sanity CMS'))).toBe(true);
    expect(issues.some((i) => i.includes('WhatsApp'))).toBe(true);
    expect(issues.some((i) => i.includes('privacidad'))).toBe(true);
  });
});
