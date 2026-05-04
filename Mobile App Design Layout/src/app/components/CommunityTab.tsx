import { Users, TrendingUp, Calendar, MessageSquare, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import logo from '../../imports/18965146-33f7-4199-8a5c-b96024492607.png';
import financialImg from '../../imports/image_(12).png';
import businessImg from '../../imports/image_(12)-1.png';
import wellnessImg from '../../imports/image_(1).jpeg';
import { GroupDetail } from './GroupDetail';
import { EventDetail } from './EventDetail';

export function CommunityTab() {
  const [selectedGroup, setSelectedGroup] = useState<'financial' | 'business' | 'wellness' | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<'business-brunch' | 'walk-talk' | 'golf' | null>(null);

  const groups = [
    {
      id: 'financial' as const,
      name: 'Financial',
      description: 'Free guides and tools to help you build income, manage money, and grow financial confidence.',
      image: financialImg
    },
    {
      id: 'business' as const,
      name: 'Business',
      description: 'Resources to help you build your brand, grow your business, and build an income on your own terms.',
      image: businessImg
    },
    {
      id: 'wellness' as const,
      name: 'Wellness',
      description: 'Tools and guides to support your mindset, energy, and overall well-being.',
      image: wellnessImg
    }
  ];

  const discussions = [
    {
      title: 'How do you handle setbacks?',
      author: 'Alex Thompson',
      replies: 47,
      time: '2h ago',
      trending: true
    },
    {
      title: 'Morning routines that actually work',
      author: 'Jamie Lee',
      replies: 89,
      time: '5h ago',
      trending: true
    },
    {
      title: 'Starting a side business - advice needed',
      author: 'Chris Parker',
      replies: 34,
      time: '1d ago',
      trending: false
    }
  ];

  const allEvents = [
    {
      id: 'business-brunch' as const,
      title: 'Business Brunch',
      date: '30th May',
      fullDate: new Date('2026-05-30'),
      attendees: 234
    },
    {
      id: 'walk-talk' as const,
      title: 'Walk & Talk Social',
      date: '20th June',
      fullDate: new Date('2026-06-20'),
      attendees: 567
    },
    {
      id: 'golf' as const,
      title: 'Golf At The Grove',
      date: 'TBC',
      fullDate: null,
      attendees: 89
    }
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingEvents = allEvents.filter(event =>
    event.fullDate === null || event.fullDate >= today
  );

  const pastEvents = allEvents.filter(event =>
    event.fullDate !== null && event.fullDate < today
  );

  if (selectedEvent) {
    return <EventDetail eventId={selectedEvent} onBack={() => setSelectedEvent(null)} />;
  }

  if (selectedGroup) {
    return <GroupDetail category={selectedGroup} onBack={() => setSelectedGroup(null)} />;
  }

  return (
    <div className="pb-20 bg-gray-50 relative">
      {/* Logo Watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={logo} alt="" className="w-64 opacity-[0.03]" />
      </div>

      {/* My Groups */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h2 className="font-semibold mb-4">My Groups</h2>
        <div className="space-y-4">
          {groups.map((group) => (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group.id)}
              className="relative w-full h-48 rounded-xl overflow-hidden group"
            >
              <img
                src={group.image}
                alt={group.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white text-left">
                <h3 className="font-bold text-xl mb-2">{group.name}</h3>
                <p className="text-sm text-white/90 mb-3 line-clamp-2">{group.description}</p>
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span>BROWSE</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Discussions */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-orange-500" />
          <h2 className="font-semibold">Trending Discussions</h2>
        </div>
        <div className="space-y-4">
          {discussions.map((discussion, idx) => (
            <div key={idx} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-sm flex-1">{discussion.title}</h3>
                {discussion.trending && (
                  <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">Trending</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span>{discussion.author}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-3 h-3" />
                  <span>{discussion.replies} replies</span>
                </div>
                <span>•</span>
                <span>{discussion.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <div className="bg-white px-4 py-5 mb-2 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#330E0B]" />
            <h2 className="font-semibold">Upcoming Events</h2>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedEvent(event.id)}
                className="w-full border border-[#f5e6e5] rounded-lg p-3 bg-[#faf7f7] hover:bg-[#f5e6e5] transition-colors text-left"
              >
                <h3 className="font-medium text-sm mb-1">{event.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>{event.date}</span>
                  <span>{event.attendees} attending</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div className="bg-white px-4 py-5 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-gray-400" />
            <h2 className="font-semibold text-gray-700">Past Events</h2>
          </div>
          <div className="space-y-3">
            {pastEvents.map((event, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedEvent(event.id)}
                className="w-full border border-gray-200 rounded-lg p-3 bg-gray-50 hover:bg-gray-100 transition-colors text-left opacity-75"
              >
                <h3 className="font-medium text-sm mb-1 text-gray-700">{event.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{event.date}</span>
                  <span>{event.attendees} attended</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
