import type { ReactNode } from "react";

interface PartnerBrand {
  name: string;
  tagline: string;
  mark: ReactNode;
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    name: "Razorpay",
    tagline: "Fintech",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#EFF6FF" />
        <path d="M16.5 6 10 15.5h5L12.5 22l7-10h-5L16.5 6Z" fill="#0C6CF2" />
      </svg>
    ),
  },
  {
    name: "Zoho",
    tagline: "SaaS",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#FFF7ED" />
        <rect x="4.5" y="10" width="8" height="8" rx="1.5" fill="#E42527" />
        <rect x="10.5" y="10" width="8" height="8" rx="1.5" fill="#089949" />
        <rect x="15.5" y="10" width="8" height="8" rx="1.5" fill="#F9B21D" />
      </svg>
    ),
  },
  {
    name: "Infosys",
    tagline: "Enterprise IT",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#EFF8FF" />
        <circle cx="14" cy="14" r="7" fill="none" stroke="#007CC3" strokeWidth="2.4" />
        <path d="M14 10v8M11 12.5h6" stroke="#007CC3" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Swiggy",
    tagline: "Consumer Tech",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#FFF3EB" />
        <path d="M14 5.5c-3.5 0-6 2.6-6 6 0 4.6 6 10.5 6 10.5s6-5.9 6-10.5c0-3.4-2.5-6-6-6Zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4Z" fill="#FC8019" />
      </svg>
    ),
  },
  {
    name: "Freshworks",
    tagline: "Cloud SaaS",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#ECFDF5" />
        <path d="M8 14a6 6 0 0 1 6-6h6v6a6 6 0 0 1-12 0Z" fill="#16A34A" />
      </svg>
    ),
  },
  {
    name: "Accenture",
    tagline: "Consulting",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#FAF5FF" />
        <path d="m9 9 10 5-10 5" fill="none" stroke="#9333EA" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "TCS",
    tagline: "Global IT",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#F0F9FF" />
        <path d="M8 10h12M14 10v9" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Paytm",
    tagline: "Payments",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#ECFEFF" />
        <rect x="6.5" y="9" width="15" height="10" rx="2" fill="#00BAF2" />
        <rect x="9" y="12.5" width="7" height="2.2" rx="1" fill="#002E6E" />
      </svg>
    ),
  },
  {
    name: "Nykaa",
    tagline: "D2C Retail",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#FDF2F8" />
        <path d="M8.5 20V8l11 12V8" fill="none" stroke="#E80071" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: "Flipkart",
    tagline: "E-Commerce",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#FEFCE8" />
        <rect x="7" y="8" width="14" height="12" rx="2.5" fill="#2874F0" />
        <path d="M11 17v-6h6M11 14h4.5" stroke="#FFE500" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Cognizant",
    tagline: "Digital Eng",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#EFF6FF" />
        <path d="M19 10a6 6 0 1 0 0 8" fill="none" stroke="#1D4ED8" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Wipro",
    tagline: "Tech Services",
    mark: (
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <rect width="28" height="28" rx="6" fill="#F5F3FF" />
        <circle cx="14" cy="14" r="5" fill="none" stroke="#6D28D9" strokeWidth="2.2" strokeDasharray="3 3" />
        <circle cx="14" cy="14" r="2" fill="#EA580C" />
      </svg>
    ),
  },
];
