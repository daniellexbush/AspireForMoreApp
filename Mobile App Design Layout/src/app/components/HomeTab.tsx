import { useState } from 'react';
import { Heart, MessageCircle, Bookmark, MoreHorizontal, Star } from 'lucide-react';
import logo from '../../imports/18965146-33f7-4199-8a5c-b96024492607.png';
import watermarkLogo from '../../imports/18965146-33f7-4199-8a5c-b96024492607-1.png';
import storyLogo from '../../imports/Screenshot_2026-04-20_at_22.49.29.png';
import { ShareModal } from './ShareModal';

export function HomeTab() {
  const [showShareModal, setShowShareModal] = useState(false);

  // Post of the Day - rotates daily with inspirational content
  const dailyPost = {
    title: "Today's Inspiration",
    quote: "Your worth is not measured by productivity. You are valuable simply because you exist.",
    author: "Community Wisdom",
    message: "Take a moment today to celebrate yourself—not for what you've done, but for who you are. Your journey is unique, your pace is perfect, and your presence matters.",
    category: "Self-Worth & Wellness",
    image: "https://images.unsplash.com/photo-1616154517532-0ae338354c63?w=800&h=600&fit=crop",
    actionText: "Reflect & Share",
    likes: 1247,
    comments: 89
  };
  const posts = [
    {
      id: 1,
      author: 'Sarah Mitchell',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      time: '2h ago',
      content: 'The moment you doubt whether you can fly, you cease forever to be able to do it.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      likes: 234,
      comments: 12
    },
    {
      id: 2,
      author: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      time: '5h ago',
      content: 'Your journey is unique. Celebrate small wins. 🌟',
      type: 'quote',
      likes: 189,
      comments: 8
    },
    {
      id: 3,
      author: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      time: '8h ago',
      content: 'Sharing my morning routine that changed everything...',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=600&fit=crop',
      likes: 456,
      comments: 34
    }
  ];

  return (
    <div className="pb-20 relative">
      {/* Logo Watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={logo} alt="" className="w-64 opacity-[0.03]" />
      </div>

      {/* Post of the Day - Featured */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10 border-b-4 border-[#330E0B]">
        <div className="flex items-center gap-2 mb-3">
          <Star className="w-5 h-5 fill-[#330E0B] text-[#330E0B]" />
          <span className="text-sm font-bold text-[#330E0B] uppercase tracking-wide">Post of the Day</span>
        </div>

        <div className="relative rounded-2xl overflow-hidden mb-4">
          <img
            src={dailyPost.image}
            alt={dailyPost.title}
            className="w-full h-64 object-cover"
          />
          {/* Watermark Logo */}
          <div className="absolute bottom-4 right-4 z-10">
            <img
              src={watermarkLogo}
              alt="Aspire For More"
              className="w-16 h-16 opacity-30"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <span className="inline-block text-xs bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full mb-3">
              {dailyPost.category}
            </span>
            <h2 className="text-2xl font-bold mb-2 leading-tight">{dailyPost.quote}</h2>
            <p className="text-sm opacity-90">— {dailyPost.author}</p>
          </div>
        </div>

        <div className="bg-[#faf7f7] rounded-xl p-4 mb-4">
          <p className="text-sm text-gray-700 leading-relaxed">
            {dailyPost.message}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 text-gray-600 hover:text-[#330E0B] transition-colors">
              <Heart className="w-5 h-5" />
              <span className="text-sm font-semibold">{dailyPost.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-gray-600 hover:text-[#330E0B] transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm font-semibold">{dailyPost.comments}</span>
            </button>
          </div>
          <button
            onClick={() => setShowShareModal(true)}
            className="bg-[#330E0B] text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-[#4a1410] transition-colors"
          >
            {dailyPost.actionText}
          </button>
        </div>
      </div>

      {/* Stories Section */}
      <div className="px-4 py-4 border-b border-gray-100 relative z-10 bg-white">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide">
          {[
            { name: 'Your Story', image: null },
            { name: 'Wellness', image: 'https://images.unsplash.com/photo-1635545999375-057ee4013deb?w=150&h=150&fit=crop' },
            { name: 'Business', image: 'https://images.unsplash.com/photo-1562935345-5080389daccd?w=150&h=150&fit=crop' },
            { name: 'Mindset', image: 'https://images.unsplash.com/photo-1633158834806-766387547d2c?w=150&h=150&fit=crop' },
            { name: 'Growth', image: 'https://images.unsplash.com/photo-1758876019673-704b039d405c?w=150&h=150&fit=crop' }
          ].map((story, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 min-w-fit">
              <div className={`w-16 h-16 rounded-full ${idx === 0 ? 'bg-gradient-to-br from-[#330E0B] to-pink-400' : 'bg-gradient-to-br from-blue-400 to-[#330E0B]'} p-0.5`}>
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  {idx === 0 ? (
                    <img src={storyLogo} alt={story.name} className="w-12 h-12 object-contain p-1" />
                  ) : (
                    <img src={story.image!} alt={story.name} className="w-full h-full rounded-full object-cover" />
                  )}
                </div>
              </div>
              <span className="text-xs text-gray-600">{story.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feed */}
      <div className="divide-y divide-gray-100 relative z-10">
        {posts.map((post) => (
          <div key={post.id} className="bg-white">
            {/* Post Header */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-sm">{post.author}</p>
                  <p className="text-xs text-gray-500">{post.time}</p>
                </div>
              </div>
              <button className="text-gray-400">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-2">
              <p className="text-gray-800">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <img src={post.image} alt="Post" className="w-full aspect-[4/3] object-cover" />
            )}

            {/* Post Actions */}
            <div className="px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1.5 text-gray-600 hover:text-pink-500 transition-colors">
                    <Heart className="w-6 h-6" />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-1.5 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle className="w-6 h-6" />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                </div>
                <button className="text-gray-600 hover:text-[#330E0B] transition-colors">
                  <Bookmark className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <ShareModal
          post={{
            quote: dailyPost.quote,
            author: dailyPost.author,
            message: dailyPost.message,
            image: dailyPost.image
          }}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}
