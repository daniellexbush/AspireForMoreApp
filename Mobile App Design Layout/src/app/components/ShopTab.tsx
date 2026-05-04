import { Star, TrendingUp, Flame } from 'lucide-react';
import logo from '../../imports/18965146-33f7-4199-8a5c-b96024492607.png';

export function ShopTab() {
  const featured = [
    {
      title: 'Mindfulness Journal',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 234,
      tag: 'Featured'
    },
    {
      title: 'Morning Ritual Course',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=400&fit=crop',
      rating: 4.9,
      reviews: 567,
      tag: 'Trending'
    }
  ];

  const products = [
    {
      title: 'Self-Care Kit',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400&h=400&fit=crop',
      rating: 4.7,
      category: 'Wellness'
    },
    {
      title: 'Goal Planner 2026',
      price: 19.99,
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=400&fit=crop',
      rating: 4.6,
      category: 'Productivity'
    },
    {
      title: 'Meditation Cushion',
      price: 44.99,
      image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=400&h=400&fit=crop',
      rating: 4.8,
      category: 'Wellness'
    },
    {
      title: 'Confidence Masterclass',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=400&fit=crop',
      rating: 4.9,
      category: 'Courses'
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
        <input
          type="text"
          placeholder="Search products, courses..."
          className="w-full px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#330E0B]"
        />
      </div>

      {/* Categories */}
      <div className="bg-white px-4 py-4 mb-2 relative z-10">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {['All', 'Self-Care', 'Books', 'Courses', 'Merchandise'].map((cat, idx) => (
            <button
              key={idx}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap £{
                idx === 0
                  ? 'bg-[#330E0B] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="px-4 py-5 mb-2 bg-white relative z-10">
        <h2 className="font-semibold mb-4">Featured by Community</h2>
        <div className="space-y-4">
          {featured.map((item, idx) => (
            <div key={idx} className="relative rounded-xl overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="absolute top-3 left-3">
                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  {idx === 0 ? <Star className="w-3 h-3 text-yellow-500" /> : <Flame className="w-3 h-3 text-orange-500" />}
                  {item.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold">£{item.price}</span>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{item.rating}</span>
                    <span className="text-white/70">({item.reviews})</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 py-5 bg-white relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">Shop All</h2>
          <button className="text-sm text-[#330E0B]">See All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {products.map((product, idx) => (
            <div key={idx} className="bg-white rounded-lg overflow-hidden border border-gray-100">
              <img src={product.image} alt={product.title} className="w-full aspect-square object-cover" />
              <div className="p-3">
                <span className="text-xs text-[#330E0B] font-medium">{product.category}</span>
                <h3 className="font-medium text-sm mt-1 mb-2 line-clamp-2">{product.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm">£{product.price}</span>
                  <div className="flex items-center gap-0.5 text-xs">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
