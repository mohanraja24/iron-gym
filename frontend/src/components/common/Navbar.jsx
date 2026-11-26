import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  User, 
  Menu, 
  X, 
  Dumbbell, 
  LogOut, 
  ShieldCheck, 
  Package, 
  ChevronDown 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  // Listen to scroll for sticky nav backdrop enhancement
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Membership', path: '/membership' },
    { name: 'Shop', path: '/shop' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleLogout = async () => {
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-dark-bg/95 backdrop-blur-md border-b border-dark-border shadow-lg shadow-black/40' 
          : 'bg-dark-bg border-b border-dark-border/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2.5 sm:space-x-3 group min-w-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 bg-accent flex items-center justify-center rounded-sm text-dark-bg font-black transition-transform group-hover:scale-105 flex-shrink-0">
              <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-dark-bg stroke-[2.5]" />
            </div>
            <div className="flex flex-col truncate">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-iron-white group-hover:text-accent transition-colors truncate">
                IRON<span className="text-accent">DISTRICT</span>
              </span>
              <span className="text-[8px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] text-iron-muted uppercase font-semibold -mt-0.5 sm:-mt-1 truncate">
                Elite Gym & Nutrition
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-semibold tracking-wider uppercase transition-colors rounded-sm ${
                    isActive
                      ? 'text-accent font-bold border-b-2 border-accent'
                      : 'text-iron-muted hover:text-iron-white hover:bg-dark-secondary/60'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Icons: Theme, Cart & Auth */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            
            {/* Light / Dark Mode Toggle Icon */}
            <ThemeToggle />

            {/* Shopping Cart Icon with Badge */}
            <Link
              to="/cart"
              className="relative p-2.5 rounded-sm text-iron-white hover:text-accent hover:bg-dark-card transition-all"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-dark-bg text-xs font-heading font-extrabold w-5 h-5 rounded-full flex items-center justify-center animate-pulse shadow-sm">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* User Account / Login State */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 text-sm font-medium text-iron-white hover:text-accent p-2 rounded-sm bg-dark-card border border-dark-border transition-all"
                >
                  <User className="w-4 h-4 text-accent" />
                  <span className="hidden sm:inline font-semibold max-w-[100px] truncate">
                    {user.name?.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-iron-muted" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-dark-card border border-dark-border rounded shadow-xl py-2 z-50 animate-fadeIn"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-dark-border">
                      <p className="text-xs text-iron-muted uppercase font-bold tracking-wider">Signed in as</p>
                      <p className="text-sm font-semibold text-iron-white truncate">{user.name}</p>
                      <p className="text-xs text-iron-muted truncate">{user.email}</p>
                    </div>

                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-accent font-semibold hover:bg-dark-elevated transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}

                    <Link
                      to="/account/orders"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-iron-white hover:bg-dark-elevated transition-colors"
                    >
                      <Package className="w-4 h-4 text-iron-muted" />
                      <span>My Orders</span>
                    </Link>

                    <Link
                      to="/account"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-iron-white hover:bg-dark-elevated transition-colors"
                    >
                      <User className="w-4 h-4 text-iron-muted" />
                      <span>Profile Settings</span>
                    </Link>

                    <div className="border-t border-dark-border my-1"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-400 hover:bg-dark-elevated transition-colors text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-heading font-semibold uppercase tracking-wider text-iron-white hover:text-accent transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-heading font-semibold uppercase tracking-wider bg-accent hover:bg-accent-hover text-white rounded-sm transition-all"
                >
                  Join Us
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-iron-muted hover:text-iron-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-dark-secondary border-b border-dark-border px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded text-base font-heading font-semibold uppercase tracking-wider ${
                  isActive
                    ? 'bg-dark-card text-accent border-l-4 border-accent'
                    : 'text-iron-muted hover:text-iron-white hover:bg-dark-card'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Mobile Theme Toggle */}
          <div className="pt-2 pb-1">
            <ThemeToggle showLabel className="w-full justify-center py-2.5" />
          </div>

          {!user && (
            <div className="pt-4 border-t border-dark-border flex flex-col space-y-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 border border-dark-border text-iron-white font-heading font-semibold uppercase tracking-wider rounded"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 bg-accent text-white font-heading font-semibold uppercase tracking-wider rounded"
              >
                Join Iron District
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;

