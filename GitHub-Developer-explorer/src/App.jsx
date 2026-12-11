
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import { DeveloperProvider } from "./context/DeveloperContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { AppSettingsProvider, useAppSettings } from "./context/AppSettingsContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import SearchDevelopers from "./pages/SearchDevelopers";
import DeveloperProfile from "./pages/DeveloperProfile";
import Repositories from "./pages/Repositories";
import Favorites from "./pages/Favorites";
import CompareDevelopers from "./pages/CompareDevelopers";
import Settings from "./pages/Settings";

function AppLayout() {
  const { settings } = useAppSettings();

  return (
    <div
      className={
        settings.theme === "dark"
          ? "app-shell dark min-h-screen bg-[#141414] text-white"
          : "app-shell min-h-screen bg-[#eaeaea] text-[#141414]"
      }
    >
      <Navbar />

      <Outlet />

      <Footer />
    </div>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />

          <Route path="/search" element={<SearchDevelopers />} />

          <Route
            path="/profile/:username"
            element={<DeveloperProfile />}
          />

          <Route
            path="/repositories/:username"
            element={<Repositories />}
          />

          <Route path="/favorites" element={<Favorites />} />

          <Route
            path="/compare"
            element={<CompareDevelopers />}
          />

          <Route path="/settings" element={<Settings />} />

          <Route
            path="*"
            element={
              <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                  <h1 className="text-5xl font-bold">404</h1>
                  <p className="mt-3 text-sm text-neutral-500">
                    Page not found
                  </p>
                </div>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <AppSettingsProvider>
      <DeveloperProvider>
        <FavoritesProvider>
          <AppRoutes />
        </FavoritesProvider>
      </DeveloperProvider>
    </AppSettingsProvider>
  );
}
