import { useState } from 'react';
import { X, MapPin, Phone, Mail, Globe, Star, Clock, Key, CheckCircle, TrendingUp } from 'lucide-react';
import { BoostBusiness } from './BoostBusiness';

interface BusinessDetailProps {
  business: {
    name: string;
    category: string;
    location: string;
    fullAddress: string;
    rating: number;
    reviews: number;
    image: string;
    description: string;
    phone: string;
    email: string;
    website: string;
    hours: string;
    services: Array<{
      name: string;
      description: string;
      price: string;
    }>;
  };
  onClose: () => void;
}

export function BusinessDetail({ business, onClose }: BusinessDetailProps) {
  const [memberCode, setMemberCode] = useState('');
  const [codeApplied, setCodeApplied] = useState(false);
  const [showBoost, setShowBoost] = useState(false);

  const handleApplyCode = () => {
    if (memberCode.trim()) {
      setCodeApplied(true);
    }
  };
  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
        <div className="bg-white w-full max-w-2xl rounded-t-3xl max-h-[90vh] overflow-y-auto">
        {/* Header Image */}
        <div className="relative h-48">
          <img src={business.image} alt={business.name} className="w-full h-full object-cover" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Business Info */}
        <div className="p-6">
          <div className="mb-4">
            <span className="text-xs text-[#330E0B] font-medium bg-[#faf7f7] px-3 py-1 rounded-full">
              {business.category}
            </span>
          </div>

          <h2 className="text-2xl font-bold mb-2">{business.name}</h2>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{business.rating}</span>
              <span className="text-sm text-gray-500">({business.reviews} reviews)</span>
            </div>
          </div>

          <p className="text-gray-700 mb-6">{business.description}</p>

          {/* Contact Information */}
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-100">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#330E0B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Address</p>
                <p className="text-sm text-gray-600">{business.fullAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#330E0B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Phone</p>
                <a href={`tel:${business.phone}`} className="text-sm text-[#330E0B] hover:underline">
                  {business.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#330E0B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Email</p>
                <a href={`mailto:${business.email}`} className="text-sm text-[#330E0B] hover:underline">
                  {business.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-[#330E0B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Website</p>
                <a href={business.website} target="_blank" rel="noopener noreferrer" className="text-sm text-[#330E0B] hover:underline">
                  Visit Website
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#330E0B] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm">Hours</p>
                <p className="text-sm text-gray-600">{business.hours}</p>
              </div>
            </div>
          </div>

          {/* Services & Pricing */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-4">Services & Pricing</h3>
            <div className="space-y-4">
              {business.services.map((service, idx) => (
                <div key={idx} className="border border-gray-100 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold">{service.name}</h4>
                    <span className="text-[#330E0B] font-semibold whitespace-nowrap ml-4">{service.price}</span>
                  </div>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Member Discount Section */}
          <div className="mb-6 bg-gradient-to-r from-[#faf7f7] to-[#f5e6e5] rounded-xl p-4 border-2 border-[#330E0B]/10">
            <div className="flex items-center gap-2 mb-3">
              <Key className="w-5 h-5 text-[#330E0B]" />
              <h3 className="font-semibold text-[#330E0B]">Exclusive Member Benefit</h3>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              As a community member, enjoy <span className="font-bold text-[#330E0B]">10% off</span> all services!
              Enter your authentication code below to unlock your discount when booking.
            </p>

            {!codeApplied ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={memberCode}
                  onChange={(e) => setMemberCode(e.target.value)}
                  placeholder="Enter your member code"
                  className="w-full px-4 py-2.5 border-2 border-[#330E0B]/20 rounded-lg focus:outline-none focus:border-[#330E0B] text-sm"
                />
                <button
                  onClick={handleApplyCode}
                  disabled={!memberCode.trim()}
                  className="w-full bg-[#330E0B] text-white py-2.5 rounded-lg font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Apply Member Code
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-lg p-3 border-2 border-green-500">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold text-sm">Member discount applied! 10% off your booking</span>
                </div>
                <p className="text-xs text-gray-600 mt-1 ml-7">Code: {memberCode}</p>
              </div>
            )}

            <p className="text-xs text-gray-500 mt-3">
              Don't have a code? Sign up as a member to receive your exclusive authentication code.
            </p>
          </div>

          {/* Boost Your Business Section */}
          <div className="mb-6 bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200 rounded-xl p-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-orange-900 mb-1">Business Owner?</h3>
                <p className="text-sm text-orange-800">
                  Boost your listing to reach more customers! Get featured placement and up to 10x more visibility.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowBoost(true)}
              className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white py-2.5 rounded-full font-semibold text-sm hover:from-orange-600 hover:to-yellow-600 transition-colors"
            >
              Boost This Business
            </button>
            <p className="text-xs text-orange-700 text-center mt-2">
              From £4.50 • Limited to 10 businesses
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <button className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold">
              {codeApplied ? 'Book Now with 10% Off' : 'Book Now'}
            </button>
            <button
              onClick={onClose}
              className="w-full border-2 border-gray-200 text-gray-700 py-3 rounded-full font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Boost Modal */}
      {showBoost && (
        <BoostBusiness
          businessName={business.name}
          onClose={() => setShowBoost(false)}
        />
      )}
    </>
  );
}
