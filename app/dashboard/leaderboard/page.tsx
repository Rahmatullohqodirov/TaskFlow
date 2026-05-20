'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { DashboardHeader } from '@/components/dashboard-header';
import { Sidebar } from '@/components/sidebar';
import { authService, User } from '@/lib/auth';
import api from '@/lib/api';
import { Trophy, Medal, Flame } from 'lucide-react';

export default function LeaderboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const { data: userData } = useSWR('user', () => authService.getProfile());
  const { data: usersData } = useSWR('all-users', () => api.getCategories()); // Placeholder

  useEffect(() => {
    if (userData) setUser(userData);
  }, [userData]);

  // Mock leaderboard data
  const leaderboard = [
    { id: 1, username: 'ProTasker', level: 15, xp: 5200, streak: 45 },
    { id: 2, username: 'TaskMaster', level: 14, xp: 4850, streak: 38 },
    { id: 3, username: 'ProductivityKing', level: 13, xp: 4200, streak: 32 },
    { id: 4, username: 'GoalGetter', level: 12, xp: 3900, streak: 28 },
    { id: 5, username: 'FocusFinder', level: 11, xp: 3500, streak: 25 },
  ];

  const getMedalIcon = (position: number) => {
    if (position === 1) return <Trophy className="w-5 h-5 text-yellow-400" />;
    if (position === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (position === 3) return <Medal className="w-5 h-5 text-orange-400" />;
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <DashboardHeader user={user} onMenuToggle={setSidebarOpen} />

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-white mb-8">Leaderboard</h2>

          {/* Your Rank Card */}
          <div className="bg-gradient-to-r from-blue-600/30 to-cyan-400/30 border border-blue-500/50 rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-sm">Your Current Rank</p>
                <h3 className="text-2xl font-bold text-white mt-1">#{15}</h3>
              </div>
              <div className="text-right">
                <p className="text-slate-300 text-sm">Total XP</p>
                <p className="text-2xl font-bold text-white mt-1">{user?.total_xp || 0}</p>
              </div>
            </div>
          </div>

          {/* Leaderboard Table */}
          <div className="space-y-2">
            {leaderboard.map((entry, index) => (
              <div
                key={entry.id}
                className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 flex items-center gap-4 hover:border-slate-600/50 transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-700/50 flex items-center justify-center flex-shrink-0">
                  {getMedalIcon(index + 1) || (
                    <span className="text-lg font-bold text-slate-400">#{index + 1}</span>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-white">{entry.username}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                    <span>Level {entry.level}</span>
                    <span className="flex items-center gap-1">
                      <Flame className="w-3 h-3 text-orange-400" />
                      {entry.streak} day streak
                    </span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-semibold text-amber-400">{entry.xp} XP</p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <p className="text-slate-400 text-sm">Total Players</p>
              <p className="text-3xl font-bold text-white mt-2">1,234</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <p className="text-slate-400 text-sm">Your Percentile</p>
              <p className="text-3xl font-bold text-white mt-2">Top 5%</p>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <p className="text-slate-400 text-sm">Time to Next Level</p>
              <p className="text-3xl font-bold text-white mt-2">2,400 XP</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
