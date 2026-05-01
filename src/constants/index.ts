export const APP_CONFIG = {
  name: 'Nexus Enterprise OS',
  version: '1.0.0',
  apiEndpoint: '/api',
  sidebarWidth: 280,
  features: {
    dashboard: true,
    crm: true,
    projects: true,
    analytics: true,
    docs: true,
    settings: true,
  },
};

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: '/' },
  { id: 'sales', label: 'Sales / POS', icon: 'ShoppingCart', path: '/sales' },
  { id: 'inventory', label: 'Inventory', icon: 'Package', path: '/inventory' },
  { id: 'invoices', label: 'Invoices', icon: 'FileText', path: '/invoices' },
  { id: 'clients', label: 'Clients', icon: 'Users', path: '/clients' },
  { id: 'ledger', label: 'Ledger', icon: 'BookOpen', path: '/ledger' },
  { id: 'cashbank', label: 'Cash & Bank', icon: 'Wallet', path: '/cashbank' },
  { id: 'bills', label: 'Bills & Vendors', icon: 'Receipt', path: '/bills' },
  { id: 'reports', label: 'Reports', icon: 'BarChart3', path: '/reports' },
  { id: 'settings', label: 'Settings', icon: 'Settings', path: '/settings' },
];
