import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export interface LinkItem {
  label: string;
  href: string;
}

export interface TextItem {
  title: string;
  description: string;
}

export interface SiteContent {
  metadata: {
    name: string;
    title: string;
    description: string;
    language: string;
    baseUrl: string;
    ogImage: string;
  };
  professional: {
    fullName: string;
    role: string;
    crp: string;
    city: string;
    modality: string;
  };
  navigation: LinkItem[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    image: string;
    imageAlt: string;
  };
  about: {
    title: string;
    biography: string;
    formationTitle: string;
    formation: string[];
    approachTitle: string;
    approach: string;
    image: string;
    imageAlt: string;
  };
  services: {
    title: string;
    description: string;
    items: TextItem[];
  };
  howItWorks: {
    title: string;
    description: string;
    items: TextItem[];
  };
  approach: {
    title: string;
    description: string;
    highlights: string[];
  };
  faq: {
    title: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  contact: {
    title: string;
    description: string;
    whatsapp: LinkItem & { value: string };
    email: LinkItem & { value: string };
    location: {
      label: string;
      value: string;
    };
    instagram?: LinkItem & { value: string };
  };
  footer: {
    privacyNote: string;
    copyright: string;
  };
}

const rawContent = readFileSync(join(process.cwd(), "src/content/site.yml"), "utf8");
const siteContent = parse(rawContent) as SiteContent;

export default siteContent;
