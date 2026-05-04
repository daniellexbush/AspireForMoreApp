import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { TermsConditions } from './TermsConditions';

interface SignupTermsProps {
  onAccept: () => void;
  onDecline: () => void;
}

export function SignupTerms({ onAccept, onDecline }: SignupTermsProps) {
  const [agreed, setAgreed] = useState(false);
  const [showFullTerms, setShowFullTerms] = useState(false);
  const [showExpanded, setShowExpanded] = useState(false);

  if (showFullTerms) {
    return <TermsConditions onBack={() => setShowFullTerms(false)} />;
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4">
          <h2 className="text-2xl font-bold">Terms & Conditions</h2>
          <p className="text-sm text-gray-600 mt-1">Please review and accept to continue</p>
        </div>

        {/* Condensed Content */}
        <div className="px-6 py-5">
          <div className="bg-[#faf7f7] border-2 border-[#330E0B]/10 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-[#330E0B] mb-3">Summary of Key Terms</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#330E0B] mt-0.5 flex-shrink-0" />
                <p><span className="font-semibold">Eligibility:</span> You must be 18+ and provide accurate registration information</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#330E0B] mt-0.5 flex-shrink-0" />
                <p><span className="font-semibold">Membership Access:</span> Exclusive pricing, discounts, events, and community features</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#330E0B] mt-0.5 flex-shrink-0" />
                <p><span className="font-semibold">Confidentiality:</span> Members-only pricing and information must not be shared externally</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#330E0B] mt-0.5 flex-shrink-0" />
                <p><span className="font-semibold">No Data Misuse:</span> Member information may not be copied, scraped, or used for unauthorized purposes</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#330E0B] mt-0.5 flex-shrink-0" />
                <p><span className="font-semibold">Account Security:</span> You're responsible for maintaining login confidentiality and all account activity</p>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#330E0B] mt-0.5 flex-shrink-0" />
                <p><span className="font-semibold">Discount Codes:</span> Personal, non-transferable, and may not be shared on coupon sites or social media</p>
              </div>
            </div>
          </div>

          {/* Expandable Section */}
          <button
            onClick={() => setShowExpanded(!showExpanded)}
            className="w-full mb-4 flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="font-semibold text-sm">What happens if I breach these terms?</span>
            {showExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {showExpanded && (
            <div className="mb-4 p-4 bg-orange-50 border border-orange-100 rounded-lg">
              <p className="text-sm text-orange-900 leading-relaxed mb-2">
                We take the protection of our community and confidential information seriously. If you breach these terms, we may:
              </p>
              <ul className="text-sm text-orange-800 space-y-1 ml-4 list-disc">
                <li>Suspend or terminate your account access</li>
                <li>Revoke membership privileges and benefits</li>
                <li>Deactivate discount codes</li>
                <li>Cancel pending orders</li>
                <li>Pursue legal remedies where applicable</li>
              </ul>
            </div>
          )}

          {/* Important Notice */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-sm text-blue-900 mb-2">Important Notice</h4>
            <p className="text-xs text-blue-800 leading-relaxed">
              By accepting these terms, you acknowledge that members-only pricing, discount codes, and member information
              are confidential and proprietary. Unauthorized sharing or misuse may result in account termination and
              legal action. You also agree that you will not use automated tools to scrape data or contact members
              for unauthorized commercial purposes.
            </p>
          </div>

          {/* View Full Terms Link */}
          <div className="text-center mb-6">
            <button
              onClick={() => setShowFullTerms(true)}
              className="text-[#330E0B] font-semibold hover:underline text-sm"
            >
              Read Full Terms & Conditions
            </button>
          </div>

          {/* Agreement Checkbox */}
          <div className="border-t border-gray-200 pt-6 mb-6">
            <button
              onClick={() => setAgreed(!agreed)}
              className="flex items-start gap-3 w-full text-left group"
            >
              <div className={`w-6 h-6 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                agreed
                  ? 'bg-[#330E0B] border-[#330E0B]'
                  : 'border-gray-300 group-hover:border-[#330E0B]'
              }`}>
                {agreed && <Check className="w-4 h-4 text-white" />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  I have read and agree to the Terms & Conditions
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  I understand that I must keep members-only information confidential and will not share
                  pricing, codes, or member data externally.
                </p>
              </div>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={onAccept}
              disabled={!agreed}
              className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold hover:bg-[#4a1410] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Accept & Continue
            </button>
            <button
              onClick={onDecline}
              className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
            >
              Decline
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-4">
            By clicking "Accept & Continue", you acknowledge that you have read, understood, and agree to be
            bound by these Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
