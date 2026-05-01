import * as React from "react";
import { TaskCard } from "./TaskCard";
import { Task } from "@/types";
import { MoreHorizontal, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_TASKS: Task[] = [
  {
    id: 't1',
    projectId: 'p1',
    title: 'Initialize cloud database architecture',
    description: '',
    status: 'todo',
    priority: 'high' as any,
    createdAt: '',
    tags: ['infra', 'db'],
  },
  {
    id: 't2',
    projectId: 'p1',
    title: 'Security audit on API gateways',
    description: '',
    status: 'in_progress',
    priority: 'urgent' as any,
    createdAt: '',
    tags: ['security'],
  },
  {
    id: 't3',
    projectId: 'p1',
    title: 'Migrate legacy bucket storage',
    description: '',
    status: 'done',
    priority: 'medium' as any,
    createdAt: '',
    tags: ['storage'],
  },
  {
    id: 't4',
    projectId: 'p1',
    title: 'Webhook testing for deployment pipeline',
    description: '',
    status: 'todo',
    priority: 'low' as any,
    createdAt: '',
    tags: ['devops'],
  }
];

export function ProjectBoard() {
  const columns = [
    { title: 'Backlog', id: 'backlog', tasks: MOCK_TASKS.filter(t => t.status === 'backlog') },
    { title: 'To Do', id: 'todo', tasks: MOCK_TASKS.filter(t => t.status === 'todo') },
    { title: 'In Progress', id: 'in_progress', tasks: MOCK_TASKS.filter(t => t.status === 'in_progress') },
    { title: 'Done', id: 'done', tasks: MOCK_TASKS.filter(t => t.status === 'done') },
  ];

  return (
    <div className="flex gap-6 overflow-x-auto pb-4 -mx-8 px-8 no-scrollbar">
      {columns.map((column) => (
        <div key={column.id} className="min-w-[300px] w-full max-w-[350px] flex flex-col">
          <div className="flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 text-sm">{column.title}</h3>
              <span className="text-[10px] font-bold bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full">
                {column.tasks.length}
              </span>
            </div>
            <div className="flex items-center">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                <Plus className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 space-y-4 min-h-[500px] bg-slate-100/50 rounded-xl p-3 border border-slate-200/60 dashed">
            {column.tasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
            <Button variant="ghost" className="w-full justify-start text-xs text-slate-500 gap-2 hover:bg-slate-200/50 h-9">
              <Plus className="w-3 h-3" /> Add task
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
