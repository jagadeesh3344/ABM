import { NavLink, useLocation } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const location = useLocation();

  const navItem = (
    to: string,
    label: string,
  ) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "px-3 py-2 rounded-md text-sm font-medium transition-colors",
          isActive
            ? "bg-primary/10 text-primary"
            : "text-foreground/80 hover:text-foreground hover:bg-muted"
        )
      }
    >
      {label}
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-gradient-to-tr from-primary to-indigo-500" />
          <span className="text-lg font-bold tracking-tight">ABM EdTech</span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          {navItem("/", "Home")}
          {navItem("/internship", "Internship")}
          {navItem("/courses", "Courses")}
        </nav>
        <div className="flex items-center gap-2">
          <DarkModeToggle />
        </div>
      </div>
      {/* Mobile nav */}
      <div className="md:hidden border-t">
        <nav className="container mx-auto flex items-center gap-1 py-2 overflow-x-auto">
          {navItem("/", "Home")}
          {navItem("/internship", "Internship")}
          {navItem("/courses", "Courses")}
        </nav>
      </div>
    </header>
  );
}
