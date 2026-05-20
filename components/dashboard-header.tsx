'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Zap, LogOut, Settings, Menu, X } from 'lucide-react';
import { authService, User } from '@/lib/auth';

interface DashboardHeaderProps {
  user?: User;
  onMenuToggle?: (open: boolean) => void;
}

export function DashboardHeader({ user, onMenuToggle }: DashboardHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  const toggleMenu = (open: boolean) => {
    setMobileMenuOpen(open);
    onMenuToggle?.(open);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white hidden sm:block">TaskFlow</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {user && (
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <div className="flex flex-col">
                <p className="text-sm font-medium text-white">{user.username}</p>
                <p className="text-xs text-slate-400">Level {user.level || 1}</p>
              </div>
              {user.avatar && (
                <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full" />
              )}
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-white"
          >
            <Settings className="w-5 h-5" />
          </Button>

          <Button
            onClick={handleLogout}
            variant="destructive"
            className="bg-red-600/20 hover:bg-red-600/30 text-red-400"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-slate-400 hover:text-white"
          onClick={() => toggleMenu(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-700/50 bg-slate-800/50 p-4 space-y-3">
          {user && (
            <div className="flex items-center gap-3 px-4 py-2 bg-slate-700/50 rounded-lg">
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{user.username}</p>
                <p className="text-xs text-slate-400">Level {user.level || 1}</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            className="w-full justify-start text-slate-400 hover:text-white"
          >
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button
            onClick={handleLogout}
            variant="destructive"
            className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      )}
    </header>
  );
}
