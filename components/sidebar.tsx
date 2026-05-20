'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  CheckSquare,
  BarChart3,
  Calendar,
  Layers,
  Trophy,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: CheckSquare, label: 'Tasks', href: '/dashboard' },
  { icon: BarChart3, label: 'Stats & XP', href: '/dashboard/stats' },
  { icon: Calendar, label: 'Calendar', href: '/dashboard/calendar' },
  { icon: Layers, label: 'Categories', href: '/dashboard/categories' },
  { icon: Trophy, label: 'Leaderboard', href: '/dashboard/leaderboard' },
  { icon: Settings, label: 'Settings', href: '/dashboard/settings' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed md:static inset-y-0 left-0 w-64 bg-slate-900/95 border-r border-slate-700/50 transition-transform duration-300 z-40',
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <nav className="p-6 space-y-2 mt-20 md:mt-0">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                pathname === item.href
                  ? 'bg-gradient-to-r from-blue-600/30 to-cyan-400/30 text-white border border-blue-500/50'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50">
          <p className="text-xs text-slate-400 mb-2">Tip of the Day</p>
          <p className="text-sm text-slate-300">
            Complete tasks regularly to earn XP and level up!
          </p>
        </div>
      </aside>
    </>
  );
}
