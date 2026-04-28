import React, { useState } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import {
  LayoutDashboard, FileText, Users, Calendar, ClipboardCheck, Send, Eye, CalendarDays, GraduationCap,
  ChevronLeft, ChevronRight, LogOut, Sun, Moon, Bell, ChevronDown, Menu,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const adminNav = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Manage Papers", icon: FileText, path: "/admin/papers" },
  { label: "Assign Reviewers", icon: Users, path: "/admin/reviewers" },
  { label: "Schedule", icon: Calendar, path: "/admin/schedule" },
];

const userNav = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Submit Paper", icon: Send, path: "/dashboard/submit" },
  { label: "My Submissions", icon: Eye, path: "/dashboard/submissions" },
  { label: "Conferences", icon: GraduationCap, path: "/dashboard/conferences" },
  { label: "Schedule", icon: CalendarDays, path: "/dashboard/schedule" },
];

const reviewerNav = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/reviewer" },
  { label: "Review Papers", icon: ClipboardCheck, path: "/reviewer/papers" },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // ✅ safe user
  if (!user) return null;

  // ✅ safe role
  const role = user?.role || "user";

  // ✅ select nav safely
  const nav = role === "admin"
    ? adminNav
    : role === "reviewer"
    ? reviewerNav
    : userNav;

  // ✅ safe initials (NO CRASH)
  const initials = (user?.name || "User")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className={`flex items-center gap-2 px-4 h-16 border-b border-border ${collapsed ? "justify-center" : ""}`}>
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-primary-foreground" />
        </div>
        {!collapsed && <span className="font-semibold text-foreground text-sm tracking-tight">ConfHub</span>}
      </div>

      <nav className="flex-1 py-4 px-2 space-y-1">
        {nav.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              } ${collapsed ? "justify-center" : ""}`}
            >
              <item.icon className="w-[18px] h-[18px]" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-2 border-t border-border">
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="hidden md:flex w-full items-center justify-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground text-xs rounded-lg hover:bg-accent transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <><ChevronLeft className="w-4 h-4" /><span>Collapse</span></>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background">

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/20 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 bg-card border-r border-border w-64 transform transition-transform md:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className={`hidden md:flex flex-col bg-card border-r border-border transition-all duration-200 ${collapsed ? "w-16" : "w-60"}`}>
        <SidebarContent />
      </aside>

      <div className="flex-1 flex flex-col min-w-0">

        {/* Header */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)}>
              <Menu className="w-5 h-5" />
            </Button>

            <div>
              <h1 className="text-sm font-semibold text-foreground">
                {nav.find((n) => n.path === location.pathname)?.label || "Dashboard"}
              </h1>
              <p className="text-xs text-muted-foreground capitalize">{role} Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-2">

            {/* Theme Toggle */}
            <Button variant="ghost" size="icon" onClick={toggle}>
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-accent">
                  <Avatar className="w-7 h-7">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>

                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-medium">{user?.name || "User"}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>

                  <ChevronDown className="w-3.5 h-3.5 hidden sm:block" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{user?.name || "User"}</p>
                  <Badge variant="secondary" className="mt-1 text-xs capitalize">{role}</Badge>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
}