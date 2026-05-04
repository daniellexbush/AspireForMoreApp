import { useState } from 'react';
import { Search, MapPin, Star, Phone, Mail, Globe, ChevronRight } from 'lucide-react';
import logo from '../../imports/18965146-33f7-4199-8a5c-b96024492607.png';
import { BusinessDetail } from './BusinessDetail';

export function DirectoryTab() {
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null);
  const categories = [
    {
      name: 'Health & Wellness',
      count: 24,
      icon: '🧘‍♀️',
      color: 'from-green-400 to-emerald-500',
      image: 'https://images.unsplash.com/photo-1761971975962-9cc397e2ba2a?w=400&h=300&fit=crop'
    },
    {
      name: 'Business Services',
      count: 18,
      icon: '💼',
      color: 'from-blue-400 to-indigo-500',
      image: 'https://images.unsplash.com/photo-1758518726741-6451f7f71348?w=400&h=300&fit=crop'
    },
    {
      name: 'Beauty & Self-Care',
      count: 32,
      icon: '💅',
      color: 'from-pink-400 to-rose-500',
      image: 'https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?w=400&h=300&fit=crop'
    },
    {
      name: 'Financial Services',
      count: 15,
      icon: '💰',
      color: 'from-yellow-400 to-orange-500',
      image: 'https://images.unsplash.com/photo-1647510283766-100511395ad0?w=400&h=300&fit=crop'
    }
  ];

  const featured = [
    {
      name: 'Serenity Wellness Studio',
      category: 'Health & Wellness',
      location: 'London, UK',
      fullAddress: '123 Wellness Way, Kensington, London W8 5SA',
      rating: 4.9,
      reviews: 124,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&h=300&fit=crop',
      description: 'Holistic wellness center offering yoga, meditation, and healing therapies. Our experienced practitioners are dedicated to helping you achieve balance and wellbeing through ancient practices and modern techniques.',
      phone: '+44 20 7946 0958',
      email: 'hello@serenitywellness.co.uk',
      website: 'https://serenitywellness.co.uk',
      hours: 'Mon-Fri: 7am-9pm, Sat-Sun: 8am-6pm',
      services: [
        {
          name: 'Yoga Class',
          description: '60-minute group yoga session for all levels',
          price: '£18'
        },
        {
          name: 'Private Meditation Session',
          description: 'One-on-one guided meditation with certified instructor',
          price: '£45'
        },
        {
          name: 'Reiki Healing',
          description: 'Energy healing session to promote relaxation and balance',
          price: '£65'
        },
        {
          name: 'Wellness Package',
          description: 'Monthly unlimited yoga + 2 private sessions',
          price: '£120/month'
        }
      ]
    },
    {
      name: 'Empower Business Consulting',
      category: 'Business Services',
      location: 'Manchester, UK',
      fullAddress: '45 Business Park, Spinningfields, Manchester M3 3HG',
      rating: 4.8,
      reviews: 89,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
      description: 'Strategic business consulting for women entrepreneurs and startups. We help you scale your business, improve operations, and achieve sustainable growth through proven strategies and personalized guidance.',
      phone: '+44 161 123 4567',
      email: 'info@empowerbusiness.co.uk',
      website: 'https://empowerbusiness.co.uk',
      hours: 'Mon-Fri: 9am-6pm',
      services: [
        {
          name: 'Business Strategy Session',
          description: '90-minute consultation to develop growth strategies',
          price: '£150'
        },
        {
          name: 'Brand Development',
          description: 'Complete brand identity and positioning package',
          price: '£850'
        },
        {
          name: 'Marketing Plan',
          description: '6-month marketing strategy and implementation roadmap',
          price: '£1,200'
        },
        {
          name: 'Monthly Retainer',
          description: 'Ongoing strategic support and business coaching',
          price: '£500/month'
        }
      ]
    },
    {
      name: 'Luxe Beauty Lounge',
      category: 'Beauty & Self-Care',
      location: 'Birmingham, UK',
      fullAddress: '78 High Street, Jewellery Quarter, Birmingham B1 3DP',
      rating: 5.0,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
      description: 'Premium beauty treatments and self-care experiences in a luxurious, tranquil environment. Our expert therapists use only the finest products to deliver exceptional results and ultimate relaxation.',
      phone: '+44 121 456 7890',
      email: 'bookings@luxebeauty.co.uk',
      website: 'https://luxebeauty.co.uk',
      hours: 'Tue-Sat: 10am-8pm, Sun: 10am-5pm',
      services: [
        {
          name: 'Signature Facial',
          description: 'Deep cleansing and rejuvenating facial treatment',
          price: '£75'
        },
        {
          name: 'Luxury Massage',
          description: '90-minute full body relaxation massage',
          price: '£95'
        },
        {
          name: 'Hair Styling',
          description: 'Cut, color, and styling by expert stylists',
          price: 'From £60'
        },
        {
          name: 'Pamper Package',
          description: 'Facial + massage + manicure/pedicure (3 hours)',
          price: '£185'
        }
      ]
    }
  ];

  return (
    <div className="pb-20 bg-gray-50 relative">
      {/* Logo Watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={logo} alt="" className="w-64 opacity-[0.03]" />
      </div>

      {/* Search Bar */}
      <div className="bg-white px-4 py-4 border-b border-gray-100 relative z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search businesses, services..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#330E0B]"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h2 className="font-semibold mb-4">Browse Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category, idx) => (
            <button
              key={idx}
              className="relative overflow-hidden rounded-xl h-32 text-white text-left"
            >
              <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="relative h-full p-4 flex flex-col justify-end">
                <div className="text-2xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
                <p className="text-xs opacity-90">{category.count} listings</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Listings */}
      <div className="px-4 py-5 bg-white relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Featured Businesses</h2>
          <button className="text-sm text-[#330E0B]">See All</button>
        </div>
        <div className="space-y-4">
          {featured.map((business, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedBusiness(business)}
              className="w-full border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow text-left"
            >
              <img src={business.image} alt={business.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{business.name}</h3>
                    <span className="text-xs text-[#330E0B] font-medium">{business.category}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 mb-3">{business.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{business.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-gray-700">{business.rating}</span>
                    <span>({business.reviews})</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Business Detail Modal */}
      {selectedBusiness && (
        <BusinessDetail business={selectedBusiness} onClose={() => setSelectedBusiness(null)} />
      )}

      {/* Add Your Business CTA */}
      <div className="mx-4 mb-5 bg-gradient-to-br from-[#330E0B] to-[#5a1a14] rounded-xl p-6 text-white relative z-10">
        <h3 className="font-bold text-lg mb-2">List Your Business</h3>
        <p className="text-sm opacity-90 mb-4">Join our directory and connect with our community of empowered women.</p>
        <button className="bg-white text-[#330E0B] px-6 py-2 rounded-full font-semibold text-sm">
          Get Started
        </button>
      </div>
    </div>
  );
}
