import React, { useState, useEffect } from 'react';
import { useCMS } from '../../context/CMSContext';
import {
  Menu,
  X,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
  Globe,
  Sliders,
  ChevronDown
} from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const { profile, settings } = useCMS();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Experience', path: '/experience' },
    { label: 'Global Representation', path: '/global-representation' },
    { label: 'Projects & Impact', path: '/projects' },
    { label: 'Awards', path: '/awards-fellowships' },
  ];

  const secondaryNavLinks = [
    { label: 'Education & Training', path: '/education-training' },
    { label: 'Leadership & Volunteering', path: '/leadership-volunteering' },
    { label: 'Media & Publications', path: '/media-publications' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ];

  const allNavLinks = [...navLinks, ...secondaryNavLinks];

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentActive = (path: string) => {
    if (path === '/' && currentPath === '/') return true;
    if (path !== '/' && currentPath.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Announcement Bar */}
      {settings.announcement?.enabled && (
        <div className="bg-forest-900 text-ivory-200 text-xs py-2 px-4 border-b border-forest-700/50">
          <div className="max-w-site mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
              <span className="bg-gold-400 text-forest-950 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider shrink-0">
                {settings.announcement.badge || 'Summit'}
              </span>
              <span className="truncate">{settings.announcement.text}</span>
            </div>
            {settings.announcement.linkUrl && (
              <button
                onClick={() => handleNavClick(settings.announcement.linkUrl)}
                className="flex items-center gap-1 text-gold-300 hover:text-white font-medium shrink-0 transition-colors underline-offset-2 hover:underline"
              >
                <span>Read Dispatch</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-ivory-100/95 backdrop-blur-md shadow-subtle border-b border-ivory-300/80 py-3.5'
            : 'bg-ivory-200/90 backdrop-blur-sm border-b border-ivory-300/40 py-5'
        }`}
      >
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Identity */}
          <button
            onClick={() => handleNavClick('/')}
            className="text-left group focus:outline-none"
            aria-label="Go to Imran Hossain homepage"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-forest-800 text-gold-300 flex items-center justify-center font-serif text-lg font-bold border border-forest-700 shadow-sm group-hover:scale-105 transition-transform">
                IH
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-forest-900 block leading-tight">
                  {profile.name}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-charcoal-500 block">
                  Climate Leadership · ESN
                </span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1 text-sm font-medium text-charcoal-700">
            {navLinks.map((link) => {
              const active = isCurrentActive(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-3 py-2 rounded-lg transition-colors relative ${
                    active
                      ? 'text-forest-900 font-semibold bg-sage-200/60'
                      : 'hover:text-forest-800 hover:bg-ivory-300/60'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-forest-800 rounded-full"></span>
                  )}
                </button>
              );
            })}

            {/* More dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${
                  secondaryNavLinks.some(l => isCurrentActive(l.path))
                    ? 'text-forest-900 font-semibold bg-sage-200/60'
                    : 'hover:text-forest-800 hover:bg-ivory-300/60'
                }`}
              >
                <span>More</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-elevated border border-ivory-300 py-2 z-50 animate-fadeIn"
                  onMouseLeave={() => setMoreDropdownOpen(false)}
                >
                  {secondaryNavLinks.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => handleNavClick(item.path)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors block ${
                        isCurrentActive(item.path)
                          ? 'text-forest-800 font-semibold bg-ivory-100'
                          : 'text-charcoal-700 hover:text-forest-800 hover:bg-ivory-100/80'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Admin CMS Access Button */}
            <button
              onClick={() => handleNavClick('/admin')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold tracking-wide border transition-all ${
                currentPath.startsWith('/admin')
                  ? 'bg-forest-900 text-gold-300 border-forest-900 shadow-sm'
                  : 'bg-white/80 text-forest-800 border-forest-200 hover:border-forest-600 hover:bg-forest-50'
              }`}
              title="Open Admin Content Management System"
            >
              <Sliders className="w-3.5 h-3.5 text-gold-500" />
              <span className="hidden sm:inline">Admin CMS</span>
            </button>

            {/* Direct Connect CTA */}
            <button
              onClick={() => handleNavClick('/contact')}
              className="flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-bold tracking-wide uppercase bg-forest-800 text-ivory-100 hover:bg-forest-900 shadow-sm hover:shadow-subtle transition-all"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gold-400" />
            </button>

            {/* Mobile menu hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-forest-900 hover:bg-ivory-300 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-ivory-100 border-b border-ivory-300 shadow-elevated px-4 pt-4 pb-6 space-y-1 animate-fadeIn max-h-[85vh] overflow-y-auto">
          <div className="px-3 py-2 text-xs font-bold tracking-wider uppercase text-charcoal-500">
            Navigation Menu
          </div>
          {allNavLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => handleNavClick(link.path)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                isCurrentActive(link.path)
                  ? 'bg-forest-800 text-ivory-100 font-semibold'
                  : 'text-charcoal-700 hover:bg-ivory-300'
              }`}
            >
              <span>{link.label}</span>
              {isCurrentActive(link.path) && (
                <span className="w-2 h-2 rounded-full bg-gold-400"></span>
              )}
            </button>
          ))}

          <div className="pt-4 mt-3 border-t border-ivory-300 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('/admin')}
              className="w-full text-left px-4 py-3 rounded-lg text-xs font-semibold tracking-wide bg-forest-900 text-gold-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-gold-400" />
                <span>Open CMS Admin Panel</span>
              </div>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
