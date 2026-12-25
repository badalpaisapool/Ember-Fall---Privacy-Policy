export const APP_INFO = {
  appName: 'Ember Fall - Earn Without Any Skill',
  shortName: 'Ember Fall',
  packageName: 'com.aistudio.earnarena.qwkrmz',
  contactEmail: 'payment.app.9090@gmail.com',
  platform: 'Android (Google Play)',
  effectiveDate: 'December 25, 2026',
  lastUpdated: 'December 25, 2026',
  version: '1.0',
  appAdsPath: '/app-ads.txt',
  appAdsLine: 'google.com, pub-2958305828877534, DIRECT, f08c47fec0942fa0',
} as const;

export interface TocItem {
  id: string;
  number: string;
  title: string;
}

export const POLICY_SECTIONS: TocItem[] = [
  { id: 'overview', number: '01', title: 'App Identity & Scope' },
  { id: 'data-collected', number: '02', title: 'Information We Collect' },
  { id: 'authentication', number: '03', title: 'Authentication & Cloud Backend' },
  { id: 'advertising', number: '04', title: 'Advertising & AdMob (AD_ID)' },
  { id: 'location', number: '05', title: 'Location Data (GPS)' },
  { id: 'media', number: '06', title: 'Media & Photo Picker' },
  { id: 'affiliate', number: '07', title: 'Affiliate Shopping Links' },
  { id: 'payouts', number: '08', title: 'Payout Processing' },
  { id: 'security', number: '09', title: 'Security & Data Retention' },
  { id: 'deletion', number: '10', title: 'Account & Data Deletion' },
  { id: 'children', number: '11', title: "Children's Privacy" },
  { id: 'rights', number: '12', title: 'Your Privacy Rights' },
  { id: 'changes', number: '13', title: 'Updates & Contact' },
];

export interface DataCategoryRow {
  category: string;
  examples: string;
  purpose: string;
  required: string;
}

export const DATA_CATEGORIES: DataCategoryRow[] = [
  {
    category: 'Account & Identity',
    examples: 'Google display name, email address, Google profile photo URL, Firebase UID',
    purpose: 'Sign-in via Google Sign-In, account recovery, reward balance ledger, support correspondence',
    required: 'Required',
  },
  {
    category: 'App Integrity & Diagnostics',
    examples: 'Firebase App Check attestation tokens, device model, OS version, app version, crash logs',
    purpose: 'Fraud, bot, emulator, and abuse prevention; service reliability',
    required: 'Required',
  },
  {
    category: 'Advertising Identifiers',
    examples: 'Android Advertising ID (AD_ID), ad interaction events, IP-derived approximate region',
    purpose: 'Serving, capping, and measuring Google AdMob ads',
    required: 'Resettable / OS-controlled',
  },
  {
    category: 'Location (GPS)',
    examples: 'Approximate and/or precise device location coordinates',
    purpose: 'Displaying local currency, regional leaderboards, and payout eligibility (India vs. International)',
    required: 'Permission-based',
  },
  {
    category: 'Selected Media',
    examples: 'Individual image file chosen via Android Photo Picker',
    purpose: 'Optional submission of payment proof screenshots during support review',
    required: 'Optional',
  },
  {
    category: 'Payout Details',
    examples: 'UPI ID (India), or bank account/IBAN/PIX, SWIFT/BIC/routing/sort code/BSB, beneficiary name, email & address (International)',
    purpose: 'Processing requested reward payouts and fulfilling financial/audit obligations',
    required: 'When requesting payout',
  },
];

export const DELETION_EMAIL_SUBJECT = 'Account Deletion Request - Ember Fall';
export const DELETION_EMAIL_BODY = `Hello Ember Fall Support Team,

I would like to request the permanent deletion of my account and associated personal data for Ember Fall - Earn Without Any Skill (com.aistudio.earnarena.qwkrmz).

Registered Google Account Email: [Insert your Google Sign-In email here]
In-App Display Name (optional): [Insert display name]
Region (India / International): [Insert country]

I understand that deleting my account permanently removes my profile, reward progress, and pending balances, except where records must be retained for legal, tax, or financial audit compliance.

Thank you.`;
