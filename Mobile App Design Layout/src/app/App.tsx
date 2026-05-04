import { useState, useEffect, useRef } from 'react';
import { Home, Users, ShoppingBag, User, BookOpen } from 'lucide-react';
import { HomeTab } from './components/HomeTab';
import { CommunityTab } from './components/CommunityTab';
import { ShopTab } from './components/ShopTab';
import { DirectoryTab } from './components/DirectoryTab';
import { ProfileTab } from './components/ProfileTab';
import logo from '../imports/18965146-33f7-4199-8a5c-b96024492607-1.png';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'directory', label: 'Directory', icon: BookOpen },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'community':
        return <CommunityTab />;
      case 'shop':
        return <ShopTab />;
      case 'directory':
        return <DirectoryTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="w-full max-w-md h-[844px] bg-white rounded-[3rem] shadow-2xl overflow-hidden relative border-8 border-gray-800">
        {/* Status Bar */}
        <div className="bg-white px-6 pt-3 pb-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-3 border border-black rounded-sm">
                <div className="w-2 h-2 bg-black m-0.5"></div>
              </div>
            </div>
          </div>
        </div>

        {/* App Header */}
        <div className="bg-white px-4 py-3 border-b border-gray-100 flex items-center">
          <img src={logo} alt="Exclusive Woman's Club" className="h-20 w-auto" />
        </div>

        {/* Content Area */}
        <div ref={contentRef} className="h-[calc(100%-120px)] overflow-y-auto">
          {renderContent()}
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 safe-bottom">
          <div className="flex items-center justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex flex-col items-center gap-1 py-2 px-2 rounded-xl transition-all"
                >
                  <Icon
                    className={`w-6 h-6 ${
                      isActive ? 'text-[#330E0B]' : 'text-gray-400'
                    }`}
                  />
                  <span
                    className={`text-xs ${
                      isActive ? 'text-[#330E0B] font-semibold' : 'text-gray-400'
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}