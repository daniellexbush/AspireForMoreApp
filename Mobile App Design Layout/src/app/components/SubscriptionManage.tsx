import { X, Check, Calendar, CreditCard, Crown } from 'lucide-react';
import { useState } from 'react';
import { TermsConditions } from './TermsConditions';

interface SubscriptionManageProps {
  currentPlan?: 'trial' | 'monthly' | 'annual' | null;
  expiryDate?: string;
  onClose: () => void;
}

export function SubscriptionManage({ currentPlan, expiryDate, onClose }: SubscriptionManageProps) {
  const [showTerms, setShowTerms] = useState(false);

  if (showTerms) {
    return <TermsConditions onBack={() => setShowTerms(false)} />;
  }
  const plans = [
    {
      id: 'trial',
      name: '7-Day Free Trial',
      price: 'FREE',
      period: 'for 7 days',
      trialInfo: 'No credit card required',
      features: [
        'Full access to community events',
        'Member-only content and resources',
        '10% discount at directory businesses',
        'Exclusive workshops and webinars',
        'Community networking opportunities',
        'Try before you commit'
      ],
      popular: false,
      isTrial: true
    },
    {
      id: 'monthly',
      name: 'Monthly Membership',
      price: '£15',
      period: 'per month',
      yearlyTotal: '£180/year',
      features: [
        'Access to all community events',
        'Member-only content and resources',
        '10% discount at directory businesses',
        'Exclusive workshops and webinars',
        'Community networking opportunities',
        'Member authentication code'
      ],
      popular: false
    },
    {
      id: 'annual',
      name: 'Annual Membership',
      price: '£144',
      period: 'per year',
      savings: 'Save £36 annually',
      features: [
        'All Monthly Membership benefits',
        '2 months free (£36 saving)',
        'Priority event booking',
        'Exclusive annual member gifts',
        'VIP community status',
        'Extended discount benefits'
      ],
      popular: true
    }
  ];

  const handleSelectPlan = (planId: string) => {
    // In production, this would redirect to payment processing
    console.log('Selected plan:', planId);
    alert(`Redirecting to payment for ${planId} plan...`);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Membership Plans</h2>
            <p className="text-sm text-gray-600 mt-1">Choose the plan that works best for you</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Current Subscription Status */}
        {currentPlan && expiryDate && (
          <div className={`mx-6 mt-6 rounded-xl p-6 text-white ${
            currentPlan === 'trial'
              ? 'bg-gradient-to-r from-blue-500 to-purple-500'
              : 'bg-gradient-to-r from-[#330E0B] to-[#5a1a14]'
          }`}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Crown className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">
                  {currentPlan === 'trial' ? 'Free Trial Active' : 'Active Membership'}
                </h3>
                <p className="text-sm opacity-90 mb-3">
                  {currentPlan === 'trial' ? (
                    <>You're currently on your <span className="font-semibold">7-Day Free Trial</span></>
                  ) : (
                    <>You're currently on the <span className="font-semibold capitalize">{currentPlan}</span> plan</>
                  )}
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{currentPlan === 'trial' ? 'Trial expires' : 'Renews on'} {expiryDate}</span>
                </div>
              </div>
            </div>
            {currentPlan === 'trial' && (
              <div className="mt-4 bg-white/10 rounded-lg p-3">
                <p className="text-xs opacity-90">
                  💡 Choose a plan before your trial ends to continue enjoying all member benefits
                </p>
              </div>
            )}
          </div>
        )}

        {/* Plans */}
        <div className="p-6">
          {!currentPlan && (
            <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl p-4">
              <h3 className="font-semibold text-blue-900 mb-2">✨ New to Aspire For More?</h3>
              <p className="text-sm text-blue-800">
                Start with our 7-day free trial to explore all member benefits with no commitment!
              </p>
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative border-2 rounded-2xl p-6 ${
                  plan.popular
                    ? 'border-[#330E0B] bg-[#faf7f7]'
                    : plan.isTrial
                    ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-purple-50'
                    : 'border-gray-200 bg-white'
                } ${currentPlan === 'trial' && plan.id !== 'trial' ? '' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#330E0B] text-white px-4 py-1 rounded-full text-xs font-semibold">
                      BEST VALUE
                    </span>
                  </div>
                )}
                {plan.isTrial && !currentPlan && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-1 rounded-full text-xs font-semibold">
                      START HERE
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className={`text-4xl font-bold ${plan.isTrial ? 'text-blue-600' : 'text-[#330E0B]'}`}>
                      {plan.price}
                    </span>
                    <span className="text-gray-600">{plan.period}</span>
                  </div>
                  {plan.trialInfo && (
                    <p className="text-sm text-blue-600 font-semibold">{plan.trialInfo}</p>
                  )}
                  {plan.savings && (
                    <p className="text-sm text-green-600 font-semibold">{plan.savings}</p>
                  )}
                  {plan.yearlyTotal && !plan.savings && (
                    <p className="text-sm text-gray-500">{plan.yearlyTotal}</p>
                  )}
                </div>

                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#330E0B] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  disabled={currentPlan === plan.id}
                  className={`w-full py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                    currentPlan === plan.id
                      ? 'bg-gray-300 text-gray-600'
                      : plan.isTrial
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
                      : plan.popular
                      ? 'bg-[#330E0B] text-white hover:bg-[#4a1410]'
                      : 'bg-white border-2 border-[#330E0B] text-[#330E0B] hover:bg-[#faf7f7]'
                  }`}
                >
                  {currentPlan === plan.id ? (
                    <>
                      <Check className="w-5 h-5" />
                      Current Plan
                    </>
                  ) : (
                    <>
                      {plan.isTrial ? <Check className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
                      {plan.isTrial ? 'Start Free Trial' : 'Select Plan'}
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <h4 className="font-semibold text-sm mb-2 text-blue-900">Member Benefits Include:</h4>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• Cancel anytime with no penalties</li>
              <li>• Access to exclusive events and workshops</li>
              <li>• Member-only discounts at partner businesses</li>
              <li>• Priority support from our community team</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
          <p className="text-xs text-gray-500 text-center">
            All memberships auto-renew. You can cancel anytime from your account settings.
            Questions? <button onClick={onClose} className="text-[#330E0B] hover:underline font-medium">Contact us</button>
          </p>
          <p className="text-xs text-gray-500 text-center mt-2">
            <button onClick={() => setShowTerms(true)} className="text-[#330E0B] hover:underline font-medium">
              Terms & Conditions
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
