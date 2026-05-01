import * as React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { RootLayout } from "@/components/layout/RootLayout";
import Dashboard from "@/features/dashboard/Dashboard";
import Sales from "@/features/sales/Sales";
import Inventory from "@/features/inventory/Inventory";
import Invoices from "@/features/invoices/Invoices";
import Clients from "@/features/crm/CRM";
import Ledger from "@/features/ledger/Ledger";
import CashBank from "@/features/finance/CashBank";
import Bills from "@/features/finance/Bills";
import Analytics from "@/features/analytics/Analytics";
import Docs from "@/features/docs/Docs";
import Settings from "@/features/settings/Settings";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthScreen } from "@/features/auth/AuthScreen";
import { BusinessRegistration } from "@/features/auth/BusinessRegistration";
import { PendingApproval } from "@/features/auth/PendingApproval";
import SuperAdminDashboard from "@/features/admin/SuperAdminDashboard";

function AppContent() {
  const { user, loading, businessStatus, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-financo-green"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  if (isAdmin) {
    return <SuperAdminDashboard />;
  }

  if (user && !user.bizId) {
    return <BusinessRegistration />;
  }

  if (businessStatus === 'pending') {
    return <PendingApproval />;
  }

  if (businessStatus === 'suspended' || businessStatus === 'rejected') {
    return <PendingApproval status={businessStatus} />;
  }

  return (
    <RootLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/ledger" element={<Ledger />} />
        <Route path="/cashbank" element={<CashBank />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/reports" element={<Analytics />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </RootLayout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <AppContent />
            <Toaster />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
