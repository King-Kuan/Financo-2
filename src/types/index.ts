/**
 * Core types for the Nexus Enterprise OS
 */

export enum ProjectStatus {
  PLANNING = 'planning',
  IN_PROGRESS = 'in_progress',
  REVIEW = 'review',
  COMPLETED = 'completed',
  ON_HOLD = 'on_hold',
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'member' | 'viewer';
};

export type Project = {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  ownerId: string;
  teamIds: string[];
  createdAt: string;
  updatedAt: string;
  progress: number;
};

export type Task = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'done' | 'backlog';
  priority: TaskPriority;
  assigneeId?: string;
  dueDate?: string;
  createdAt: string;
  tags: string[];
};

export type Lead = {
  id: string;
  company: string;
  contactName: string;
  email: string;
  value: number;
  status: 'new' | 'contacted' | 'negotiating' | 'won' | 'lost';
  lastInteraction: string;
};

export type AnalyticsModule = {
  id: string;
  title: string;
  type: 'line' | 'bar' | 'pie' | 'metric';
  data: any[];
};
