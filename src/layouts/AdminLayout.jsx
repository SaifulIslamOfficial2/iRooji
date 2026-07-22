import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import siteIcon from '../image/iRooji icon.png';
import { useAdminNav } from '../context/AdminNavContext';
import { FaTachometerAlt, FaBriefcase, FaUsers, FaBuilding, FaBookOpen, FaBullhorn, FaUserShield, FaMoneyBillWave, FaFlag, FaCog, FaUserCircle, FaSignOutAlt, FaBars, FaTimes, FaExternalLinkAlt, FaChartBar, FaTags, FaUserGraduate, FaNewspaper, FaCity, FaMoneyCheckAlt } from 'react-icons/fa';

/**
 * AdminLayout — সম্পূর্ণ আলাদা, independent admin panel shell.
 * Public website-এর Navbar/Footer থেকে আলাদা — নিজস্ব sidebar + topbar।
 * irooji.co/admin → এই layout-এ ঢোকে, main site দেখা যায় না।
 */
const TAB_ICONS = {
  analytics: <FaChartBar />,  jobs: <FaBriefcase />,   categories: <FaTags />,
  seekers: <FaUserGraduate />, employers: <FaBuilding />, users: <FaUsers />,
  blogs: <FaNewspaper />,     companies: <FaCity />,    announce: <FaBullhorn />,
  subadmins: <FaUserShield />, payments: <FaMoneyCheckAlt />, reports: <FaFlag />,
  settings: <FaCog />,        profile: <FaUserCircle />,
};

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const adminNav = useAdminNav();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAdmin = user?.role === 'admin';

  function handleLogout() {
    logout?.();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* ── Sidebar (desktop) ── */}
      <aside className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-teal-900 text-white flex-shrink-0 z-40
        transform transition-transform duration-200 lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-white p-1 shadow">
                <img src={siteIcon} alt="iRooji" className="w-full h-full object-contain" />
              </span>
              <div>
                <p className="font-bold text-sm leading-tight">iRooji Admin</p>
                <p className="text-[10px] text-white/40">Control Panel</p>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60">
              <FaTimes />
            </button>
          </div>

          {/* User info */}
          <div className="px-5 py-4 border-b border-white/10">
            <p className="text-sm font-semibold truncate">{user?.name}</p>
            <p className="text-xs text-white/40 truncate">{user?.email}</p>
            <span className={`inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full
              ${isAdmin ? 'bg-red-500/20 text-red-300' : 'bg-blue-500/20 text-blue-300'}`}>
              {isAdmin ? 'ADMIN' : 'SUB-ADMIN'}
            </span>
          </div>

          {/* Nav links */}
          <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
            <SidebarLink to="/admin" icon={<FaTachometerAlt />} label="Dashboard" current={location.pathname === '/admin'} />

            {/* Dashboard-এর সব section এখন এখানে — বাম sidebar-এ */}
            {adminNav.items?.length > 0 && (
              <p className="px-3 pt-4 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-white/30">
                Manage
              </p>
            )}
            {(adminNav.items || []).map((item) => (
              <button
                key={item.id}
                onClick={() => { adminNav.select?.(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-left transition-colors
                  ${adminNav.active === item.id
                    ? 'bg-white/10 text-white font-semibold'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
              >
                <span className="text-xs">{TAB_ICONS[item.id] || <FaTags />}</span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Footer actions */}
          <div className="px-2 py-3 border-t border-white/10 space-y-0.5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/60 hover:bg-white/5 hover:text-white transition-colors"
            >
              <FaExternalLinkAlt className="text-xs" />
              মূল ওয়েবসাইট দেখুন
            </a>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-300 hover:bg-red-500/10 transition-colors"
            >
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Main content ── */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar (mobile) */}
        <header className="lg:hidden sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-600 text-xl">
            <FaBars />
          </button>
          <span className="flex items-center gap-2 font-bold text-sm">
            <img src={siteIcon} alt="" className="w-6 h-6 object-contain" />
            iRooji Admin
          </span>
          <div className="w-6" />
        </header>

        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}

function SidebarLink({ to, icon, label, current }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
        ${current ? 'bg-emerald-600 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'}`}
    >
      {icon}
      {label}
    </Link>
  );
}
