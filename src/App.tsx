import { useEffect, useState } from 'react';
import { ExternalLink, Printer } from 'lucide-react';
import { DeletionSection } from './components/DeletionSection';
import { Header } from './components/Header';
import { PayoutSection } from './components/PayoutSection';
import { TableOfContents } from './components/TableOfContents';
import { APP_INFO, DATA_CATEGORIES, POLICY_SECTIONS } from './data/policyData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>(POLICY_SECTIONS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    document.title = `Privacy Policy — ${APP_INFO.appName}`;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setScrollProgress(progress);

      let current = POLICY_SECTIONS[0].id;
      for (const section of POLICY_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 140) {
            current = section.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAF8] text-stone-900">
      <Header scrollProgress={scrollProgress} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20">
        {/* Editorial Title Masthead */}
        <div className="pb-10 border-b border-stone-200">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-stone-500 mb-4">
            <span>Google Play Privacy Disclosure</span>
            <span aria-hidden="true">·</span>
            <span>Effective {APP_INFO.effectiveDate}</span>
            <span aria-hidden="true">·</span>
            <span>Version {APP_INFO.version}</span>
          </div>

          <h1 className="font-serif text-[clamp(2.1rem,4.4vw,3.4rem)] font-semibold tracking-tight leading-[1.12] text-stone-900 max-w-3xl mb-5">
            Privacy Policy for {APP_INFO.appName}
          </h1>

          <p className="text-base sm:text-[17px] leading-[1.65] text-stone-600 max-w-[68ch] mb-9">
            This Privacy Policy explains how personal, device, location, advertising, media, and payout information is collected, used, secured, and deleted when you use the Android application <strong className="font-semibold text-stone-900">{APP_INFO.appName}</strong>.
          </p>

          {/* Accession-style Application Identity Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-stone-200">
            <div className="py-4 sm:pr-6 border-b border-stone-200">
              <dt className="text-xs font-medium text-stone-500 mb-1">Application Name</dt>
              <dd className="text-sm font-semibold text-stone-900">{APP_INFO.appName}</dd>
            </div>
            <div className="py-4 sm:px-6 lg:border-l border-b border-stone-200">
              <dt className="text-xs font-medium text-stone-500 mb-1">Android Package Name</dt>
              <dd className="font-mono text-[13px] text-stone-900 break-all">
                {APP_INFO.packageName}
              </dd>
            </div>
            <div className="py-4 lg:pl-6 lg:border-l border-b border-stone-200">
              <dt className="text-xs font-medium text-stone-500 mb-1">Developer Contact Email</dt>
              <dd className="text-sm">
                <a
                  href={`mailto:${APP_INFO.contactEmail}`}
                  className="font-mono text-[13px] text-[#9A3412] hover:text-[#7C2D12] underline underline-offset-4 break-all"
                >
                  {APP_INFO.contactEmail}
                </a>
              </dd>
            </div>
            <div className="py-4 sm:pr-6 border-b sm:border-b-0 lg:border-b-0 border-stone-200">
              <dt className="text-xs font-medium text-stone-500 mb-1">Distribution Platform</dt>
              <dd className="text-sm text-stone-900">{APP_INFO.platform}</dd>
            </div>
            <div className="py-4 sm:px-6 lg:border-l border-b sm:border-b-0 border-stone-200">
              <dt className="text-xs font-medium text-stone-500 mb-1">Eligible Regions</dt>
              <dd className="text-sm text-stone-900">India &amp; International</dd>
            </div>
            <div className="py-4 lg:pl-6 lg:border-l border-stone-200">
              <dt className="text-xs font-medium text-stone-500 mb-1">AdMob Seller Verification</dt>
              <dd className="text-sm">
                <a
                  href={APP_INFO.appAdsPath}
                  className="inline-flex items-center gap-1.5 font-mono text-[13px] text-stone-900 hover:text-[#9A3412] underline underline-offset-4"
                >
                  {APP_INFO.appAdsPath}
                  <ExternalLink className="w-3 h-3 text-stone-400" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Asymmetric Reading Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-14">
          <TableOfContents activeSection={activeSection} />

          <article className="min-w-0">
            {/* Section 01 */}
            <section id="overview" className="pb-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 01</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                App Identity &amp; Scope
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch] first-letter:font-serif first-letter:text-[3.1rem] first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.88] first-letter:mt-1 first-letter:text-[#9A3412]">
                This Privacy Policy applies solely to the mobile application{' '}
                <strong className="font-semibold text-stone-900">{APP_INFO.appName}</strong>{' '}
                (Android package identifier{' '}
                <code className="font-mono text-[13px] bg-stone-100 px-1.5 py-0.5 rounded text-stone-900">
                  {APP_INFO.packageName}
                </code>
                ) and this official policy website served at <code className="font-mono text-[13px]">/</code> and{' '}
                <code className="font-mono text-[13px]">/privacy-policy</code>.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 max-w-[68ch]">
                By installing, accessing, or signing into the application, you acknowledge the data practices described in this document. We do not sell your personal information to data brokers. All third-party services integrated into the app are explicitly disclosed below along with their purpose and available user controls.
              </p>
            </section>

            {/* Section 02 */}
            <section id="data-collected" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 02</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Summary of Information We Collect
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-6 max-w-[68ch]">
                We follow data minimization principles: we request and process only the categories of data required to authenticate your account, serve ads, determine regional eligibility, prevent fraud, and fulfill rewards.
              </p>

              <div className="overflow-x-auto border border-stone-200 rounded-lg bg-white">
                <table className="w-full text-left border-collapse min-w-[560px]">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-50/80 text-xs font-semibold text-stone-600">
                      <th className="py-3 px-4 w-[22%]">Category</th>
                      <th className="py-3 px-4 w-[32%]">Data Elements</th>
                      <th className="py-3 px-4 w-[32%]">Primary Purpose</th>
                      <th className="py-3 px-4 w-[14%]">Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-sm leading-relaxed">
                    {DATA_CATEGORIES.map((row) => (
                      <tr key={row.category} className="align-top">
                        <td className="py-3.5 px-4 font-semibold text-stone-900">
                          {row.category}
                        </td>
                        <td className="py-3.5 px-4 text-stone-600">{row.examples}</td>
                        <td className="py-3.5 px-4 text-stone-600">{row.purpose}</td>
                        <td className="py-3.5 px-4 text-xs font-medium text-stone-700">
                          {row.required}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 03 */}
            <section id="authentication" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 03</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Authentication, Cloud Backend &amp; Fraud Prevention
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-5 max-w-[68ch]">
                Ember Fall relies on Google Firebase infrastructure to provide secure user sign-in, real-time account synchronization, and automated protection against unauthorized activity.
              </p>
              <dl className="space-y-4 text-[15px] leading-[1.7] max-w-[68ch]">
                <div>
                  <dt className="font-semibold text-stone-900">Google Sign-In via Firebase Authentication</dt>
                  <dd className="text-stone-600 mt-0.5">
                    When you sign in with Google, we receive your basic Google profile identifier, display name, email address, and profile avatar URL. We never receive or store your Google account password.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Cloud Firestore Database</dt>
                  <dd className="text-stone-600 mt-0.5">
                    Account state, reward points, streak history, referral records, leaderboard standings, and payout request statuses are stored in Google Cloud Firestore with strict access rules so users can access only their own account records.
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-900">Firebase App Check</dt>
                  <dd className="text-stone-600 mt-0.5">
                    To protect the app and legitimate users from bots, modified APKs, emulators, and fraudulent reward farming, Firebase App Check verifies that requests originate from an authentic installation of Ember Fall using device attestation signals (such as Google Play Integrity).
                  </dd>
                </div>
              </dl>
              <p className="text-sm text-stone-600 mt-5 max-w-[68ch]">
                Review how Google handles Firebase data at{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                >
                  policies.google.com/privacy
                </a>{' '}
                and{' '}
                <a
                  href="https://firebase.google.com/support/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                >
                  firebase.google.com/support/privacy
                </a>
                .
              </p>
            </section>

            {/* Section 04 */}
            <section id="advertising" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 04</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Advertising &amp; Advertising ID (AD_ID)
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                Ember Fall is supported by advertising served through <strong className="font-semibold text-stone-900">Google AdMob</strong>. AdMob helps fund the rewards distributed in the app and displays the following ad formats:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[15px] text-stone-700 list-disc pl-5 marker:text-stone-400 mb-5 max-w-[68ch]">
                <li>App Open Ads</li>
                <li>Anchored Adaptive Banner Ads</li>
                <li>Interstitial Ads</li>
                <li>Rewarded Video Ads</li>
                <li>Native Advanced Ads</li>
              </ul>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                Google AdMob uses the Android <strong className="font-semibold text-stone-900">Advertising ID (AD_ID)</strong>, IP-derived approximate location, app interaction events, and diagnostic performance data to deliver, frequency-cap, measure, and prevent invalid click activity on advertisements.
              </p>
              <p className="text-[15px] leading-[1.7] text-stone-600 mb-4 max-w-[68ch]">
                <strong className="font-semibold text-stone-900">Your Ad Choices:</strong> You can reset or delete your Advertising ID at any time on Android via <em>Settings &rarr; Google &rarr; Ads</em> (or <em>Settings &rarr; Privacy &rarr; Ads</em>, depending on your device manufacturer). Authorized advertising sellers for this app are publicly verified at{' '}
                <a
                  href={APP_INFO.appAdsPath}
                  className="font-mono text-[13px] text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                >
                  /app-ads.txt
                </a>
                .
              </p>
            </section>

            {/* Section 05 */}
            <section id="location" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 05</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Location Data (GPS)
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                When granted runtime permission, Ember Fall accesses approximate and/or precise device location (GPS) strictly for core functional purposes inside the app:
              </p>
              <ul className="space-y-2 text-[15px] leading-[1.7] text-stone-700 list-disc pl-5 marker:text-stone-400 mb-4 max-w-[68ch]">
                <li>Displaying your appropriate local currency and formatted reward values.</li>
                <li>Showing accurate regional leaderboards for your country or region.</li>
                <li>Determining payout eligibility and routing between <strong className="font-semibold text-stone-900">India</strong> and <strong className="font-semibold text-stone-900">International</strong> payout channels.</li>
              </ul>
              <p className="text-sm leading-[1.7] text-stone-600 max-w-[68ch]">
                We do not track your movement continuously in the background, and we do not build location-history profiles. You may revoke location permission at any time through your Android device settings, though certain region-locked features or payout eligibility checks may become unavailable.
              </p>
            </section>

            {/* Section 06 */}
            <section id="media" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 06</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Media &amp; Photos (Zero-Permission Android Photo Picker)
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                Ember Fall uses the system-provided, zero-permission <strong className="font-semibold text-stone-900">Android Photo Picker</strong> only when you voluntarily choose to attach an optional payment proof screenshot (for example, when verifying a support inquiry or payout status).
              </p>
              <p className="text-sm leading-[1.7] text-stone-600 max-w-[68ch]">
                The app does <strong className="font-semibold text-stone-900">not</strong> request broad gallery, photo library, or external storage permissions (such as <code className="font-mono text-[12px] bg-stone-100 px-1 py-0.5 rounded">READ_MEDIA_IMAGES</code> or <code className="font-mono text-[12px] bg-stone-100 px-1 py-0.5 rounded">READ_EXTERNAL_STORAGE</code>) and can access only the exact individual image you tap to select.
              </p>
            </section>

            {/* Section 07 */}
            <section id="affiliate" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 07</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Affiliate Shopping Links &amp; Disclosure
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                Ember Fall may display external affiliate shopping partner links or curated product recommendations. If you choose to tap an affiliate link and make a purchase on a partner website or app, Ember Fall may earn a small referral commission at no additional cost to you.
              </p>
              <p className="text-sm leading-[1.7] text-stone-600 max-w-[68ch]">
                External shopping partners operate independently and maintain their own terms and privacy policies. We encourage you to review the privacy policy of any external website you visit. Ember Fall does not receive your payment card numbers or full shopping order passwords from those merchants.
              </p>
            </section>

            {/* Section 08 - Payouts */}
            <PayoutSection />

            {/* Section 09 */}
            <section id="security" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 09</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Data Security &amp; Retention
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                All network communications between the Ember Fall app and our Firebase backend are encrypted in transit using industry-standard TLS / HTTPS protocols. Data at rest is stored on secure Google Firebase / Google Cloud infrastructure protected by role-based security rules and Firebase App Check enforcement.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                We retain your account and reward activity data for as long as your account remains active and necessary to provide the service. Following an account deletion request, personal profile data is permanently erased, except for completed payout, remittance, tax, and audit records that must be retained for the minimum period required under applicable Indian and international financial regulations.
              </p>
              <p className="text-sm leading-[1.7] text-stone-600 max-w-[68ch]">
                While we apply commercially reasonable technical and organizational safeguards, no internet transmission or electronic storage system is completely immune from risk. If you suspect unauthorized access to your account, contact us immediately at{' '}
                <a
                  href={`mailto:${APP_INFO.contactEmail}`}
                  className="font-mono text-[13px] text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                >
                  {APP_INFO.contactEmail}
                </a>
                .
              </p>
            </section>

            {/* Section 10 - Account Deletion */}
            <DeletionSection />

            {/* Section 11 */}
            <section id="children" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 11</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Children&rsquo;s Privacy
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-4 max-w-[68ch]">
                Ember Fall is <strong className="font-semibold text-stone-900">not directed to children under the age of 13</strong>, and we do not knowingly collect personal information from children under 13.
              </p>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 max-w-[68ch]">
                Real-value rewards and monetary payouts require you to be of eligible legal age (<strong className="font-semibold text-stone-900">18 years or older</strong>, or to have verifiable parental or legal guardian consent where permitted by local law). If you believe a child under 13 has submitted personal data through the app, please contact us at{' '}
                <a
                  href={`mailto:${APP_INFO.contactEmail}`}
                  className="font-mono text-[13px] text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                >
                  {APP_INFO.contactEmail}
                </a>{' '}
                and we will promptly investigate and delete the information.
              </p>
            </section>

            {/* Section 12 */}
            <section id="rights" className="py-10 border-b border-stone-200">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 12</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Your Privacy Rights (GDPR, CCPA/CPRA &amp; India DPDP Act)
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-5 max-w-[68ch]">
                Depending on where you live, you may hold statutory rights regarding your personal information under the European General Data Protection Regulation (GDPR / UK GDPR), the California Consumer Privacy Act as amended by the CPRA (CCPA/CPRA), and India&rsquo;s Digital Personal Data Protection Act, 2023 (DPDP Act).
              </p>
              <dl className="divide-y divide-stone-200 border-t border-b border-stone-200 text-sm leading-[1.7] max-w-[68ch]">
                <div className="py-3.5">
                  <dt className="font-semibold text-stone-900">Right to Access &amp; Know</dt>
                  <dd className="text-stone-600 mt-0.5">
                    Request confirmation of whether we process your personal data and obtain a copy of the data we hold about you.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-stone-900">Right to Correction</dt>
                  <dd className="text-stone-600 mt-0.5">
                    Request correction or updating of inaccurate or incomplete personal or payout information.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-stone-900">Right to Erasure / Deletion</dt>
                  <dd className="text-stone-600 mt-0.5">
                    Request permanent deletion of your account and personal data, subject to legal and financial audit retention exceptions.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-stone-900">Right to Withdraw Consent &amp; Opt Out</dt>
                  <dd className="text-stone-600 mt-0.5">
                    Revoke Android runtime permissions (such as location) or reset/opt out of personalized ads via your device&rsquo;s Advertising ID settings. We do not sell personal information.
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="font-semibold text-stone-900">Right to Grievance Redressal &amp; Non-Discrimination</dt>
                  <dd className="text-stone-600 mt-0.5">
                    We will not discriminate against you for exercising your privacy rights. Submit any privacy or grievance request to{' '}
                    <a
                      href={`mailto:${APP_INFO.contactEmail}`}
                      className="font-mono text-[12.5px] text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12]"
                    >
                      {APP_INFO.contactEmail}
                    </a>
                    .
                  </dd>
                </div>
              </dl>
            </section>

            {/* Section 13 */}
            <section id="changes" className="pt-10">
              <p className="text-xs font-medium text-stone-500 mb-2">Section 13</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight mb-4">
                Changes to This Policy &amp; Developer Contact
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-stone-700 mb-5 max-w-[68ch]">
                We may update this Privacy Policy periodically to reflect changes in app features, payout workflows, integrated SDKs, or applicable legal requirements. Whenever we make updates, we will revise the &ldquo;Last Updated&rdquo; date displayed at the top of this page. Continued use of the app after updates take effect indicates your acknowledgment of the revised policy.
              </p>

              <div className="border border-stone-200 rounded-lg bg-white p-6 max-w-[68ch]">
                <h3 className="font-serif text-lg font-semibold text-stone-900 mb-3">
                  Developer Contact Information
                </h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-stone-500 sm:w-44 shrink-0">App Name</dt>
                    <dd className="font-medium text-stone-900">{APP_INFO.appName}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-stone-500 sm:w-44 shrink-0">Package Name</dt>
                    <dd className="font-mono text-[13px] text-stone-900 break-all">
                      {APP_INFO.packageName}
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-stone-500 sm:w-44 shrink-0">Privacy &amp; Support Email</dt>
                    <dd>
                      <a
                        href={`mailto:${APP_INFO.contactEmail}`}
                        className="font-mono text-[13px] text-[#9A3412] underline underline-offset-4 hover:text-[#7C2D12] break-all"
                      >
                        {APP_INFO.contactEmail}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-stone-500 sm:w-44 shrink-0">Ad Verification File</dt>
                    <dd>
                      <a
                        href={APP_INFO.appAdsPath}
                        className="font-mono text-[13px] text-stone-800 underline underline-offset-4 hover:text-[#9A3412]"
                      >
                        {APP_INFO.appAdsPath}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-stone-500 sm:w-44 shrink-0">Last Updated</dt>
                    <dd className="text-stone-700">{APP_INFO.lastUpdated}</dd>
                  </div>
                </dl>
              </div>
            </section>
          </article>
        </div>
      </main>

      <footer className="border-t border-stone-200 bg-white/80 no-print">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            <p className="font-medium text-stone-800">{APP_INFO.appName}</p>
            <p className="font-mono mt-0.5">{APP_INFO.packageName}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/privacy-policy"
              className="hover:text-stone-900 transition-colors duration-150"
            >
              Privacy Policy
            </a>
            <a
              href={APP_INFO.appAdsPath}
              className="font-mono hover:text-stone-900 transition-colors duration-150"
            >
              app-ads.txt
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 hover:text-stone-900 transition-colors duration-150 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print
            </button>
            <a
              href={`mailto:${APP_INFO.contactEmail}`}
              className="hover:text-[#9A3412] transition-colors duration-150"
            >
              {APP_INFO.contactEmail}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
