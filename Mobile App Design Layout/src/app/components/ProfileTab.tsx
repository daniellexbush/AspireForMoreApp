import { useState } from 'react';
import { Settings, ShoppingBag, Bookmark, Award, Users, ChevronRight, MessageCircle, Crown, Calendar, Bell, FileText } from 'lucide-react';
import logo from '../../imports/18965146-33f7-4199-8a5c-b96024492607.png';
import profileImg from '../../imports/Screenshot_2026-04-22_at_00.28.31.png';
import { ContactUs } from './ContactUs';
import { SubscriptionManage } from './SubscriptionManage';
import { Notifications } from './Notifications';
import { TermsConditions } from './TermsConditions';
import { Appointments } from './Appointments';

export function ProfileTab() {
  const [showContactUs, setShowContactUs] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showAppointments, setShowAppointments] = useState(false);

  // Mock subscription data - in production this would come from user's account
  const subscriptionData = {
    isActive: true,
    plan: 'trial' as 'trial' | 'monthly' | 'annual', // Change to 'monthly' or 'annual' to test different states
    expiryDate: '29th April 2026' // 7 days from today (April 22)
  };
  const stats = [
    { label: 'Posts', value: 622 },
    { label: 'Followers', value: '1,596' },
    { label: 'Following', value: 853 }
  ];

  const badges = [
    { name: 'Early Adopter', icon: '🌟', color: 'from-yellow-400 to-orange-500' },
    { name: '7-Day Streak', icon: '🔥', color: 'from-red-400 to-pink-500' },
    { name: 'Community Star', icon: '⭐', color: 'from-blue-400 to-[#330E0B]' }
  ];

  const menuItems = [
    { label: 'Notifications', icon: Bell, count: 2, onClick: () => setShowNotifications(true), highlight: true },
    { label: 'Book Appointment', icon: Calendar, count: null, onClick: () => setShowAppointments(true) },
    { label: 'My Posts', icon: Bookmark, count: 622, onClick: null },
    { label: 'Saved Content', icon: Bookmark, count: 67, onClick: null },
    { label: 'My Purchases', icon: ShoppingBag, count: 5, onClick: null },
    { label: 'Groups Joined', icon: Users, count: 4, onClick: null },
    { label: 'Achievements', icon: Award, count: 12, onClick: null },
    { label: 'Terms & Conditions', icon: FileText, count: null, onClick: () => setShowTerms(true) },
    { label: 'Contact Us', icon: MessageCircle, count: null, onClick: () => setShowContactUs(true) }
  ];

  if (showNotifications) {
    return <Notifications onBack={() => setShowNotifications(false)} />;
  }

  if (showAppointments) {
    return <Appointments onBack={() => setShowAppointments(false)} />;
  }

  if (showContactUs) {
    return <ContactUs onBack={() => setShowContactUs(false)} />;
  }

  if (showTerms) {
    return <TermsConditions onBack={() => setShowTerms(false)} />;
  }

  if (showSubscription) {
    return (
      <>
        <SubscriptionManage
          currentPlan={subscriptionData.isActive ? subscriptionData.plan : null}
          expiryDate={subscriptionData.expiryDate}
          onClose={() => setShowSubscription(false)}
        />
      </>
    );
  }

  return (
    <div className="pb-20 bg-gray-50 relative">
      {/* Logo Watermark */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
        <img src={logo} alt="" className="w-64 opacity-[0.03]" />
      </div>

      {/* Profile Header */}
      <div className="bg-gradient-to-br from-[#330E0B] to-pink-500 px-4 pt-8 pb-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <img
              src={profileImg}
              alt="Profile"
              className="w-20 h-20 rounded-full border-4 border-white object-cover object-top"
            />
            <div className="text-white">
              <h1 className="font-bold text-xl">Danielle Bush</h1>
              <p className="text-sm opacity-90">@iamdaniellebush</p>
            </div>
          </div>
          <button className="text-white">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        <p className="text-white/90 text-sm mb-4">
          On a journey to inspire & grow 🌱 Wellness enthusiast • Mindset coach
        </p>

        {/* Stats */}
        <div className="flex gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-white">
              <div className="font-bold text-lg">{stat.value}</div>
              <div className="text-xs opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscription Status */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h2 className="font-semibold mb-4">Membership</h2>
        <button
          onClick={() => setShowSubscription(true)}
          className={`w-full rounded-xl p-4 text-left hover:shadow-lg transition-shadow ${
            subscriptionData.plan === 'trial'
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
              : 'bg-gradient-to-r from-[#330E0B] to-[#5a1a14] text-white'
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-lg">
                  {subscriptionData.plan === 'trial' ? '7-Day Free Trial' : `${subscriptionData.plan.charAt(0).toUpperCase() + subscriptionData.plan.slice(1)} Member`}
                </p>
                <p className="text-sm opacity-90">
                  {subscriptionData.plan === 'trial' ? 'Trial Active' : 'Active Subscription'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 opacity-75" />
          </div>
          <div className="flex items-center gap-2 text-sm opacity-90 ml-13">
            <Calendar className="w-4 h-4" />
            <span>
              {subscriptionData.plan === 'trial' ? 'Trial expires' : 'Renews'} {subscriptionData.expiryDate}
            </span>
          </div>
        </button>
        <p className="text-xs text-gray-500 mt-3 text-center">
          {subscriptionData.plan === 'trial'
            ? 'Upgrade before your trial ends to keep your benefits'
            : 'Tap to view plans or manage your subscription'}
        </p>
      </div>

      {/* Badges */}
      <div className="bg-white px-4 py-5 mb-2 relative z-10">
        <h2 className="font-semibold mb-4">Achievements</h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className={`min-w-[120px] bg-gradient-to-br ${badge.color} rounded-xl p-4 text-white text-center`}
            >
              <div className="text-3xl mb-2">{badge.icon}</div>
              <div className="text-xs font-medium">{badge.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-white relative z-10">
        {menuItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={item.onClick || undefined}
              className="w-full flex items-center justify-between px-4 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center relative ${
                  item.highlight ? 'bg-[#330E0B]' : 'bg-[#f5e6e5]'
                }`}>
                  <Icon className={`w-5 h-5 ${item.highlight ? 'text-white' : 'text-[#330E0B]'}`} />
                  {item.highlight && item.count && item.count > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {item.count}
                    </span>
                  )}
                </div>
                <span className="font-medium">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count !== null && !item.highlight && <span className="text-sm text-gray-500">{item.count}</span>}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="px-4 py-5 space-y-3 relative z-10">
        <button className="w-full py-3 bg-[#330E0B] text-white rounded-full font-medium">
          Edit Profile
        </button>
        <button className="w-full py-3 border-2 border-gray-200 text-gray-700 rounded-full font-medium">
          Share Profile
        </button>
      </div>
    </div>
  );
}
