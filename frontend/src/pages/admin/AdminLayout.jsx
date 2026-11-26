import React from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Layers, 
  CreditCard, 
  MessageSquare, 
  AlertTriangle, 
  ArrowLeft,
  LogOut,
  ShieldCheck,
  Dumbbell
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const adminLinks = [
    { name: 'Dashboard Overview', path: '/admin', icon: LayoutDashboard, end: true },
    { name: 'Products & Supplements', path: '/admin/products', icon: Package },
    { name: 'Orders & Fulfillment', path: '/admin/orders', icon: ShoppingBag },
    { name: 'Product Categories', path: '/admin/categories', icon: Layers },
    { name: 'Membership Plans', path: '/admin/memberships', icon: CreditCard },
    { name: 'Member Enquiries', path: '/admin/enquiries', icon: MessageSquare },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-dark-bg text-iron-white flex flex-col md:flex-row">
      
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-dark-secondary border-r border-dark-border flex-shrink-0 flex flex-col justify-between">
        
        <div>
          {/* Admin Header */}
          <div className="p-6 border-b border-dark-border flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 bg-accent flex items-center justify-center rounded-sm font-black text-dark-bg">
                <Dumbbell className="w-4 h-4 text-dark-bg stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-iron-white leading-tight">
                  IRON<span className="text-accent">ADMIN</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-iron-dim">Operations Desk</span>
              </div>
            </Link>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 md:p-4 flex md:flex-col overflow-x-auto space-x-2 md:space-x-0 md:space-y-1 scrollbar-none">
            {adminLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 md:space-x-3 px-3 md:px-3.5 py-2 md:py-2.5 rounded-sm text-xs font-heading uppercase font-semibold tracking-wider transition-all whitespace-nowrap flex-shrink-0 ${
                      isActive
                        ? 'bg-accent text-white'
                        : 'text-iron-muted hover:text-iron-white hover:bg-dark-card'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-dark-border space-y-2">
          <Link
            to="/"
            className="flex items-center space-x-2 px-3 py-2 text-xs text-iron-dim hover:text-iron-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public Site</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-red-400 hover:bg-dark-card rounded transition-colors text-left"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Admin</span>
          </button>
        </div>

      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 bg-dark-bg overflow-y-auto">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-dark-border px-6 flex items-center justify-between bg-dark-secondary/60 backdrop-blur-sm sticky top-0 z-30">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="text-xs font-heading uppercase font-bold text-iron-white tracking-wider">
              Control Center: {user?.name || 'Administrator'}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center space-x-1.5 text-[11px] text-emerald-400 bg-emerald-950/40 border border-emerald-800 px-2.5 py-1 rounded">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>System Live</span>
            </span>
          </div>
        </header>

        {/* Page Outlet */}
        <div className="p-6 sm:p-8 flex-1">
          <Outlet />
        </div>

      </main>

    </div>
  );
};

export default AdminLayout;

