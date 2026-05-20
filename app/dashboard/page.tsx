'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { DashboardHeader } from '@/components/dashboard-header';
import { Sidebar } from '@/components/sidebar';
import { TaskCard } from '@/components/task-card';
import { TaskModal } from '@/components/task-modal';
import { Button } from '@/components/ui/button';
import { Plus, Filter, Zap } from 'lucide-react';
import { authService, User } from '@/lib/auth';
import api, { Task, Category } from '@/lib/api';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  const { data: userData } = useSWR('user', async () => {
    return await authService.getProfile();
  });

  useEffect(() => {
    if (userData) {
      setUser(userData);
    }
  }, [userData]);

  const { data: tasksData, mutate: mutateTasks } = useSWR(
    'tasks',
    () => api.getTasks()
  );
  const { data: categoriesData } = useSWR('categories', () => api.getCategories());

  // ✅ Tuzatilgan: results yoki to'g'ridan-to'g'ri array
  const tasks: Task[] = tasksData?.results || tasksData || [];
  const categories: Category[] = categoriesData?.results || categoriesData || [];

  const filteredTasks = tasks.filter(
    (t: Task) =>
      filter === 'all' ||
      (filter === 'pending' && t.status !== 'DONE') ||
      (filter === 'completed' && t.status === 'DONE')
  );

  const handleCreateTask = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const handleSaveTask = async (task: Partial<Task>) => {
    try {
      if (task.id) {
        await api.updateTask(task.id, task);
      } else {
        await api.createTask(task);
      }
      mutateTasks();
    } catch (error) {
      console.error('Failed to save task:', error);
    }
  };

  const handleToggleTask = async (taskId: number, completed: boolean) => {
    try {
      await api.updateTask(taskId, {
        status: completed ? 'DONE' : 'IN_PROGRESS',
      });
      mutateTasks();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await api.deleteTask(taskId);
        mutateTasks();
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  const completedCount = tasks.filter((t: Task) => t.status === 'DONE').length;
  const totalXP = user?.total_xp || 0;

  return (
    <div className="min-h-screen bg-slate-950">
      <DashboardHeader user={user} onMenuToggle={setSidebarOpen} />

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <div className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Total XP</p>
                    <p className="text-3xl font-bold text-white mt-1">{totalXP}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-600/30 to-amber-400/30 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-amber-400" />
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Level</p>
                    <p className="text-3xl font-bold text-white mt-1">{user?.level || 1}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/30 to-blue-400/30 flex items-center justify-center">
                    <span className="text-2xl">⚡</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Completed</p>
                    <p className="text-3xl font-bold text-white mt-1">
                      {completedCount}/{tasks.length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-600/30 to-green-400/30 flex items-center justify-center">
                    <span className="text-2xl">✓</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Your Tasks</h2>
                <p className="text-slate-400 text-sm mt-1">
                  {completedCount} of {tasks.length} completed
                </p>
              </div>
              <div className="flex gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 sm:flex-none border-slate-600 text-slate-300 hover:bg-slate-800/50"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button
                  onClick={handleCreateTask}
                  className="flex-1 sm:flex-none bg-gradient-to-r from-blue-600 to-cyan-400 hover:from-blue-700 hover:to-cyan-500"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Task
                </Button>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mb-6">
            {(['all', 'pending', 'completed'] as const).map((f) => (
              <Button
                key={f}
                variant={filter === f ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(f)}
                className={
                  filter === f
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'border-slate-600 text-slate-400 hover:text-white'
                }
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </Button>
            ))}
          </div>

          <div className="space-y-3">
            {!tasksData ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-slate-500 animate-spin" />
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-700 rounded-lg">
                <p className="text-slate-400">
                  {filter === 'all'
                    ? 'No tasks yet. Create one to get started!'
                    : `No ${filter} tasks.`}
                </p>
              </div>
            ) : (
              filteredTasks.map((task: Task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onEdit={(t) => {
                    setSelectedTask(t);
                    setModalOpen(true);
                  }}
                  onDelete={handleDeleteTask}
                />
              ))
            )}
          </div>
        </main>
      </div>

      <TaskModal
        open={modalOpen}
        task={selectedTask}
        categories={categories}
        onSave={handleSaveTask}
        onClose={() => {
          setModalOpen(false);
          setSelectedTask(null);
        }}
      />
    </div>
  );
}