import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';

interface TermsConditionsProps {
  onBack: () => void;
}

export function TermsConditions({ onBack }: TermsConditionsProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pb-20 bg-gray-50 relative min-h-screen">
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 border-b border-gray-100">
        <div className="px-4 py-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
        <div className="px-4 pb-4">
          <h1 className="text-2xl font-bold">Members-Only Terms & Conditions</h1>
          <p className="text-sm text-gray-600 mt-1">Effective Date: April 22, 2026</p>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white px-4 py-5 relative z-10">
        <div className="space-y-6 text-sm text-gray-700">
          <p className="leading-relaxed">
            These Members-Only Terms & Conditions ("Terms") govern access to and use of the members-only areas, benefits, content, pricing, and services made available by Aspire For More ("Brand," "we," "us," or "our") through our app, website, and related services (collectively, the "Platform").
          </p>
          <p className="leading-relaxed font-semibold">
            By creating an account, joining our members-only community, accessing members-only pricing, or using any restricted part of the Platform, you agree to these Terms.
          </p>

          {/* 1. Eligibility and Acceptance */}
          <section>
            <h2 className="font-semibold text-lg mb-3">1. Eligibility and Acceptance</h2>
            <p className="leading-relaxed mb-2">To access members-only features, you must:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>be at least 18 years old, or the age of legal majority in your jurisdiction;</li>
              <li>provide accurate, complete, and current registration information;</li>
              <li>maintain the confidentiality of your login credentials; and</li>
              <li>use the Platform only in compliance with these Terms and applicable law.</li>
            </ul>
            <p className="leading-relaxed mt-2">You are responsible for all activity occurring under your account.</p>
          </section>

          {/* 2. Members-Only Access */}
          <section>
            <h2 className="font-semibold text-lg mb-3">2. Members-Only Access</h2>
            <p className="leading-relaxed mb-2">Membership or approved account access may include, where offered:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>access to exclusive product drops;</li>
              <li>access to members-only pricing, promotions, discounts, or offers;</li>
              <li>access to community features, editorial content, or brand updates; and</li>
              <li>access to limited-release or early-access purchasing opportunities.</li>
            </ul>
            <p className="leading-relaxed mt-2">All members-only benefits are provided at our discretion and may be changed, suspended, limited, or withdrawn at any time, with or without notice, to the extent permitted by law.</p>
          </section>

          {/* 3. Confidential Nature */}
          <section>
            <h2 className="font-semibold text-lg mb-3">3. Confidential Nature of Members-Only Information</h2>
            <p className="leading-relaxed mb-2">The members-only area of the Platform contains confidential and proprietary information belonging to the Brand. This may include:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>members-only pricing;</li>
              <li>discount codes;</li>
              <li>promotional structures;</li>
              <li>product availability information;</li>
              <li>launch calendars;</li>
              <li>community/member lists;</li>
              <li>member profiles or personal data;</li>
              <li>editorial, campaign, or commercial strategy; and</li>
              <li>any other information designated as private, restricted, or members-only.</li>
            </ul>
            <p className="leading-relaxed mt-2">By accessing the members-only area, you agree that such information is confidential and may only be used for your personal, non-commercial use in connection with your membership and purchases from the Brand.</p>
          </section>

          {/* 4. Prohibited Conduct */}
          <section>
            <h2 className="font-semibold text-lg mb-3">4. Prohibited Conduct</h2>
            <p className="leading-relaxed mb-2">You agree that you will not, and will not assist, encourage, or enable others to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2 text-xs">
              <li>share, publish, copy, screenshot, record, transmit, or distribute members-only pricing, discounts, codes, offers, product access information, or other confidential content outside the community;</li>
              <li>disclose members-only prices or commercial terms to non-members, competitors, resellers, marketplaces, or third parties;</li>
              <li>collect, harvest, scrape, download, export, copy, or otherwise extract member data, account information, profile information, or any Platform content in bulk or by automated means;</li>
              <li>use any member information for solicitation, marketing, poaching, recruitment, resale, lead generation, or any unauthorized commercial purpose;</li>
              <li>contact, solicit, or attempt to build an external customer list from members, influencers, customers, ambassadors, or community participants you encounter through the Platform;</li>
              <li>use bots, crawlers, scripts, data-mining tools, browser extensions, or similar technologies to monitor, copy, or obtain data from the Platform;</li>
              <li>share login credentials or allow another person to access your account;</li>
              <li>reproduce or circulate discount codes or members-only offers on coupon sites, social media, forums, messaging groups, or other public or private channels not approved by the Brand;</li>
              <li>purchase products for unauthorized resale, redistribution, or commercial exploitation;</li>
              <li>interfere with the security, integrity, or proper operation of the Platform; or</li>
              <li>use the Platform in any way that infringes our rights or the rights of any member or third party.</li>
            </ul>
          </section>

          {/* 5. No Data Poaching */}
          <section>
            <h2 className="font-semibold text-lg mb-3">5. No Data Poaching / No Misuse of Member Information</h2>
            <p className="leading-relaxed mb-2">Any access to member identities, profile information, purchasing behavior, preferences, engagement history, or related community data is strictly limited to the intended functionality of the Platform.</p>
            <p className="leading-relaxed mb-2">You may not:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>copy or compile member information into separate databases, spreadsheets, mailing lists, CRM systems, or contact lists;</li>
              <li>use member information to market your own products or services;</li>
              <li>recruit members for another brand, business, platform, or community;</li>
              <li>sell, license, trade, or disclose member data to any third party; or</li>
              <li>use information learned through the Platform to compete with, undermine, or commercially exploit the Brand or its community.</li>
            </ul>
            <p className="leading-relaxed mt-2">Any unauthorized attempt to obtain, use, or share member data will be treated as a material breach of these Terms.</p>
          </section>

          {/* 6. Discount Codes */}
          <section>
            <h2 className="font-semibold text-lg mb-3">6. Discount Codes and Members-Only Pricing</h2>
            <p className="leading-relaxed mb-2">Members-only discounts, prices, and promotional offers are:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>personal to the approved member account unless expressly stated otherwise;</li>
              <li>non-transferable;</li>
              <li>non-resalable;</li>
              <li>revocable at any time;</li>
              <li>subject to product availability; and</li>
              <li>void where prohibited.</li>
            </ul>
            <p className="leading-relaxed mt-2">We reserve the right to cancel or refuse any order, deactivate any discount, or limit access to any offer where we believe there has been misuse, fraud, or breach of these Terms.</p>
          </section>

          {/* 7. Monitoring */}
          <section>
            <h2 className="font-semibold text-lg mb-3">7. Monitoring and Enforcement</h2>
            <p className="leading-relaxed mb-2">To protect our Brand, members, and community, we reserve the right to monitor use of the Platform and investigate suspected misuse. If we determine a breach of these Terms, we may:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>suspend or terminate account access;</li>
              <li>revoke membership privileges;</li>
              <li>deactivate discounts or benefits;</li>
              <li>cancel pending orders;</li>
              <li>refuse future access to members-only areas; and</li>
              <li>pursue legal remedies where available under applicable law.</li>
            </ul>
          </section>

          {/* 8. Intellectual Property */}
          <section>
            <h2 className="font-semibold text-lg mb-3">8. Intellectual Property and Platform Rights</h2>
            <p className="leading-relaxed">
              All content, materials, branding, designs, text, graphics, photos, videos, product information, pricing structures, offers, app features, and members-only content made available through the Platform are owned by or licensed to Aspire For More and are protected by intellectual property, confidentiality, and other applicable laws.
            </p>
            <p className="leading-relaxed mt-2">
              Except for the limited right to access the Platform for personal use in accordance with these Terms, no rights are granted to you.
            </p>
          </section>

          {/* 9. Privacy */}
          <section>
            <h2 className="font-semibold text-lg mb-3">9. Privacy and Use of Personal Data</h2>
            <p className="leading-relaxed">
              Your use of the Platform may involve the collection and processing of personal data. Our handling of personal data is described in our Privacy Policy, which is incorporated into these Terms by reference.
            </p>
            <p className="leading-relaxed mt-2">
              Where you gain access to any information relating to other members, you agree to treat that information as private and to use it only as necessary for the normal use of the Platform features made available to you.
            </p>
          </section>

          {/* 10. User Content */}
          <section>
            <h2 className="font-semibold text-lg mb-3">10. User Content and Community Features</h2>
            <p className="leading-relaxed mb-2">If the Platform allows reviews, comments, posts, messages, or other community submissions, you remain responsible for the content you submit. You agree not to post or transmit content that:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>violates confidentiality obligations;</li>
              <li>shares members-only pricing or discounts externally or improperly;</li>
              <li>contains personal data of others without authorization;</li>
              <li>promotes competing businesses or unauthorized resellers;</li>
              <li>is misleading, fraudulent, harassing, defamatory, obscene, or unlawful; or</li>
              <li>infringes any intellectual property or privacy rights.</li>
            </ul>
            <p className="leading-relaxed mt-2">We may remove any content or restrict any account at our discretion if we believe it violates these Terms or harms the Brand or community.</p>
          </section>

          {/* 11. Termination */}
          <section>
            <h2 className="font-semibold text-lg mb-3">11. Termination</h2>
            <p className="leading-relaxed mb-2">We may suspend, restrict, or terminate your account or access to any part of the Platform at any time if:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>you breach these Terms;</li>
              <li>we suspect unauthorized sharing of pricing, codes, or member data;</li>
              <li>we believe your activity presents legal, reputational, commercial, or security risk; or</li>
              <li>we discontinue the relevant program, app feature, or members-only offering.</li>
            </ul>
            <p className="leading-relaxed mt-2">Termination does not limit any rights or remedies available to us under law or equity.</p>
          </section>

          {/* 12. Disclaimers */}
          <section>
            <h2 className="font-semibold text-lg mb-3">12. Disclaimers</h2>
            <p className="leading-relaxed mb-2">To the maximum extent permitted by law:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>members-only access, discounts, and community features are provided on an "as is" and "as available" basis;</li>
              <li>we do not guarantee uninterrupted or error-free access to the Platform;</li>
              <li>we do not guarantee the continued availability of any specific product, discount, offer, or benefit; and</li>
              <li>we are not responsible for losses resulting from unauthorized access caused by your failure to keep your credentials secure.</li>
            </ul>
            <p className="leading-relaxed mt-2">Nothing in these Terms excludes rights that cannot be excluded under applicable consumer law.</p>
          </section>

          {/* 13. Limitation of Liability */}
          <section>
            <h2 className="font-semibold text-lg mb-3">13. Limitation of Liability</h2>
            <p className="leading-relaxed">
              To the fullest extent permitted by law, Aspire For More shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, revenue, goodwill, data, or business opportunities arising out of or related to your access to or use of the Platform.
            </p>
            <p className="leading-relaxed mt-2">
              Our total liability for any claim arising out of or relating to these Terms or the Platform shall not exceed the amount you paid to us in the 12 months preceding the claim.
            </p>
          </section>

          {/* 14. Indemnity */}
          <section>
            <h2 className="font-semibold text-lg mb-3">14. Indemnity</h2>
            <p className="leading-relaxed mb-2">To the extent permitted by law, you agree to defend, indemnify, and hold harmless Aspire For More, its affiliates, officers, employees, contractors, and agents from and against claims, liabilities, damages, losses, and expenses, including reasonable legal fees, arising out of or related to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>your breach of these Terms;</li>
              <li>your misuse of members-only information, discounts, or member data;</li>
              <li>your violation of any law or third-party right; or</li>
              <li>your unauthorized resale, disclosure, scraping, or solicitation activities.</li>
            </ul>
          </section>

          {/* 15. Injunctive Relief */}
          <section>
            <h2 className="font-semibold text-lg mb-3">15. Injunctive Relief</h2>
            <p className="leading-relaxed">
              You acknowledge that unauthorized disclosure of members-only pricing, discounts, member data, or other confidential information may cause irreparable harm to the Brand for which monetary damages alone may be insufficient.
            </p>
            <p className="leading-relaxed mt-2">
              Accordingly, we may seek immediate injunctive or equitable relief, in addition to any other rights or remedies available, to prevent or stop any actual or threatened breach of these Terms, subject to applicable law.
            </p>
          </section>

          {/* 16. Governing Law */}
          <section>
            <h2 className="font-semibold text-lg mb-3">16. Governing Law and Disputes</h2>
            <p className="leading-relaxed">
              These Terms are governed by the laws of England and Wales, without regard to conflict of law principles. Any dispute arising out of or relating to these Terms or the Platform shall be resolved exclusively in the courts located in London, United Kingdom, unless applicable law requires otherwise.
            </p>
          </section>

          {/* 17. Changes to Terms */}
          <section>
            <h2 className="font-semibold text-lg mb-3">17. Changes to These Terms</h2>
            <p className="leading-relaxed">
              We may update these Terms from time to time. When we do, we will post the revised version and update the effective date. Your continued use of the Platform after updated Terms become effective constitutes acceptance of the revised Terms, to the extent permitted by law.
            </p>
          </section>

          {/* 18. General Terms */}
          <section>
            <h2 className="font-semibold text-lg mb-3">18. General Terms</h2>
            <p className="leading-relaxed">
              These Terms constitute the entire agreement between you and Aspire For More regarding the members-only aspects of the Platform. If any provision is found unenforceable, the remaining provisions will remain in full force and effect. Our failure to enforce any provision is not a waiver of our rights. You may not assign or transfer your rights under these Terms without our prior written consent.
            </p>
          </section>

          {/* 19. Contact */}
          <section>
            <h2 className="font-semibold text-lg mb-3">19. Contact</h2>
            <p className="leading-relaxed">
              For questions regarding these Terms, contact us at{' '}
              <a href="mailto:hello@aspire-for-more.com" className="text-[#330E0B] font-semibold hover:underline">
                hello@aspire-for-more.com
              </a>
            </p>
          </section>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-white px-4 py-5 mt-2 relative z-10 border-t border-gray-100">
        <p className="text-xs text-gray-500 text-center">
          © 2026 Aspire For More. All rights reserved.
        </p>
      </div>
    </div>
  );
}
