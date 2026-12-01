import { homePage } from './homePage';
import { organizationPage, socialProject } from './organization';
import { product, productVariant } from './product';
import { service } from './service';
import { siteSettings } from './siteSettings';
import { faq, policyPage, sizeGuide } from './support';
import { category, collection } from './taxonomy';

export const schemaTypes = [
  siteSettings,
  homePage,
  category,
  collection,
  productVariant,
  product,
  service,
  organizationPage,
  socialProject,
  faq,
  sizeGuide,
  policyPage,
];
