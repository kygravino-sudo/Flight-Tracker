import { Plane, Search, Bell, User } from "lucide-react";
import { motion } from "motion/react";

interface BottomNavigationProps {
  activeTab: "flights" | "search" | "alerts" | "profile";
  onTabChange: (tab: "flights" | "search" | "alerts" | "profile") => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "flights" as const, icon: Plane, label: "Flights" },
    { id: "search" as const, icon: Search, label: "Search" },
    { id: "alerts" as const, icon: Bell, label: "Alerts" },
    { id: "profile" as const, icon: User, label: "Profile" },
  ];

  return (
    <nav 
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 safe-area-inset-bottom"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-around h-16 sm:h-20 max-w-7xl mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <motion.button
              key={tab.id}
              whileTap={{ scale: 0.9 }}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full min-w-[60px] sm:min-w-[80px] transition-colors ${
                isActive ? "text-blue-600" : "text-gray-600"
              }`}
              aria-label={tab.label}
              aria-current={isActive ? "page" : undefined}
            >
              <div className="relative">
                <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${isActive ? "stroke-[2.5]" : "stroke-2"}`} />
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </div>
              <span className={`text-xs sm:text-sm mt-1 ${isActive ? "font-semibold" : ""}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
