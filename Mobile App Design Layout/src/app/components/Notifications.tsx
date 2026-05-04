import { useEffect, useState } from 'react';
import { ArrowLeft, Bell, Calendar, Heart, MessageCircle, ShoppingBag, Users, Star, Check, Trash2, TrendingUp } from 'lucide-react';

interface NotificationsProps {
  onBack: () => void;
}

export function Notifications({ onBack }: NotificationsProps) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'boost',
      title: 'Boost Slot Available!',
      message: 'A business boost slot just opened up! Only 7 spots left. Boost your business now for £4.50.',
      time: '1h ago',
      read: false,
      icon: TrendingUp,
      color: 'text-orange-600 bg-orange-50'
    },
    {
      id: 2,
      type: 'event',
      title: 'Business Brunch Reminder',
      message: 'Your event is tomorrow! Business Brunch at Feels Like June, 12:30 PM',
      time: '2h ago',
      read: false,
      icon: Calendar,
      color: 'text-[#330E0B] bg-[#faf7f7]'
    },
    {
      id: 3,
      type: 'subscription',
      title: 'Trial Ending Soon',
      message: 'Your 7-day free trial expires in 2 days. Choose a plan to continue enjoying member benefits.',
      time: '5h ago',
      read: false,
      icon: Star,
      color: 'text-purple-600 bg-purple-50'
    },
    {
      id: 4,
      type: 'community',
      title: 'New Post in Wellness Warriors',
      message: 'Sarah Mitchell shared: "Morning routines that actually work"',
      time: '1d ago',
      read: true,
      icon: Users,
      color: 'text-green-600 bg-green-50'
    },
    {
      id: 5,
      type: 'engagement',
      title: 'Someone liked your post',
      message: 'Emma Rodriguez and 23 others liked your post about mindfulness',
      time: '1d ago',
      read: true,
      icon: Heart,
      color: 'text-pink-600 bg-pink-50'
    },
    {
      id: 6,
      type: 'comment',
      title: 'New comment on your post',
      message: 'Alex Thompson commented: "This is so helpful, thank you for sharing!"',
      time: '2d ago',
      read: true,
      icon: MessageCircle,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      id: 7,
      type: 'shop',
      title: 'New Products in Shop',
      message: 'Check out the latest wellness products and courses just added',
      time: '3d ago',
      read: true,
      icon: ShoppingBag,
      color: 'text-orange-600 bg-orange-50'
    },
    {
      id: 8,
      type: 'event',
      title: 'Walk & Talk Social - Tickets Available',
      message: 'Limited spots remaining for Walk & Talk Social on June 20th',
      time: '4d ago',
      read: true,
      icon: Calendar,
      color: 'text-[#330E0B] bg-[#faf7f7]'
    }
  ]);

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications;

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  return (
    <div className="pb-20 bg-gray-50 relative min-h-screen">
      {/* Header */}
      <div className="bg-white sticky top-0 z-20 border-b border-gray-100">
        <div className="px-4 py-4">
          <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                Notifications
                {unreadCount > 0 && (
                  <span className="bg-[#330E0B] text-white text-xs font-semibold px-2 py-1 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </h1>
              <p className="text-sm text-gray-600 mt-1">Stay updated with your community</p>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-[#330E0B] font-semibold hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === 'all'
                  ? 'bg-[#330E0B] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                filter === 'unread'
                  ? 'bg-[#330E0B] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Unread {unreadCount > 0 && `(${unreadCount})`}
            </button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="relative z-10">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white px-4 py-12 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">No notifications</h3>
            <p className="text-sm text-gray-600">
              {filter === 'unread' ? "You're all caught up!" : "You don't have any notifications yet"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              return (
                <div
                  key={notification.id}
                  className={`bg-white px-4 py-4 hover:bg-gray-50 transition-colors ${
                    !notification.read ? 'border-l-4 border-[#330E0B]' : ''
                  }`}
                >
                  <div className="flex gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${notification.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-semibold text-sm ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notification.title}
                        </h3>
                        <span className="text-xs text-gray-500 whitespace-nowrap">{notification.time}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                      <div className="flex items-center gap-2">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-xs text-[#330E0B] font-semibold hover:underline flex items-center gap-1"
                          >
                            <Check className="w-3 h-3" />
                            Mark as read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-xs text-gray-500 hover:text-red-600 font-semibold flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Notification Settings */}
      <div className="bg-white px-4 py-5 mt-2 relative z-10">
        <h2 className="font-semibold mb-3">Notification Preferences</h2>
        <div className="space-y-3">
          {[
            { label: 'Event reminders', enabled: true },
            { label: 'Community updates', enabled: true },
            { label: 'New messages', enabled: true },
            { label: 'Subscription notifications', enabled: true },
            { label: 'Business boost alerts', enabled: true },
            { label: 'Shop updates', enabled: false },
            { label: 'Weekly digest', enabled: true }
          ].map((pref, idx) => (
            <div key={idx} className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-700">{pref.label}</span>
              <div
                className={`w-11 h-6 rounded-full transition-colors cursor-pointer ${
                  pref.enabled ? 'bg-[#330E0B]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform ${
                    pref.enabled ? 'translate-x-6' : 'translate-x-0.5'
                  } mt-0.5`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
