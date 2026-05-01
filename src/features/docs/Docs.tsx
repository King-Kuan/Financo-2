import * as React from "react";
import { DocSidebar } from "./components/DocSidebar";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Docs() {
  return (
    <div className="flex bg-white rounded-2xl border border-slate-200 overflow-hidden h-[calc(100vh-12rem)]">
      <DocSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <ScrollArea className="flex-1">
          <div className="max-w-4xl mx-auto px-16 py-20 animate-in fade-in duration-700">
            <h1 className="text-4xl font-bold text-slate-900 mb-8">Technical Stack Overview</h1>
            <div className="prose prose-slate max-w-none">
              <p className="text-xl text-slate-600 leading-relaxed mb-6">
                Nexus Enterprise OS is built using a modern, high-performance tech stack designed for scalability 
                and rapid feature iteration. This document outlines our architectural choices and the reasoning 
                behind each layer of the application.
              </p>
              
              <h2 className="text-2xl font-bold text-slate-800 mt-12 mb-4">Core Framework</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We utilize **React 18** with **Vite** for optimized development cycles and production performance. 
                Vite allows us to maintain a large file count (100+) without sacrificing horizontal scaling of the 
                development environment.
              </p>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 my-8">
                <h3 className="font-bold text-slate-800 mb-2">Architectural Highlights:</h3>
                <ul className="space-y-2 text-slate-600 list-disc pl-5">
                  <li>Modular Feature Architecture (Domain Driven)</li>
                  <li>Atomic Component Design with shadcn/ui</li>
                  <li>State Management via Zustand Stores</li>
                  <li>Responsive layouts using Tailwind CSS Grid/Flex</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-slate-800 mt-12 mb-4">Service Layer</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                All external communications are handled by asynchronous service modules located in the 
                `src/services` directory. This ensures that UI components remain decoupled from API implementations.
              </p>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
