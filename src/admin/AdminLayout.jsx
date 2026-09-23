import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  GraduationCap, LayoutDashboard, Home, Info, BookOpen, Users,
  Newspaper, Image, Calendar, ClipboardList, Phone, Menu, X,
  LogOut, SlidersHorizontal, ArrowLeft, UserCog
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'admin.dashboard' },
  { to: '/admin/home', icon: Home, label: 'admin.manageHome' },
  { to: '/admin/about', icon: Info, label: 'admin.manageAbout' },
  { to: '/admin/programs', icon: BookOpen, label: 'admin.managePrograms' },
  { to: '/admin/teachers', icon: Users, label: 'admin.manageTeachers' },
  { to: '/admin/principal', icon: UserCog, label: 'admin.managePrincipal' },
  { to: '/admin/news', icon: Newspaper, label: 'admin.manageNews' },
  { to: '/admin/gallery', icon: Image, label: 'admin.manageGallery' },
  { to: '/admin/events', icon: Calendar, label: 'admin.manageEvents' },
  { to: '/admin/admissions', icon: ClipboardList, label: 'admin.manageAdmissions' },
  { to: '/admin/contact', icon: Phone, label: 'admin.manageContact' },
  { to: '/admin/sliders', icon: SlidersHorizontal, label: 'admin.manageSliders' },
];

export default function AdminLayout() {
  const { t } = useTranslation();
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const Sidebar = () => (
    <aside className="w-64 bg-primary-950 min-h-screen flex flex-col">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[.06]">
        <div className="w-9 h-9 bg-primary-600/40 rounded-xl flex items-center justify-center">
          <GraduationCap className="w-4.5 h-4.5 text-white" />
        </div>
        <div>
          <p className="text-white font-semibold text-sm leading-tight">Admin Panel</p>
          <p className="text-blue-300/60 text-2xs truncate max-w-[130px]">{user?.email || 'admin'}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/admin/dashboard'}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span>{t(label)}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer actions */}
      <div className="p-3 border-t border-white/[.06] space-y-0.5">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-item text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('nav.home')}</span>
        </a>
        <button
          onClick={handleLogout}
          className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/[.08]"
        >
          <LogOut className="w-4 h-4" />
          <span>{t('admin.logout')}</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen bg-surface-base" dir="ltr">
      {/* Desktop sidebar */}
      <div className="hidden lg:block flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 start-0 z-50 lg:hidden animate-slide-in-right">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="bg-surface-raised border-b border-border-subtle px-5 py-3.5 flex items-center justify-between sticky top-0 z-20">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-surface-sunken transition-colors"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5 text-body-muted" />
          </button>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-body-muted">{t('admin.welcomeBack')},</span>
            <span className="font-semibold text-body-strong">{user?.name || 'Admin'}</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 md:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
