import { Link, NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="inline-grid place-items-center h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-accent text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <path
            d="M3 18c3-2.5 6-3.5 9-3.5S18 15.5 21 18M3 18V6m18 12V6m0 0C18 8.5 15 9.5 12 9.5S6 8.5 3 6"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <div className="flex flex-col leading-tight">
        <span className="text-base font-extrabold tracking-tight">Intern Bridge</span>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Campus Internships & Placements</span>
      </div>
    </Link>
  );
}

const navLinkBase = "text-sm font-medium text-muted-foreground hover:text-foreground px-3 py-2 rounded-md";

export function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4">
          <Brand />

          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Home</NavLink>
            <NavLink to="/opportunities" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Opportunities</NavLink>
            <NavLink to="/student/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Student</NavLink>
            <NavLink to="/mentor/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Mentor</NavLink>
            <NavLink to="/placement/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Placement</NavLink>
            <NavLink to="/recruiter/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Recruiter</NavLink>
            <NavLink to="/calendar" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Calendar</NavLink>
            <NavLink to="/notifications" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Notifications</NavLink>
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Link to="/login">
              <Button asChild={false} variant="ghost" className="px-3">Login</Button>
            </Link>
            <Link to="/signup">
              <Button className="px-4 bg-gradient-to-r from-primary to-accent border-0">Sign up</Button>
            </Link>
          </div>

          <Button aria-label="Open menu" className="md:hidden" variant="outline" size="icon" onClick={() => setOpen((v) => !v)}>
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </Button>
        </div>
        {open && (
          <div className="md:hidden border-t bg-background">
            <div className="container grid py-2 gap-1">
              <NavLink onClick={() => setOpen(false)} to="/" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Home</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/opportunities" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Opportunities</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/student/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Student</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/mentor/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Mentor</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/placement/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Placement</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/recruiter/dashboard" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Recruiter</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/calendar" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Calendar</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/notifications" className={({ isActive }) => cn(navLinkBase, isActive && "text-foreground bg-secondary")}>Notifications</NavLink>
              <div className="flex items-center gap-2 pt-1">
                <Link to="/login" className="flex-1">
                  <Button variant="ghost" className="w-full px-3">Login</Button>
                </Link>
                <Link to="/signup" className="flex-1">
                  <Button className="w-full px-4 bg-gradient-to-r from-primary to-accent border-0">Sign up</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t">
        <div className="container py-10 grid gap-6 md:flex md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Brand />
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Intern Bridge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
