'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { DashboardHeader } from '@/components/dashboard-header';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { authService, User } from '@/lib/auth';
import api from '@/lib/api';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<Date | null>(null);

  useEffect(() => {
    setCurrentMonth(new Date());
  }, []);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const { data: userData } = useSWR('user', () => authService.getProfile());
  const { data: eventsData } = useSWR('calendar-events', () => api.getCalendarEvents());
  const { data: tasksData } = useSWR('tasks', () => api.getTasks());

  useEffect(() => {
    if (userData) setUser(userData);
  }, [userData]);

  const events = eventsData?.results || eventsData || [];
  const tasks = tasksData?.results || tasksData || [];

  const monthName = currentMonth
    ? currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })
    : '';

  const firstDay = currentMonth
    ? new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1)
    : null;
  const lastDay = currentMonth
    ? new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0)
    : null;
  const daysInMonth = lastDay ? lastDay.getDate() : 0;
  const startingDayOfWeek = firstDay ? firstDay.getDay() : 0;

  const days: (number | null)[] = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const getEventsForDay = (day: number | null) => {
    if (!day || !currentMonth) return [];
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      .toISOString()
      .split('T')[0];
    return (events as any[]).filter((e: any) => e.date === date || e.start_date === date);
  };

  const getTasksForDay = (day: number | null) => {
    if (!day || !currentMonth) return [];
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
      .toISOString()
      .split('T')[0];
    return (tasks as any[]).filter((t: any) => t.due_date?.includes(date));
  };

  const previousMonth = () => {
    if (!currentMonth) return;
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    if (!currentMonth) return;
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  if (!currentMonth) return null;

  return (
    <div className="min-h-screen bg-slate-950">
      <DashboardHeader user={user} onMenuToggle={setSidebarOpen} />

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-white mb-8">Calendar</h2>

          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">{monthName}</h3>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={previousMonth}
                  className="border-slate-600"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={nextMonth}
                  className="border-slate-600"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div
                  key={day}
                  className="text-center text-slate-400 text-sm font-semibold p-2"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {days.map((day, index) => {
                const dayEvents = getEventsForDay(day);
                const dayTasks = getTasksForDay(day);

                return (
                  <div
                    key={index}
                    className={`min-h-24 p-2 rounded-lg border ${
                      day === null
                        ? 'bg-slate-900/20 border-transparent'
                        : 'bg-slate-700/30 border-slate-600/50 hover:border-slate-500'
                    }`}
                  >
                    {day !== null && (
                      <>
                        <div className="text-sm font-semibold text-white mb-1">{day}</div>
                        <div className="space-y-1 text-xs">
                          {dayEvents.map((event: any, i: number) => (
                            <div
                              key={i}
                              className="bg-blue-500/30 text-blue-200 px-2 py-1 rounded truncate"
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayTasks.map((task: any, i: number) => (
                            <div
                              key={`task-${i}`}
                              className="bg-green-500/30 text-green-200 px-2 py-1 rounded truncate"
                            >
                              {task.title}
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}