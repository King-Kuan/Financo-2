import * as React from "react";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useProjectStore } from "@/store/useProjectStore";
import { Badge } from "@/components/ui/badge";

export function ProjectSummary() {
  const { projects } = useProjectStore();

  return (
    <Card className="col-span-1 md:col-span-2 border-slate-200">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg font-bold text-slate-900">Active Projects</CardTitle>
        <Badge variant="outline" className="font-normal text-slate-500">
          {projects.length} Total
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                  {project.name}
                </h4>
                <span className="text-sm font-medium text-slate-500">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-1.5" />
              <div className="mt-3 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                      U{i}
                    </div>
                  ))}
                  <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[10px] font-bold text-white">
                    +2
                  </div>
                </div>
                <Badge className="bg-slate-100 text-slate-600 hover:bg-slate-100 border-none capitalize">
                  {project.status.replace('_', ' ')}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
