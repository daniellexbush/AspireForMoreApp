import { X, TrendingUp, Check, CreditCard, AlertCircle, Lock } from 'lucide-react';
import { useState } from 'react';
import { TermsConditions } from './TermsConditions';

interface BoostBusinessProps {
  businessName: string;
  onClose: () => void;
}

export function BoostBusiness({ businessName, onClose }: BoostBusinessProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Mock data - in production this would come from backend
  const availableSlots = 7; // out of 10
  const boostedBusinessesCount = 10 - availableSlots;

  const boostPlans = [
    {
      id: '3-days',
      duration: '3 Days',
      price: '£4.50',
      benefits: [
        'Featured in top 10 listings',
        'Priority placement in search',
        '3x more visibility',
        'Highlighted with boost badge'
      ],
      popular: false
    },
    {
      id: '7-days',
      duration: '7 Days',
      price: '£15.00',
      savings: 'Save £16.50',
      benefits: [
        'All 3-day benefits',
        'Featured for a full week',
        '5x more visibility',
        'Social media feature opportunity'
      ],
      popular: true
    },
    {
      id: '30-days',
      duration: '30 Days',
      price: '£30.00',
      savings: 'Save £75',
      benefits: [
        'All 7-day benefits',
        'Maximum exposure for a month',
        '10x more visibility',
        'Priority customer support',
        'Monthly analytics report'
      ],
      popular: false
    }
  ];

  const handleConfirmBoost = () => {
    if (!selectedPlan) return;
    setShowPayment(true);
  };

  const handlePayment = () => {
    // In production, this would process payment
    console.log('Processing payment for:', businessName, 'Plan:', selectedPlan);
    setShowPayment(false);
    setConfirmed(true);

    // Close after showing confirmation
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  const handleApplePay = () => {
    // In production, this would trigger Apple Pay
    console.log('Processing Apple Pay for:', businessName, 'Plan:', selectedPlan);
    setShowPayment(false);
    setConfirmed(true);

    // Close after showing confirmation
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (showTerms) {
    return <TermsConditions onBack={() => setShowTerms(false)} />;
  }

  if (confirmed) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Boost Activated!</h2>
          <p className="text-gray-600">
            {businessName} is now being boosted. You'll see increased visibility starting immediately.
          </p>
        </div>
      </div>
    );
  }

  if (showPayment && selectedPlan) {
    const selectedPlanDetails = boostPlans.find(p => p.id === selectedPlan);
    const basePrice = parseFloat(selectedPlanDetails?.price.replace('£', '') || '0');
    const cardFee = basePrice * 0.025;
    const totalWithFee = basePrice + cardFee;

    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Payment</h2>
              <p className="text-sm text-gray-600 mt-1">Complete your boost purchase</p>
            </div>
            <button
              onClick={() => setShowPayment(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            {/* Order Summary */}
            <div className="bg-[#faf7f7] rounded-xl p-4 mb-6">
              <h3 className="font-semibold mb-2">Order Summary</h3>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-600">{selectedPlanDetails?.duration} Boost</span>
                <span className="font-semibold">{selectedPlanDetails?.price}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200 mt-2">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-bold text-[#330E0B]">{selectedPlanDetails?.price}</span>
              </div>
            </div>

            {/* Apple Pay Option */}
            <div className="mb-4">
              <div className="bg-green-50 border border-green-100 rounded-lg p-2 mb-2">
                <p className="text-xs text-green-800 text-center font-semibold">
                  💚 No fees with Apple Pay - Pay only {selectedPlanDetails?.price}
                </p>
              </div>
              <button
                onClick={handleApplePay}
                className="w-full bg-black text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
              >
                <svg className="w-12 h-5" viewBox="0 0 48 20" fill="white">
                  <path d="M9.8 2.5c.6 0 1.4.4 1.9 1 .4.5.8 1.3.8 2.1 0 .1 0 .2-.1.2-.1 0-.3 0-.4-.1-.4-.3-.9-.5-1.4-.5-.7 0-1.4.5-1.8 1.2-.3.5-.5 1.2-.5 1.8 0 1.3.7 2.4 1.9 2.9.3.1.5.2.5.4 0 .1 0 .2-.1.3l-.5.5c-.3.3-.7.4-1.1.4-1.2 0-2.3-1-2.3-2.7 0-1.5.9-2.9 2.1-3.7.4-.3.9-.5 1.4-.6.2-.1.4-.1.6-.2zm2.4 4.8c0-1.2.5-2.3 1.4-3.1.9-.8 2.1-1.2 3.3-1.2.3 0 .5 0 .8.1v6.8h-1.5V6.2c-.2 0-.4-.1-.6-.1-1.8 0-3.3 1.5-3.3 3.4 0 1.8 1.5 3.3 3.3 3.3.5 0 .9-.1 1.3-.3l.5 1.3c-.6.3-1.2.4-1.9.4-2.5 0-4.4-1.9-4.4-4.4zm9.1 0c0-1.2.5-2.3 1.4-3.1.9-.8 2.1-1.2 3.3-1.2.3 0 .5 0 .8.1v6.8h-1.5V6.2c-.2 0-.4-.1-.6-.1-1.8 0-3.3 1.5-3.3 3.4 0 1.8 1.5 3.3 3.3 3.3.5 0 .9-.1 1.3-.3l.5 1.3c-.6.3-1.2.4-1.9.4-2.5 0-4.4-1.9-4.4-4.4zm9.2-4.2h1.6v7h3.4v1.4h-5V3.1zm8.5 0h5.2v1.4h-3.6v2h3.4v1.4h-3.4v2.2h3.7v1.4h-5.3V3.1z"/>
                </svg>
                Pay
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 border-t border-gray-200"></div>
              <span className="text-xs text-gray-500">OR</span>
              <div className="flex-1 border-t border-gray-200"></div>
            </div>

            {/* Card Payment Fee Notice */}
            <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 mb-4">
              <p className="text-xs text-orange-800">
                <span className="font-semibold">Card payments:</span> A 2.5% processing fee (£{cardFee.toFixed(2)}) applies to card payments. Total: £{totalWithFee.toFixed(2)}
              </p>
            </div>

            {/* Updated Order Summary for Card Payment */}
            <div className="bg-white border border-gray-200 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="text-gray-600">{selectedPlanDetails?.duration} Boost</span>
                <span>£{basePrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="text-gray-600">Card Processing Fee (2.5%)</span>
                <span>£{cardFee.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="font-semibold">Total to Pay</span>
                <span className="text-lg font-bold text-[#330E0B]">£{totalWithFee.toFixed(2)}</span>
              </div>
            </div>

            {/* Card Details Form */}
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={(e) => {
                      let value = e.target.value.replace(/\D/g, '');
                      if (value.length >= 2) {
                        value = value.slice(0, 2) + '/' + value.slice(2, 4);
                      }
                      setExpiryDate(value);
                    }}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                    placeholder="123"
                    maxLength={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cardholder Name
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="John Smith"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#330E0B]"
                />
              </div>
            </div>

            {/* Security Badge */}
            <div className="bg-green-50 border border-green-100 rounded-lg p-3 mb-6 flex items-start gap-2">
              <Lock className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-green-800">
                Your payment information is encrypted and secure. We never store your card details.
              </p>
            </div>

            {/* Pay Button */}
            <button
              onClick={handlePayment}
              disabled={!cardNumber || !expiryDate || !cvv || !cardName}
              className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold hover:bg-[#4a1410] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <CreditCard className="w-5 h-5" />
              Pay £{totalWithFee.toFixed(2)}
            </button>

            <p className="text-xs text-gray-500 text-center mt-4">
              By completing this purchase, you agree to our{' '}
              <button
                onClick={() => setShowTerms(true)}
                className="text-[#330E0B] font-semibold hover:underline"
              >
                Terms & Conditions
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Boost Your Business</h2>
            <p className="text-sm text-gray-600 mt-1">Increase visibility and reach more customers</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Availability Alert */}
        {availableSlots <= 3 && (
          <div className="mx-6 mt-6 bg-orange-50 border-2 border-orange-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-orange-900 text-sm mb-1">Limited Spots Available!</h3>
              <p className="text-sm text-orange-800">
                Only <span className="font-bold">{availableSlots} out of 10</span> boost slots remaining.
                Reserve your spot now to maximize visibility!
              </p>
            </div>
          </div>
        )}

        {/* Current Status */}
        <div className="mx-6 mt-6 bg-gradient-to-r from-[#330E0B] to-[#5a1a14] rounded-xl p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2">Why Boost?</h3>
              <p className="text-sm opacity-90 mb-3">
                Stand out from the competition and appear at the top of search results.
                Boosted businesses get up to 10x more profile views and enquiries.
              </p>
              <div className="bg-white/10 rounded-lg p-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Available Boost Slots:</span>
                  <span className="font-bold">{availableSlots} / 10</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Boost Plans */}
        <div className="p-6">
          <h3 className="font-semibold text-lg mb-4">Choose Your Boost Duration</h3>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {boostPlans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative border-2 rounded-2xl p-5 text-left transition-all ${
                  selectedPlan === plan.id
                    ? 'border-[#330E0B] bg-[#faf7f7] shadow-lg'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#330E0B] text-white px-3 py-1 rounded-full text-xs font-semibold">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-4">
                  <h4 className="font-bold text-lg mb-1">{plan.duration}</h4>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-3xl font-bold text-[#330E0B]">{plan.price}</span>
                  </div>
                  {plan.savings && (
                    <p className="text-xs text-green-600 font-semibold">{plan.savings}</p>
                  )}
                </div>

                <ul className="space-y-2 mb-4">
                  {plan.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs">
                      <Check className="w-4 h-4 text-[#330E0B] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {selectedPlan === plan.id && (
                  <div className="flex items-center gap-2 text-[#330E0B] text-sm font-semibold">
                    <Check className="w-4 h-4" />
                    Selected
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* What You Get */}
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
            <h4 className="font-semibold text-sm text-blue-900 mb-3">
              ✨ What Boosting Includes:
            </h4>
            <div className="grid sm:grid-cols-2 gap-2 text-xs text-blue-800">
              <div className="flex items-center gap-2">
                <Check className="w-3 h-3 text-blue-600" />
                <span>Featured badge on your listing</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3 h-3 text-blue-600" />
                <span>Top 10 placement guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3 h-3 text-blue-600" />
                <span>Priority in search results</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3 h-3 text-blue-600" />
                <span>Highlighted in member emails</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3 h-3 text-blue-600" />
                <span>Performance analytics</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3 h-3 text-blue-600" />
                <span>Member discount visibility</span>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleConfirmBoost}
              disabled={!selectedPlan || availableSlots === 0}
              className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-[#4a1410] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CreditCard className="w-5 h-5" />
              {availableSlots === 0 ? 'All Slots Full' : selectedPlan ? 'Confirm & Pay' : 'Select a Plan'}
            </button>
            <button
              onClick={onClose}
              className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-full font-semibold hover:bg-gray-50 transition-colors"
            >
              Maybe Later
            </button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-4">
            Boost slots are limited to 10 businesses at a time. Secure payment processing.
            Cancel anytime before renewal.
          </p>
        </div>
      </div>
    </div>
  );
}
