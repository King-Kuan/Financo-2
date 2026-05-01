import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Task, TaskPriority } from "@/types";
import { Clock, MessageSquare, Paperclip } from "lucide-react";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const getPriorityColor = (priority: TaskPriority) => {
    switch (priority) {
      case TaskPriority.LOW: return 'bg-slate-100 text-slate-600';
      case TaskPriority.MEDIUM: return 'bg-blue-100 text-blue-600';
      case TaskPriority.HIGH: return 'bg-orange-100 text-orange-600';
      case TaskPriority.URGENT: return 'bg-red-100 text-red-600';
    }
  };

  return (
    <Card className="border-slate-200/60 shadow-sm hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing group">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <Badge variant="secondary" className={`text-[10px] font-bold px-2 py-0 h-5 border-none uppercase ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </Badge>
          <div className="flex -space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-5 h-5 rounded-full border border-white bg-slate-200" />
          </div>
        </div>
        
        <h4 className="text-sm font-semibold text-slate-900 leading-snug mb-2 mb-2 line-clamp-2">
          {task.title}
        </h4>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {task.tags.map(tag => (
            <span key={tag} className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-medium">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-slate-400">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              <span className="text-[10px]">3</span>
            </div>
            <div className="flex items-center gap-1">
              <Paperclip className="w-3 h-3" />
              <span className="text-[10px]">1</span>
            </div>
          </div>
          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-orange-500/80">
              <Clock className="w-3 h-3" />
              <span className="text-[10px] font-medium">Oct 24</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
