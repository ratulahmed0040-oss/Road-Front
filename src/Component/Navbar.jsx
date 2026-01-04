import { AlertTriangle, Bell, Home, Map, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "/", icon: Home },
    { name: "Road Analysis", to: "/roadanalysis", icon: Search },
    { name: "Risk Zones", to: "/rishzone", icon: Map },
    { name: "Live Alerts", to: "/live-alerts", icon: Bell },
    // { name: "Dashboard", to: "/dashboard", icon: Activity },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 cursor-pointer">
            <div className="flex items-center justify-center w-10 h-10 bg-red-600 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900">
                SafeDrive AI
              </span>
              <span className="text-xs text-red-600 font-medium">
                Real-Time Road Safety
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.to}
                  className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group cursor-pointer relative"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name === "Live Alerts" && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                  )}
                  <Icon className="h-4 w-4 mr-2 group-hover:text-red-600" />
                  {item.name}
                </Link>
              );
            })}

            {/* Notification Badge for Live Alerts */}
            <div className="flex items-center space-x-2 ml-4 pl-4">
              <div className="relative">
                <div className="flex items-center px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white text-sm font-medium rounded-lg shadow-lg">
                  <Bell className="h-4 w-4 mr-2 animate-pulse" />
                  <div className="flex flex-col">
                    <span className="font-bold">Live Alerts</span>
                    <span className="text-xs opacity-90">Active Now</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <div className="relative">
              <div className="flex items-center px-3 py-2 bg-red-600 text-white text-xs font-medium rounded-lg">
                <Bell className="h-4 w-4 mr-1" />
                <span className="font-bold">Live</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.to}
                    className="flex items-center px-3 py-3 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 group"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name === "Live Alerts" && (
                      <span className="relative mr-2">
                        <span className="animate-ping absolute -top-1 -right-1 inline-flex h-2 w-2 rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                      </span>
                    )}
                    <Icon className="h-5 w-5 mr-3 group-hover:text-red-600" />
                    {item.name}
                  </Link>
                );
              })}

              {/* Live Alerts Status for Mobile */}
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex items-center justify-between px-3 py-3 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200">
                  <div className="flex items-center">
                    <Bell className="h-5 w-5 text-red-600 mr-3 animate-pulse" />
                    <div className="flex flex-col">
                      <span className="font-bold text-red-700">
                        Live Alerts Active
                      </span>
                      <span className="text-sm text-red-600">
                        12 active incidents
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-red-500 animate-ping mr-1"></div>
                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
