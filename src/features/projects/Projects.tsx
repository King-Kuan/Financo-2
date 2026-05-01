import * as React from "react";
import { ProjectBoard } from "./components/ProjectBoard";
import { Button } from "@/components/ui/button";
import { List, LayoutGrid, Calendar, Kanban, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Projects() {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Projects Workspace</h1>
          <p className="text-slate-500 mt-2">Manage your software initiatives from backlog to deployment.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input className="pl-9 h-10 w-64 bg-white" placeholder="Search tasks..." />
          </div>
          <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2 h-10">
            <Plus className="w-4 h-4" /> New Project
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-slate-200">
        <Tabs defaultValue="board" className="w-auto">
          <TabsList className="bg-transparent border-none p-0 h-auto gap-8">
            <TabsTrigger value="list" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent px-0 pb-3 gap-2">
              <List className="w-4 h-4" /> List
            </TabsTrigger>
            <TabsTrigger value="board" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent px-0 pb-3 gap-2">
              <Kanban className="w-4 h-4" /> Board
            </TabsTrigger>
            <TabsTrigger value="timeline" className="rounded-none border-b-2 border-transparent data-[state=active]:border-indigo-600 data-[state=active]:bg-transparent px-0 pb-3 gap-2">
              <Calendar className="w-4 h-4" /> Timeline
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="flex-1 min-h-0">
        <ProjectBoard />
      </div>
    </div>
  );
}
