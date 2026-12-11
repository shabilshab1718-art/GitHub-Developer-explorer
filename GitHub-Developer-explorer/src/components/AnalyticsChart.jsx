
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { useDevelopers } from "../context/DeveloperContext";
import { useFavorites } from "../context/FavoritesContext";

export default function AnalyticsChart() {
  const { recentlyViewed } = useDevelopers();
  const { favorites } = useFavorites();

  const data = [
    {
      name: "Viewed",
      count: recentlyViewed.length,
    },
    {
      name: "Favorites",
      count: favorites.length,
    },
  ];

  return (
    <section className="border border-neutral-300 bg-white p-6">
      <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
        Application analytics
      </p>

      <h2 className="mb-6 mt-2 text-xl font-bold">
        Developer Activity
      </h2>

      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="name" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar
              dataKey="count"
              fill="#171717"
              radius={[5, 5, 0, 0]}
              barSize={55}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
