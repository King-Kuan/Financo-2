import * as React from "react";
import { Sidebar } from "./Sidebar";
import { Search, Bell, HelpCircle, Sun, Moon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

interface RootLayoutProps {
  children: React.ReactNode;
}

export function RootLayout({ children }: RootLayoutProps) {
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-ledger-950 transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-white dark:bg-ledger-900 border-slate-200 dark:border-ledger-800 flex items-center justify-between px-8 sticky top-0 z-40 transition-colors">
          <div className="flex flex-col">
            <h2 className="text-lg font-serif font-bold text-slate-900 dark:text-white leading-tight">Dashboard</h2>
            <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">THU, 30 APRIL 2026</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-ledger-800 border border-slate-200 dark:border-ledger-700 rounded-lg px-3 py-1.5 w-64 transition-all focus-within:ring-2 focus-within:ring-financo-green/20 focus-within:border-financo-green">
              <Search className="w-4 h-4 text-slate-400" />
              <input 
                placeholder="Search products, invoices..." 
                className="bg-transparent border-none outline-none text-sm text-slate-900 dark:text-slate-100 w-full placeholder:text-slate-400"
              />
            </div>

            <div className="flex items-center gap-1 border-x border-slate-200 dark:border-ledger-800 px-2 h-8">
              <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-500 hover:text-slate-900 dark:hover:text-white">
                <HelpCircle className="w-4 h-4" />
              </Button>
              <div className="relative">
                <Button variant="ghost" size="icon" className="h-9 w-9 text-slate-500 hover:text-slate-900 dark:hover:text-white">
                  <Bell className="w-4 h-4" />
                </Button>
                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-financo-red rounded-full border border-white dark:border-ledger-900" />
              </div>
            </div>

            <Button 
              onClick={toggleTheme}
              className="bg-ledger-900 dark:bg-white text-white dark:text-ledger-900 hover:bg-ledger-800 dark:hover:bg-slate-100 rounded-lg h-9 px-4 text-xs font-bold transition-all flex items-center gap-2"
            >
              {theme === 'light' ? <><Moon className="w-3 h-3" /> Dark</> : <><Sun className="w-3 h-3" /> Light</>}
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 max-w-7xl mx-auto w-full"
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
