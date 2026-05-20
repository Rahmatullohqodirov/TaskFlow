'use client';

import { Task } from '@/lib/api';
import { CheckCircle2, Trash2, Edit2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: Task;
  onToggle?: (taskId: number, completed: boolean) => void;
  onEdit?: (task: Task) => void;
  onDelete?: (taskId: number) => void;
}

export function TaskCard({ task, onToggle, onEdit, onDelete }: TaskCardProps) {
  const isCompleted = task.status === 'DONE';
  const priorityMap: Record<string, string> = {
    'LOW': 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
    'MEDIUM': 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
    'HIGH': 'bg-red-500/20 text-red-300 border border-red-500/30',
  };
  const priorityColors = priorityMap;

  return (
    <div
      className={cn(
        'group p-4 rounded-lg border transition-all duration-200',
        isCompleted
          ? 'bg-slate-800/30 border-slate-700/30 opacity-60'
          : 'bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50 hover:bg-slate-800/70'
      )}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle?.(task.id, !isCompleted)}
          className="flex-shrink-0 mt-1 transition-transform duration-200 hover:scale-110"
        >
          <CheckCircle2
            className={cn(
              'w-6 h-6',
              isCompleted
                ? 'text-green-500 fill-green-500'
                : 'text-slate-500 hover:text-slate-400'
            )}
          />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={cn(
              'text-sm font-semibold transition-colors duration-200',
              isCompleted
                ? 'text-slate-500 line-through'
                : 'text-white'
            )}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className={cn('text-xs px-2 py-1 rounded', priorityColors[task.priority])}>
              {task.priority}
            </span>

            {task.category_name && (
              <span className="text-xs px-2 py-1 rounded bg-slate-700/50 text-slate-300 border border-slate-600/50">
                {task.category_name}
              </span>
            )}

            {task.xp_reward && (
              <span className="text-xs px-2 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <Zap className="w-3 h-3" />
                +{task.xp_reward}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex-shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <Button
            size="sm"
            variant="ghost"
            className="text-slate-400 hover:text-blue-400"
            onClick={() => onEdit?.(task)}
          >
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-slate-400 hover:text-red-400"
            onClick={() => onDelete?.(task.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
