import { useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Clock, Lock } from 'lucide-react';
import walkTalkImg from '../../imports/image_(12)-2.png';
import businessBrunchImg from '../../imports/image_(12)-3.png';
import golfImg from '../../imports/image_(12)-4.png';
import glowSmoothieImg from '../../imports/image_(1)-1.jpeg';
import goldenBoostImg from '../../imports/image_(2).jpeg';
import matchaCloudImg from '../../imports/image_(12)-5.png';

interface EventDetailProps {
  eventId: 'business-brunch' | 'walk-talk' | 'golf';
  onBack: () => void;
}

export function EventDetail({ eventId, onBack }: EventDetailProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [eventId]);
  const events = {
    'business-brunch': {
      title: 'Business Brunch',
      date: '30th May 2026',
      time: '12:30 PM - 3:00 PM',
      location: 'Feels Like June, 15 Water St, London E14 5GX',
      attendees: 234,
      image: businessBrunchImg,
      ticketUrl: 'https://www.tickettailor.com/events/aspireformore/2161771',
      description: 'Join us for an exclusive networking brunch where ambitious women come together to connect, collaborate, and celebrate success. This intimate gathering combines delicious food with meaningful conversations in an elegant setting.',
      highlights: [
        'Network with like-minded businesswomen and entrepreneurs',
        'Three-course brunch with premium beverages included',
        'Guest speaker panel on business growth strategies',
        'Opportunity to showcase your business (limited slots)',
        'Professional photography for social media content'
      ],
      program: [
        {
          time: '12:30 – 12:45',
          title: 'Arrival & Welcome Drinks',
          details: [
            'Guests arrive, and get settled',
            'First drink provided',
            'Light, natural mingling'
          ]
        },
        {
          time: '12:45 – 1:15',
          title: 'Open Networking',
          details: [
            'Guests to connect organically',
            "We encourage movement (don't just stay seated)"
          ]
        },
        {
          time: '1:15 – 1:45',
          title: 'Brunch & Table Conversations',
          details: [
            'Guests order and enjoy brunch',
            'Conversations deepen in smaller groups',
            'Keep it relaxed and natural'
          ]
        },
        {
          time: '1:45 – 2:00',
          title: 'Welcome & Your Introduction',
          details: [
            'Founders share the Aspire vision and mission',
            'Who we are',
            'Our journey',
            'Why we created this space'
          ]
        },
        {
          time: '2:20 – 2:45',
          title: 'Networking / Connection',
          details: [
            'Round the table connection:',
            '"What are you currently working on?"',
            '"What would you love help or want clarity on?"'
          ]
        },
        {
          time: '2:45 – 3:00',
          title: 'Close & Next Steps',
          details: [
            'Founders thank everyone for coming'
          ]
        }
      ],
      whatToBring: [
        'Business cards',
        'Your authentic self',
        'Open mind for new connections'
      ],
      dresscode: 'Smart Casual / Business Chic'
    },
    'walk-talk': {
      title: 'Walk & Talk Social',
      date: '20th June 2026',
      time: '9:30 AM - 12:30 PM',
      location: '29 Royal Exchange, Threadneedle St, London EC3V 3LP',
      attendees: 567,
      image: walkTalkImg,
      ticketUrl: 'https://www.tickettailor.com/events/aspireformore/2161780',
      description: 'Experience the perfect blend of wellness and connection with our Walk & Talk Social. Enjoy a refreshing morning walk through beautiful Hyde Park while engaging in meaningful conversations with fellow members.',
      highlights: [
        'Guided 5km walk through scenic park routes',
        'Small group conversations (max 8 per group)',
        'Coffee and refreshments at the midpoint',
        'Wellness tips and mindfulness moments',
        'Optional extended coffee meetup after the walk'
      ],
      whatToBring: [
        'Comfortable walking shoes',
        'Water bottle',
        'Sun protection',
        'Positive energy'
      ],
      dresscode: 'Active Casual / Athleisure',
      ticketInfo: {
        price: '£12.25',
        includes: 'Chosen Elevate Smoothie',
        note: 'Tickets are required to attend and will be sent to you via email after checkout. Please select your smoothie of choice when purchasing your ticket.'
      },
      smoothieOptions: [
        {
          name: 'The Glow Smoothie',
          ingredients: 'Strawberries, banana, linseeds, maple honey, dates.',
          description: 'Fibre-rich collagen blend supports stable blood sugar levels & vibrant, glowing skin. A skin-loving, gut-friendly smoothie designed to support radiance that runs wellness from the inside out.',
          image: glowSmoothieImg
        },
        {
          name: 'Golden Boost Smoothie',
          ingredients: 'A ginger shot, maca, vitamin B, coconut milk, coconut yogurt.',
          description: 'Packed with Vitamin B complex, energising and naturally anti-inflammatory and all-day vitality.',
          image: goldenBoostImg
        },
        {
          name: 'Salted Matcha Cloud Smoothie',
          ingredients: 'Ceremonial grade matcha, banana, almond butter, maca, coconut milk, organic sea salt, rice bran, coconut milk, coconut yogurt.',
          description: 'Ceremonial matcha and lion\'s mane for focus, clarity and sustained calm energy.',
          image: matchaCloudImg
        }
      ],
      program: [
        {
          time: '09:30 – 10:00',
          title: 'Arrival & Welcome Smoothie',
          details: [
            'Guests arrive, and get settled',
            'Chosen smoothie provided',
            'Light, natural mingling'
          ]
        },
        {
          time: '10:30 – 12:30',
          title: 'Walk in Pairs / Open Networking',
          details: [
            '35–50 mins: Tower Bridge photo stop',
            '50–90 mins: South Bank deeper conversation section',
            '90–105 mins: Millennium Bridge regroup',
            '105–130 mins: Final walk back + closing reflections'
          ]
        }
      ]
    },
    'golf': {
      title: 'Golf At The Grove',
      date: 'TBC',
      time: 'To Be Confirmed',
      location: 'The Grove, Hertfordshire',
      attendees: 89,
      image: golfImg,
      description: 'An exclusive day at one of the UK\'s premier golf destinations. Whether you\'re a seasoned golfer or complete beginner, join us for a luxurious day of golf, networking, and relaxation at The Grove\'s championship course.',
      highlights: [
        'Access to The Grove\'s world-class golf course',
        'Professional golf instruction for all skill levels',
        'Lunch at the clubhouse restaurant',
        'Networking opportunities throughout the day',
        'Prize giveaways and competitions',
        'Optional spa access (additional cost)'
      ],
      whatToBring: [
        'Golf clubs (rental available)',
        'Comfortable golf attire',
        'Golf shoes (rental available)',
        'Sunscreen and cap'
      ],
      dresscode: 'Golf Appropriate Attire',
      note: 'Date to be confirmed based on member availability. Express your interest to receive priority notification.'
    }
  };

  const event = events[eventId];

  return (
    <div className="pb-20 bg-gray-50 relative min-h-full">
      {/* Header Image */}
      <div className="relative h-64">
        <img
          src={event.image}
          alt={event.title}
          className={`w-full h-full object-cover ${eventId === 'golf' ? 'object-[center_65%]' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full p-2 flex items-center gap-2 px-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back</span>
        </button>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h1 className="text-3xl font-bold mb-2">{event.title}</h1>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4" />
            <span>{event.date}</span>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <div className="space-y-3 mb-4">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[#330E0B] mt-0.5" />
            <div>
              <p className="font-medium">Time</p>
              <p className="text-sm text-gray-600">{event.time}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#330E0B] mt-0.5" />
            <div>
              <p className="font-medium">Location</p>
              <p className="text-sm text-gray-600">{event.location}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#330E0B] mt-0.5" />
            <div>
              <p className="font-medium">Attendees</p>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                Members Only Information
                <span className="text-xs bg-[#faf7f7] text-[#330E0B] px-2 py-0.5 rounded-full border border-[#f5e6e5]">
                  🔑 Unlock
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <h3 className="font-semibold mb-2">About This Event</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{event.description}</p>
        </div>
      </div>

      {/* Event Highlights */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h3 className="font-semibold mb-3">Event Highlights</h3>
        <ul className="space-y-2">
          {event.highlights.map((highlight, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm">
              <span className="text-[#330E0B] mt-1">•</span>
              <span className="text-gray-700">{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Program Schedule */}
      {event.program && (
        <div className="bg-white px-4 py-5 mb-2 relative z-10">
          <h3 className="font-semibold mb-4">Program</h3>
          <div className="space-y-4">
            {event.program.map((session, idx) => (
              <div key={idx} className="border-l-2 border-[#330E0B] pl-4">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-xs font-semibold text-[#330E0B] whitespace-nowrap">{session.time}</span>
                  <h4 className="font-semibold text-sm">{session.title}</h4>
                </div>
                <ul className="space-y-1">
                  {session.details.map((detail, detailIdx) => (
                    <li key={detailIdx} className="text-sm text-gray-600 ml-2">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ticket Info & Smoothie Options (Walk & Talk only) */}
      {eventId === 'walk-talk' && event.ticketInfo && event.smoothieOptions && (
        <div className="bg-white px-4 py-5 mb-2 relative z-10">
          <h3 className="font-semibold mb-3 text-center">Invest in yourself</h3>
          <p className="text-sm text-gray-600 text-center mb-4">
            Please note: tickets are {event.ticketInfo.price} and include your {event.ticketInfo.includes}. {event.ticketInfo.note}
          </p>
          <div className="grid grid-cols-1 gap-4">
            {event.smoothieOptions.map((smoothie, idx) => (
              <div key={idx} className="border border-gray-100 rounded-lg overflow-hidden">
                <img src={smoothie.image} alt={smoothie.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h4 className="font-semibold mb-2">{smoothie.name}</h4>
                  <p className="text-xs text-gray-500 mb-2 italic">{smoothie.ingredients}</p>
                  <p className="text-sm text-gray-600">{smoothie.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* What to Bring */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h3 className="font-semibold mb-3">What to Bring</h3>
        <div className="flex flex-wrap gap-2">
          {event.whatToBring.map((item, idx) => (
            <span key={idx} className="bg-[#faf7f7] text-[#330E0B] px-3 py-1.5 rounded-full text-sm">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Dress Code */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h3 className="font-semibold mb-2">Dress Code</h3>
        <p className="text-sm text-gray-600">{event.dresscode}</p>
        {event.note && (
          <div className="mt-3 bg-[#faf7f7] border border-[#f5e6e5] rounded-lg p-3">
            <p className="text-sm text-gray-700">{event.note}</p>
          </div>
        )}
      </div>

      {/* RSVP Button */}
      <div className="px-4 py-5 relative z-10">
        {event.ticketUrl ? (
          <a
            href={event.ticketUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold text-center"
          >
            Buy Tickets
          </a>
        ) : (
          <button className="w-full bg-[#330E0B] text-white py-3 rounded-full font-semibold">
            Reserve Your Spot
          </button>
        )}
        <p className="text-center text-xs text-gray-500 mt-2">
          Limited spaces available
        </p>
      </div>
    </div>
  );
}
