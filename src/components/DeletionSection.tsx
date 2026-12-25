import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { APP_INFO, DELETION_EMAIL_BODY, DELETION_EMAIL_SUBJECT } from '../data/policyData';

const STEPS = [
  {
    step: '01',
    title: 'Send an email from your registered address',
    detail: `Write to ${APP_INFO.contactEmail} from the same Google email address linked to your Ember Fall account (if possible) to help us verify ownership.`,
  },
  {
    step: '02',
    title: 'Use the standard subject line',
    detail: `Set the subject line to "${DELETION_EMAIL_SUBJECT}" so our support team routes your request directly to privacy processing.`,
  },
  {
    step: '03',
    title: 'Include identifying account details',
    detail: 'State your registered Google Sign-In email, app name ("Ember Fall - Earn Without Any Skill"), and region (India or International). Never include passwords or bank PINs.',
  },
  {
    step: '04',
    title: 'Verification & confirmation',
    detail: 'We acknowledge deletion requests within 7 calendar days and permanently delete eligible personal data within 30 calendar days after verifying your identity.',
  },
];

export function DeletionSection() {
  const [copied, setCopied] = useState(false);

  const mailtoUrl = `mailto:${APP_INFO.contactEmail}?subject=${encodeURIComponent(
    DELETION_EMAIL_SUBJECT
  )}&body=${encodeURIComponent(DELETION_EMAIL_BODY)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = APP_INFO.contactEmail;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section id="deletion" className="py-10 border-b border-stone-200">
      <p className="text-xs font-medium text-stone-500 mb-2">Section 10</p>
      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
        Account &amp; Data Deletion
      </h2>
      <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-7 max-w-[68ch]">
        In compliance with Google Play&rsquo;s User Data policy and global privacy laws, you may request permanent deletion of your Ember Fall account and associated personal data at any time without needing to reinstall the app.
      </p>

      <ol className="divide-y divide-stone-200 border-t border-b border-stone-200 mb-7">
        {STEPS.map((item) => (
          <li key={item.step} className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
            <span className="font-mono text-xs font-medium text-[#9A3412] tabular-nums shrink-0 w-10">
              {item.step}.
            </span>
            <div className="max-w-[64ch]">
              <h3 className="text-[15px] font-semibold text-stone-900 mb-1">
                {item.title}
              </h3>
              <p className="text-sm leading-[1.7] text-stone-600">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center gap-3 mb-7 no-print">
        <a
          href={mailtoUrl}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAFAF8] bg-[#9A3412] hover:bg-[#7C2D12] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          Open Deletion Request Email
        </a>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              Email Copied
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-stone-500 shrink-0" aria-hidden="true" />
              Copy {APP_INFO.contactEmail}
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm leading-[1.7] text-stone-600 bg-stone-100/70 border border-stone-200 rounded-lg p-5">
        <div>
          <h3 className="font-semibold text-stone-900 mb-1.5">Data Permanently Deleted</h3>
          <p>
            Your Firebase Authentication profile, Cloud Firestore account document, display name, email linkage, reward progress, pending coin balances, regional leaderboard entries, and any optionally submitted support screenshots.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-stone-900 mb-1.5">Limited Data Retained for Law</h3>
          <p>
            Completed payout transaction records, tax/remittance references, and minimal fraud-prevention logs may be retained only for the duration required by Indian and applicable financial, tax, or audit statutes, and are not used for any other purpose.
          </p>
        </div>
      </div>
    </section>
  );
}
