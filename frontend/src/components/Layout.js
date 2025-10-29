import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Package, Route, Truck, Map, BarChart3, Users, Menu, X, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const Layout = ({ children, user, onLogout }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { icon: BarChart3, label: 'Dashboard', to: '/', testid: 'nav-dashboard' },
    { icon: Package, label: 'Orders', to: '/orders', testid: 'nav-orders' },
    { icon: Route, label: 'Route Plan', to: '/routes', testid: 'nav-routes' },
    { icon: Truck, label: 'Carriers', to: '/carriers', testid: 'nav-carriers' },
    { icon: Map, label: 'Tracking', to: '/tracking', testid: 'nav-tracking' },
    { icon: BarChart3, label: 'Analytics', to: '/analytics', testid: 'nav-analytics' },
    { icon: Users, label: 'Customers', to: '/customers', testid: 'nav-customers' },
  ];

  const isActive = (path) => location.pathname === path;

  const NavLink = ({ item, onClick }) => (
    <Link
      to={item.to}
      data-testid={item.testid}
      onClick={onClick}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
        isActive(item.to)
          ? 'bg-[hsl(var(--brand))] text-white'
          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
      }`}
    >
      <item.icon className="w-5 h-5" />
      <span className="font-['Karla'] font-medium">{item.label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-[hsl(var(--bg))] text-[hsl(var(--fg))]">
      {/* Top Bar */}
      <header className="h-14 border-b border-slate-200 dark:border-slate-700 flex items-center px-4 gap-4 sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="sm" data-testid="mobile-menu-button">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <div className="p-4 border-b">
              <h2 className="font-['Space_Grotesk'] font-bold text-xl">TransitOps</h2>
            </div>
            <nav className="p-3 space-y-2">
              {navItems.map((item) => (
                <NavLink key={item.to} item={item} onClick={() => setMobileMenuOpen(false)} />
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        <h1 className="font-['Space_Grotesk'] font-bold text-xl hidden lg:block">TransitOps TMS</h1>
        <div className="flex-1" />
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-600 dark:text-slate-400 hidden sm:inline">
            {user?.username}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={onLogout}
            data-testid="logout-button"
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 border-r border-slate-200 dark:border-slate-700 h-[calc(100vh-56px)] sticky top-14 overflow-y-auto p-3">
          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink key={item.to} item={item} />
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
