import { authService } from './auth';

const API_BASE = 'http://localhost:8000/api';

export interface Task {
  id: number;
  title: string;
  description?: string;
  category?: number;
  category_detail?: Category;
  status: 'todo' | 'IN_PROGRESS' | 'DONE';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  due_date?: string;
  xp_reward?: number;
  xp_earned?: number;
  completed?: boolean;
  completed_at?: string;
  is_overdue?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: number;
  name: string;
  color?: string;
  description?: string;
}

export interface XPHistory {
  id: number;
  user?: number;
  task?: number;
  xp_points: number;
  action: string;
  created_at: string;
  updated_at: string;
}

export interface DailyLimit {
  id: number;
  date: string;
  max_tasks: number;
  completed_count: number;
}

export interface CalendarEvent {
  id: number;
  task: number;
  task_title?: string;
  user?: number;
  created_at: string;
  updated_at: string;
}

const client = authService.getClient();

export const api = {
  // Tasks
  getTasks: async (params?: any) => {
    try {
      const { data } = await client.get(`${API_BASE}/tasks/`, { params });
      return data.results || data;
    } catch (error) {
      console.error('[v0] Error fetching tasks:', error);
      throw error;
    }
  },

  createTask: async (task: Partial<Task>) => {
    try {
      const { data } = await client.post(`${API_BASE}/tasks/`, task);
      return data;
    } catch (error) {
      console.error('[v0] Error creating task:', error);
      throw error;
    }
  },

  updateTask: async (id: number, task: Partial<Task>) => {
    try {
      const { data } = await client.patch(`${API_BASE}/tasks/${id}/`, task);
      return data;
    } catch (error) {
      console.error('[v0] Error updating task:', error);
      throw error;
    }
  },

  deleteTask: async (id: number) => {
    try {
      await client.delete(`${API_BASE}/tasks/${id}/`);
    } catch (error) {
      console.error('[v0] Error deleting task:', error);
      throw error;
    }
  },

  // Categories
  getCategories: async () => {
    try {
      const { data } = await client.get(`${API_BASE}/categories/`);
      return data.results || data;
    } catch (error) {
      console.error('[v0] Error fetching categories:', error);
      throw error;
    }
  },

  createCategory: async (category: Partial<Category>) => {
    try {
      const { data } = await client.post(`${API_BASE}/categories/`, category);
      return data;
    } catch (error) {
      console.error('[v0] Error creating category:', error);
      throw error;
    }
  },

  // XP & Stats
  getXPHistory: async () => {
    try {
      const { data } = await client.get(`${API_BASE}/xp/history/`);
      return data.results || data;
    } catch (error) {
      console.error('[v0] Error fetching XP history:', error);
      throw error;
    }
  },

  getXPCalculator: async () => {
    try {
      const { data } = await client.get(`${API_BASE}/xp/calculator/`);
      return data;
    } catch (error) {
      console.error('[v0] Error fetching XP calculator:', error);
      throw error;
    }
  },

  // Daily Limits
  getDailyLimits: async () => {
    try {
      const { data } = await client.get(`${API_BASE}/limits/`);
      return data.results || data;
    } catch (error) {
      console.error('[v0] Error fetching daily limits:', error);
      throw error;
    }
  },

  // Calendar
  getCalendarEvents: async () => {
    try {
      const { data } = await client.get(`${API_BASE}/celendar/`);
      return data.results || data;
    } catch (error) {
      console.error('[v0] Error fetching calendar events:', error);
      throw error;
    }
  },

  createCalendarEvent: async (event: Partial<CalendarEvent>) => {
    try {
      const { data } = await client.post(`${API_BASE}/celendar/`, event);
      return data;
    } catch (error) {
      console.error('[v0] Error creating calendar event:', error);
      throw error;
    }
  },
};

export default api;
