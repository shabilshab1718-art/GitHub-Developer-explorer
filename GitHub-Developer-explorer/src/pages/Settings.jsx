
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Settings as SettingsIcon,
  Sun,
  Moon,
  LayoutGrid,
  List,
  RotateCcw,
  Monitor,
  Sparkles,
  Code2,
  ArrowUpRight,
  Check,
} from "lucide-react";

import { useAppSettings } from "../context/AppSettingsContext";
import gitimage from "../assets/gitimage.jpg";

export default function Settings() {
  const {
    settings,
    toggleTheme,
    changeView,
    resetSettings,
  } = useAppSettings();

  const [showResetMessage, setShowResetMessage] = useState(false);

  const isDark = settings?.theme === "dark";
  const isGrid = settings?.view === "grid";

  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to restore the default settings?"
    );

    if (confirmed) {
      resetSettings();
      setShowResetMessage(true);

      setTimeout(() => {
        setShowResetMessage(false);
      }, 3000);
    }
  };

  return (
    <main className="min-h-screen bg-cover bg-center bg-fixed text-slate-900">

      {/* HERO SECTION */}
      <section
        className="relative isolate overflow-hidden border-b border-white/10 bg-cover bg-center px-5 py-14 md:px-10 md:py-20"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        <div className="absolute inset-0 -z-10 bg-[#07142e]/80" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
                <Sparkles size={14} className="text-blue-300" />

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-100">
                  Personal preferences
                </span>
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300">
                Customize your experience
              </p>

              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                App
                <span className="text-blue-400"> Settings.</span>
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100/80">
                Personalize your developer explorer with your preferred
                appearance and layout.
              </p>
            </div>

            <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-6 py-5 shadow-xl backdrop-blur-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-900/40">
                <SettingsIcon size={22} />
              </div>

              <div>
                <p className="text-sm font-extrabold text-white">
                  Preferences
                </p>

                <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-blue-100/70">
                  Manage your app
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SETTINGS CONTENT */}
      <section
        className="relative isolate mx-auto my-14 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-cover bg-center bg-no-repeat px-5 py-12 shadow-2xl md:px-10 md:py-14"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-[#07142e]/85" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

        {/* SETTINGS HEADING */}
        <div className="relative z-10 mb-8">
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
            Your configuration
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Manage Preferences
          </h2>

          <p className="mt-2 text-xs text-slate-200">
            Change how your developer explorer looks and feels.
          </p>
        </div>

        {/* SETTINGS CARDS */}
        <div className="relative z-10 space-y-5">

          {/* APPEARANCE */}
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  {isDark ? <Moon size={22} /> : <Sun size={22} />}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Appearance
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Choose between light and dark mode for your application.
                  </p>

                  <p className="mt-3 text-[9px] font-bold uppercase tracking-wider text-blue-600">
                    Current: {isDark ? "Dark Mode" : "Light Mode"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-w-36 items-center justify-center gap-3 rounded-xl border border-blue-100 bg-[#f8faff] px-5 py-3 text-xs font-bold text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}

                {isDark ? "Switch to Light" : "Switch to Dark"}
              </button>

            </div>
          </div>

          {/* DEVELOPER LAYOUT */}
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Monitor size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Developer Layout
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Choose how developer cards appear in your explorer.
                  </p>

                  <p className="mt-3 text-[9px] font-bold uppercase tracking-wider text-blue-600">
                    Current: {isGrid ? "Grid View" : "List View"}
                  </p>
                </div>
              </div>

              {/* GRID / LIST BUTTONS */}
              <div className="flex rounded-xl border border-blue-100 bg-[#f8faff] p-1">

                <button
                  type="button"
                  onClick={() => changeView("grid")}
                  className={`flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold transition ${
                    isGrid
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "text-slate-500 hover:text-blue-600"
                  }`}
                >
                  <LayoutGrid size={16} />
                  Grid
                </button>

                <button
                  type="button"
                  onClick={() => changeView("list")}
                  className={`flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-bold transition ${
                    !isGrid
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "text-slate-500 hover:text-blue-600"
                  }`}
                >
                  <List size={16} />
                  List
                </button>

              </div>
            </div>
          </div>

          {/* RESET SETTINGS */}
          <div className="rounded-3xl border border-red-100 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
                  <RotateCcw size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Reset Preferences
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Restore your application settings to their default values.
                  </p>

                  <p className="mt-2 text-[9px] font-semibold uppercase tracking-wider text-red-500">
                    This will reset your appearance and layout preferences.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-500 px-6 py-3 text-xs font-bold text-white transition hover:bg-red-600"
              >
                <RotateCcw size={15} />
                Reset Settings
              </button>

            </div>
          </div>

          {/* SUCCESS MESSAGE */}
          {showResetMessage && (
            <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-xs font-semibold text-green-700">
              <Check size={17} />
              Settings successfully restored to defaults.
            </div>
          )}

          {/* CURRENT SETTINGS SUMMARY */}
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Code2 size={19} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Current Configuration
                </h3>

                <p className="mt-1 text-[10px] text-slate-500">
                  Your active application preferences.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl bg-[#f8faff] p-5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Appearance
                </p>

                <p className="mt-2 text-sm font-bold text-slate-800">
                  {isDark ? "Dark Mode" : "Light Mode"}
                </p>
              </div>

              <div className="rounded-xl bg-[#f8faff] p-5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                  Developer Display
                </p>

                <p className="mt-2 text-sm font-bold text-slate-800">
                  {isGrid ? "Grid View" : "List View"}
                </p>
              </div>

            </div>
          </div>

          {/* BACK TO DASHBOARD */}
          <div className="flex justify-end pt-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-xs font-bold text-blue-200 transition hover:gap-3 hover:text-white"
            >
              Back to Dashboard
              <ArrowUpRight size={15} />
            </Link>
          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section
        className="relative isolate overflow-hidden bg-cover bg-center px-5 pb-16 pt-4 md:px-10"
        style={{ backgroundImage: `url(${gitimage})` }}
      >
        <div className="absolute inset-0 -z-10 bg-[#07142e]/85" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-blue-600/30 blur-3xl" />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5 px-7 py-10 shadow-xl backdrop-blur-md sm:flex-row sm:px-12">

          <div>
            <div className="flex items-center gap-2 text-blue-300">
              <Code2 size={18} />

              <span className="text-[9px] font-bold uppercase tracking-[0.2em]">
                Developer Explorer
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Your workspace, your way.
            </h2>

            <p className="mt-2 text-xs text-blue-100/70">
              Explore developers with your preferred settings.
            </p>
          </div>

          <Link
            to="/search"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Explore Developers
            <ArrowUpRight size={15} />
          </Link>

        </div>
      </section>

    </main>
  );
}
