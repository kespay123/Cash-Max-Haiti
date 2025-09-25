import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { 
  DollarSign, 
  Home, 
  Gamepad2, 
  RefreshCw, 
  Globe, 
  History, 
  Settings,
  Bell, 
  User, 
  Menu, 
  X,
  Shield
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { LanguageSelector } from "./LanguageSelector";

export default function Header() {
  const [location] = useLocation();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const { t } = useLanguage();

  const { data: user } = useQuery<any>({
    queryKey: ["/api/user"],
  });

  const navItems = [
    { id: 'home', label: t.home, icon: Home, path: '/' },
    { id: 'gaming', label: t.gaming, icon: Gamepad2, path: '/gaming' },
    { id: 'exchange', label: t.exchange, icon: RefreshCw, path: '/exchange' },
    { id: 'transfer', label: t.transfer, icon: Globe, path: '/transfer' },
    { id: 'history', label: t.history, icon: History, path: '/history' },
    { id: 'profile', label: t.profile, icon: User, path: '/profile' },
    { id: 'contact', label: t.support, icon: Shield, path: '/contact' },
    { id: 'admin', label: t.admin, icon: Settings, path: '/admin' }
  ];

  return (
    <header className="gradient-bg text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold">{t.cashmax}</h1>
              <p className="text-xs opacity-75">{t.gaming} • {t.exchange} • {t.transfer}</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1">
            {navItems.map((nav) => (
              <Link 
                key={nav.id} 
                href={nav.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  location === nav.path 
                    ? 'bg-white bg-opacity-20 shadow-sm' 
                    : 'hover:bg-white hover:bg-opacity-10'
                }`}
                data-testid={`nav-${nav.id}`}
              >
                <nav.icon className="w-4 h-4" />
                <span className="font-medium">{nav.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3">
              <LanguageSelector />
              <Bell 
                className="w-5 h-5 cursor-pointer hover:scale-110 transition-transform" 
                data-testid="button-notifications"
              />
              <div className="text-right">
                <p className="text-sm font-semibold" data-testid="text-username">
                  {user?.username || 'Jean Baptiste'}
                </p>
                <p className="text-xs opacity-75" data-testid="text-balance">
                  HTG {user?.balance ? parseFloat(user.balance).toLocaleString() : '0.00'}
                </p>
              </div>
              <div className="flex items-center space-x-2">
                {user?.verified && (
                  <Shield className="w-4 h-4 text-green-300" data-testid="icon-verified" />
                )}
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
              </div>
            </div>
            
            <button 
              className="md:hidden"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              data-testid="button-mobile-menu"
            >
              {showMobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-white border-opacity-10">
            <div className="flex flex-col space-y-2">
              {navItems.map((nav) => (
                <Link 
                  key={nav.id} 
                  href={nav.path}
                  onClick={() => setShowMobileMenu(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    location === nav.path 
                      ? 'bg-white bg-opacity-20' 
                      : 'hover:bg-white hover:bg-opacity-10'
                  }`}
                  data-testid={`mobile-nav-${nav.id}`}
                >
                  <nav.icon className="w-4 h-4" />
                  <span>{nav.label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
