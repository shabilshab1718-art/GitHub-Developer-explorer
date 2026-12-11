
import { Link, NavLink } from "react-router-dom";
import { useAppSettings } from "../context/AppSettingsContext";
import { Moon, Sun } from "lucide-react";

export default function Navbar() {
  const { settings, toggleTheme } = useAppSettings();

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Explore", path: "/search" },
    { name: "Favorites", path: "/favorites" },
    { name: "Compare", path: "/compare" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <header className="relative z-30 flex min-h-20 items-center justify-between border-b border-brown bg-brown px-5 py-4 md:px-10">

      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold tracking-tight text-white"
      >
        abyr<span className="text-blue-200">.</span>
      </Link>

      {/* Navigation */}
      <nav className="hidden items-center gap-7 md:flex">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `text-[11px] uppercase tracking-[0.15em] transition ${
                isActive
                  ? "font-bold text-white"
                  : "text-blue-100 hover:text-white"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      {/* Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        className="rounded-full border border-brown-300 p-2 text-white transition hover:bg-white hover:text-brown-600"
        aria-label="Toggle theme"
      >
        {settings.theme === "dark" ? (
          <Sun size={17} />
        ) : (
          <Moon size={17} />
        )}
      </button>
    </header>
  );
}
