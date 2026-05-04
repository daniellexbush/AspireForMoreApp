import { useEffect } from 'react';
import { ArrowLeft, Download, Play, FileText, Lock } from 'lucide-react';

interface GroupDetailProps {
  category: 'financial' | 'business' | 'wellness';
  onBack: () => void;
}

export function GroupDetail({ category, onBack }: GroupDetailProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category]);
  const categories = {
    financial: {
      title: 'Financial',
      description: 'Free guides and tools to help you build income, manage money, and grow financial confidence.',
      materials: [
        { title: 'Money Mindset Guide', type: 'PDF', duration: '12 pages', locked: false },
        { title: 'Budget Planning Template', type: 'PDF', duration: '8 pages', locked: false },
        { title: 'Building Passive Income', type: 'Video', duration: '24 min', locked: false },
        { title: 'Investment Basics', type: 'Video', duration: '18 min', locked: true },
        { title: 'Financial Freedom Workbook', type: 'PDF', duration: '20 pages', locked: false },
        { title: 'Savings Challenge Guide', type: 'PDF', duration: '5 pages', locked: false }
      ]
    },
    business: {
      title: 'Business',
      description: 'Resources to help you build your brand, grow your business, and build an income on your own terms.',
      materials: [
        { title: 'Brand Building 101', type: 'Video', duration: '32 min', locked: false },
        { title: 'Social Media Strategy Template', type: 'PDF', duration: '15 pages', locked: false },
        { title: 'Creating Your Business Plan', type: 'PDF', duration: '25 pages', locked: false },
        { title: 'Marketing Masterclass', type: 'Video', duration: '45 min', locked: true },
        { title: 'Client Attraction Guide', type: 'PDF', duration: '18 pages', locked: false },
        { title: 'Pricing Your Services', type: 'Video', duration: '22 min', locked: false }
      ]
    },
    wellness: {
      title: 'Wellness',
      description: 'Tools and guides to support your mindset, energy, and overall well-being.',
      materials: [
        { title: 'Morning Ritual Guide', type: 'PDF', duration: '10 pages', locked: false },
        { title: 'Meditation for Beginners', type: 'Video', duration: '15 min', locked: false },
        { title: 'Self-Care Checklist', type: 'PDF', duration: '6 pages', locked: false },
        { title: 'Stress Management Techniques', type: 'Video', duration: '28 min', locked: false },
        { title: 'Energy Healing Workshop', type: 'Video', duration: '40 min', locked: true },
        { title: 'Mindfulness Journal Prompts', type: 'PDF', duration: '12 pages', locked: false }
      ]
    }
  };

  const data = categories[category];

  return (
    <div className="pb-20 bg-gray-50 relative min-h-full">
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 border-b border-gray-100">
        <div className="px-4 py-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
        <div className="px-4 pb-4">
          <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
          <p className="text-sm text-gray-600">{data.description}</p>
        </div>
      </div>

      {/* Materials List */}
      <div className="px-4 py-5 space-y-3 relative z-10">
        {data.materials.map((material, idx) => (
          <div
            key={idx}
            className={`bg-white rounded-lg p-4 border border-gray-100 ${
              material.locked ? 'opacity-60' : 'hover:shadow-md transition-shadow cursor-pointer'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                material.type === 'Video' ? 'bg-[#f5e6e5]' : 'bg-blue-100'
              }`}>
                {material.locked ? (
                  <Lock className={`w-6 h-6 ${material.type === 'Video' ? 'text-[#330E0B]' : 'text-blue-500'}`} />
                ) : material.type === 'Video' ? (
                  <Play className="w-6 h-6 text-[#330E0B]" />
                ) : (
                  <FileText className="w-6 h-6 text-blue-500" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1 flex items-center gap-2">
                  {material.title}
                  {material.locked && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Premium</span>
                  )}
                </h3>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className={`${material.type === 'Video' ? 'text-[#330E0B]' : 'text-blue-500'} font-medium`}>
                    {material.type}
                  </span>
                  <span>•</span>
                  <span>{material.duration}</span>
                </div>
              </div>
              {!material.locked && (
                <button className="text-gray-400 hover:text-[#330E0B]">
                  <Download className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Upgrade Banner for Locked Content */}
      <div className="mx-4 mb-5 bg-gradient-to-br from-[#330E0B] to-pink-500 rounded-xl p-6 text-white relative z-10">
        <h3 className="font-bold text-lg mb-2">Unlock Premium Content</h3>
        <p className="text-sm opacity-90 mb-4">Get access to exclusive videos, masterclasses, and advanced guides.</p>
        <button className="bg-white text-[#330E0B] px-6 py-2 rounded-full font-semibold text-sm">
          Upgrade Now
        </button>
      </div>
    </div>
  );
}
