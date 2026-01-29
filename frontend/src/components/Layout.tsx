import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import {
  BookOpen,
  CalendarClock,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { useUiStore } from "../store/ui";
import Topbar from "./Topbar";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/books", label: "Books", icon: BookOpen },
  { to: "/borrowers", label: "Borrowers", icon: Users },
  { to: "/lending", label: "Lending", icon: CalendarClock },
  { to: "/settings", label: "Settings", icon: Settings },
];

const Layout = ({ children }: { children: ReactNode }) => {
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);

  return (
    <div className="min-h-screen bg-ink-50 dark:bg-ink-900 transition-colors">
      <div className="flex">
        <aside
          className={`${
            sidebarOpen ? "w-64" : "w-20"
          } bg-white dark:bg-ink-800 border-r border-ink-100 dark:border-ink-700 px-4 py-6 flex flex-col gap-8 transition-all duration-300`}
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-ink-900 text-white flex items-center justify-center font-semibold">
              BM
            </div>
            {sidebarOpen && (
              <div>
                <p className="text-sm text-ink-500">Library Suite</p>
                <p className="text-lg font-semibold">Book Manager</p>
              </div>
            )}
          </div>
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-ink-900 text-white shadow-card"
                        : "text-ink-600 hover:bg-ink-100 hover:text-ink-900 dark:text-ink-200 dark:hover:bg-ink-700"
                    }`
                  }
                >
                  <Icon className="h-5 w-5" />
                  {sidebarOpen && item.label}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-auto text-xs text-ink-400">
            {sidebarOpen ? "Book Management System v1.0" : "BMS"}
          </div>
        </aside>
        <div className="flex-1">
          <Topbar />
          <main className="px-6 pb-12 pt-4">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
