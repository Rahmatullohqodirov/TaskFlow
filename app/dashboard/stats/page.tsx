'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { DashboardHeader } from '@/components/dashboard-header';
import { Sidebar } from '@/components/sidebar';
import { authService, User } from '@/lib/auth';
import api from '@/lib/api';
import { TrendingUp, Award, Zap, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StatsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const { data: userData } = useSWR('user', () => authService.getProfile());
  const { data: xpHistoryData } = useSWR('xp-history', () => api.getXPHistory());

  useEffect(() => {
    if (userData) setUser(userData);
  }, [userData]);

  const xpHistory = xpHistoryData?.results || [];

  // Prepare chart data
  const chartData = xpHistory
    .slice()
    .reverse()
    .slice(0, 30)
    .map((item: any) => ({
      date: new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      xp: item.points,
    }));

  const totalXP = user?.total_xp || 0;
  const dailyAverage = xpHistory.length > 0 ? Math.round(totalXP / xpHistory.length) : 0;
  const level = user?.level || 1;

  return (
    <div className="min-h-screen bg-slate-950">
      <DashboardHeader user={user} onMenuToggle={setSidebarOpen} />

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-white mb-8">Statistics & Progress</h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-medium">TOTAL XP</p>
                  <p className="text-3xl font-bold text-white mt-2">{totalXP}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/30 to-amber-400/30 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-amber-400" />
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-medium">LEVEL</p>
                  <p className="text-3xl font-bold text-white mt-2">{level}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/30 to-blue-400/30 flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-400" />
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-medium">DAILY AVG</p>
                  <p className="text-3xl font-bold text-white mt-2">{dailyAverage}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-600/30 to-green-400/30 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-medium">ACTIVITIES</p>
                  <p className="text-3xl font-bold text-white mt-2">{xpHistory.length}</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-600/30 to-cyan-400/30 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-6">XP Progress</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#f1f5f9' }}
                />
                <Line
                  type="monotone"
                  dataKey="xp"
                  stroke="#60a5fa"
                  dot={{ fill: '#60a5fa', r: 4 }}
                  activeDot={{ r: 6 }}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {xpHistory.length === 0 ? (
                <p className="text-slate-400 text-center py-8">No activities yet</p>
              ) : (
                xpHistory.slice(0, 10).map((item: any, index: number) => (
                  <div
                    key={index}
                    className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 flex items-center justify-between"
                  >
                    <div>
                      <p className="text-white font-medium">{item.reason}</p>
                      <p className="text-slate-400 text-xs">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-amber-400 font-bold">+{item.points}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
