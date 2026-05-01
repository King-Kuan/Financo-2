import * as React from "react";
import { 
  LayoutDashboard, 
  ShoppingCart,
  Package,
  FileText, 
  Users,
  BookOpen,
  Wallet,
  Receipt,
  BarChart3,
  Settings,
  Menu,
  ChevronRight,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { NAVIGATION_ITEMS } from "@/constants";
import { motion, AnimatePresence } from "motion/react";
import { NavLink } from "react-router-dom";

export function Sidebar() {
  const { user, business, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  const icons: Record<string, any> = {
    LayoutDashboard,
    ShoppingCart,
    Package,
    FileText,
    Users,
    BookOpen,
    Wallet,
    Receipt,
    BarChart3,
    Settings,
    LogOut
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 80 : 260 }}
      className="h-screen bg-ledger-900 text-slate-400 flex flex-col border-r border-ledger-800 transition-all duration-300 ease-in-out sticky top-0 z-50 shadow-2xl"
    >
      <div className="p-6 pb-2 flex items-center justify-between">
        <AnimatePresence mode="wait">
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-financo-green flex items-center justify-center text-white font-bold text-lg font-display shadow-lg shadow-financo-green/20">
                F
              </div>
              <div className="flex flex-col">
                <span className="text-white font-serif font-bold text-lg leading-none tracking-tight">Financo</span>
                <span className="text-[9px] text-slate-500 font-mono uppercase tracking-widest mt-1">THE PALACE TECH HOUSE</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-slate-500 hover:text-white hover:bg-ledger-800"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {!isCollapsed && (
        <div className="px-4 py-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-3">
            <p className="text-xs font-bold text-white truncate">{business?.name || 'My Business'}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="px-1.5 py-0.5 rounded bg-financo-green/20 text-financo-green border border-financo-green/30 text-[9px] font-mono tracking-wider uppercase font-bold">
                {business?.planId || 'Growth'}
              </span>
              <span className="text-[10px] text-slate-500">· {user?.role || 'User'}</span>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto no-scrollbar py-2">
        {NAVIGATION_ITEMS.map((item) => {
          const Icon = icons[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative",
                isActive 
                  ? "bg-financo-green/10 text-financo-green" 
                  : "hover:bg-ledger-800 hover:text-slate-200"
              )}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.div 
                      layoutId="active-indicator"
                      className="absolute left-0 w-1 h-5 bg-financo-green rounded-r-full"
                    />
                  )}
                  <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-financo-green" : "group-hover:text-slate-300")} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-ledger-800 space-y-2">
        <div className={cn("flex items-center gap-3 overflow-hidden", isCollapsed ? "justify-center" : "px-2")}>
          <div className="w-8 h-8 rounded-full bg-ledger-800 border border-ledger-700 flex items-center justify-center text-xs font-bold text-white shrink-0 uppercase">
            {user?.name?.[0] || user?.displayName?.[0] || 'U'}
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{user?.name || user?.displayName || 'User'}</p>
              <p className="text-[10px] text-slate-500 truncate capitalize">{user?.role || 'Guest'}</p>
            </div>
          )}
        </div>
        
        {!isCollapsed && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={logout}
            className="w-full justify-start text-xs text-slate-500 hover:text-red-400 hover:bg-red-400/10 gap-2 h-8"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </Button>
        )}
      </div>
    </motion.aside>
  );
}
