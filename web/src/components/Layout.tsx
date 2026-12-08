import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Avatar } from "./Avatar";
import { Logo } from "./Logo";
import {
  ActivityIcon,
  FolderIcon,
  KeyIcon,
  LogoutIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
  UsersIcon,
} from "./icons";

function NavItem({
  to,
  end,
  icon,
  children,
}: {
  to: string;
  end?: boolean;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group flex items-center gap-2.5 rounded-lg border-l-2 px-3 py-2 text-sm font-medium transition-colors ${
          isActive
            ? "border-ember-500 bg-ember-50 text-ember-700 dark:bg-ember-950/40 dark:text-ember-300"
            : "border-transparent text-paper-600 hover:bg-paper-100 hover:text-paper-900 dark:text-paper-400 dark:hover:bg-paper-800 dark:hover:text-paper-100"
        }`
      }
    >
      <span className="opacity-80 group-hover:opacity-100">{icon}</span>
      {children}
    </NavLink>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);

  // Close the mobile drawer after navigating.
  useEffect(() => {
    setNavOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden bg-paper-50 dark:bg-paper-950">
      {navOpen && (
        <div
          className="fixed inset-0 z-30 bg-paper-950/50 backdrop-blur-sm md:hidden"
          onClick={() => setNavOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label="Primary"
        className={`fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col border-r border-paper-200 bg-white transition-transform duration-200 dark:border-paper-800 dark:bg-paper-900 md:static md:translate-x-0 ${
          navOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div className="px-5 py-5">
          <Logo size="md" />
        </div>
        <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto px-3">
          <NavItem to="/" end icon={<FolderIcon className="h-4 w-4" />}>
            Browser
          </NavItem>
          {user?.role === "admin" && (
            <>
              <div className="mb-1 mt-5 px-3 text-xs font-semibold uppercase tracking-wider text-paper-400 dark:text-paper-500">
                Admin
              </div>
              <NavItem to="/admin/users" icon={<UsersIcon className="h-4 w-4" />}>
                Users
              </NavItem>
              <NavItem to="/admin/credentials" icon={<KeyIcon className="h-4 w-4" />}>
                AWS Credentials
              </NavItem>
              <NavItem to="/admin/buckets" icon={<FolderIcon className="h-4 w-4" />}>
                Buckets
              </NavItem>
              <NavItem to="/admin/audit-log" icon={<ActivityIcon className="h-4 w-4" />}>
                Audit Log
              </NavItem>
            </>
          )}
        </nav>

        <div className="border-t border-paper-200 p-3 dark:border-paper-800">
          <div className="flex items-center gap-2.5 rounded-lg px-2 py-2">
            <Avatar name={user?.username ?? "?"} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-paper-800 dark:text-paper-100">
                {user?.username}
              </div>
              <div className="truncate text-xs capitalize text-paper-400 dark:text-paper-500">
                {user?.role}
              </div>
            </div>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="shrink-0 rounded-md p-1.5 text-paper-400 hover:bg-paper-100 hover:text-paper-700 dark:text-paper-500 dark:hover:bg-paper-800 dark:hover:text-paper-200"
            >
              {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-paper-500 hover:bg-paper-100 hover:text-paper-900 dark:text-paper-400 dark:hover:bg-paper-800 dark:hover:text-paper-100"
          >
            <LogoutIcon className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b border-paper-200 bg-white px-4 py-3 dark:border-paper-800 dark:bg-paper-900 md:hidden">
          <button
            onClick={() => setNavOpen(true)}
            aria-label="Open navigation"
            className="rounded-md p-1.5 text-paper-600 hover:bg-paper-100 dark:text-paper-300 dark:hover:bg-paper-800"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
          <Logo size="sm" />
        </header>
        <main key={location.pathname} className="flex-1 animate-fade-in overflow-auto">{children}</main>
      </div>
    </div>
  );
}
