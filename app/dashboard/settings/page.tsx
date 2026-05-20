'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { DashboardHeader } from '@/components/dashboard-header';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authService, User } from '@/lib/auth';
import { Bell, Lock, Eye, LogOut } from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const { data: userData } = useSWR('user', () => authService.getProfile());

  useEffect(() => {
    if (userData) setUser(userData);
  }, [userData]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <DashboardHeader user={user} onMenuToggle={setSidebarOpen} />

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-white mb-8">Settings</h2>

          {/* Account Settings */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Lock className="w-5 h-5" />
              Account Information
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Username
                </label>
                <Input
                  value={user?.username || ''}
                  disabled
                  className="bg-slate-700/50 border-slate-600 text-slate-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Email
                </label>
                <Input
                  value={user?.email || ''}
                  disabled
                  className="bg-slate-700/50 border-slate-600 text-slate-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Password
                </label>
                <Button className="w-full border-slate-600 text-slate-300 hover:bg-slate-700/50">
                  Change Password
                </Button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div>
                  <p className="font-medium text-white">Task Reminders</p>
                  <p className="text-sm text-slate-400">Get notified about upcoming tasks</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="w-5 h-5 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div>
                  <p className="font-medium text-white">Daily Digest</p>
                  <p className="text-sm text-slate-400">Get a summary of your daily progress</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer" />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div>
                  <p className="font-medium text-white">XP Notifications</p>
                  <p className="text-sm text-slate-400">Notify when you earn XP</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Display Settings */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Eye className="w-5 h-5" />
              Display
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                <div>
                  <p className="font-medium text-white">Dark Mode</p>
                  <p className="text-sm text-slate-400">Use dark theme (Recommended)</p>
                </div>
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={(e) => setDarkMode(e.target.checked)}
                  className="w-5 h-5 cursor-pointer"
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-200 mb-2">
                  Language
                </label>
                <select className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-red-900/20 border border-red-700/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-red-400 mb-6">Danger Zone</h3>

            <div className="space-y-3">
              <Button
                onClick={handleLogout}
                className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-700/50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
              </Button>

              <Button
                variant="destructive"
                className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-700/50"
              >
                Delete Account
              </Button>
            </div>

            <p className="text-xs text-slate-400 mt-4">
              Be careful! Deleting your account is permanent and cannot be undone.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
