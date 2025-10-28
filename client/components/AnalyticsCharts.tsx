import { type Worker } from "@/lib/firebase";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface AnalyticsChartsProps {
  workers: Worker[];
}

export default function AnalyticsCharts({ workers }: AnalyticsChartsProps) {
  // Calculate average age
  const averageAge =
    workers.length > 0
      ? Math.round(
          workers.reduce((sum, w) => {
            if (w.dateNaissance) {
              const birthYear = parseInt(w.dateNaissance.split("-")[0]);
              const currentYear = new Date().getFullYear();
              return sum + (currentYear - birthYear);
            }
            return sum;
          }, 0) / workers.length,
        )
      : 0;

  // Calculate supervisor distribution
  const supervisorData: Record<string, number> = {};
  workers.forEach((worker) => {
    const supervisorId = worker.supervisorId || "Unassigned";
    supervisorData[supervisorId] = (supervisorData[supervisorId] || 0) + 1;
  });

  const supervisorChartData = Object.entries(supervisorData)
    .map(([id, count]) => ({
      name: id === "Unassigned" ? "Unassigned" : `Supervisor ${id.slice(0, 8)}`,
      value: count,
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 10); // Top 10 supervisors

  // Calculate gender distribution
  const genderData: Record<string, number> = {};
  workers.forEach((worker) => {
    const gender = worker.sexe || "Unknown";
    genderData[gender] = (genderData[gender] || 0) + 1;
  });

  const genderChartData = Object.entries(genderData).map(([gender, count]) => ({
    name:
      gender.toLowerCase() === "homme"
        ? "Male"
        : gender.toLowerCase() === "femme"
          ? "Female"
          : "Unknown",
    value: count,
  }));

  const COLORS = [
    "#2563eb",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#ec4899",
    "#14b8a6",
    "#f97316",
    "#6366f1",
    "#84cc16",
  ];

  const GENDER_COLORS = ["#3b82f6", "#ec4899", "#9ca3af"];

  return (
    <div className="space-y-8">
      {/* Average Age Summary */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-4">
          Workforce Statistics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Average Age</p>
            <p className="text-4xl font-bold text-blue-600">{averageAge}</p>
            <p className="text-xs text-muted-foreground mt-2">
              years old ({workers.length} workers)
            </p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Total Workers</p>
            <p className="text-4xl font-bold text-green-600">
              {workers.length}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Active in selected filters
            </p>
          </div>
        </div>
      </div>

      {/* Supervisor Distribution */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-4">
          Workers per Supervisor (Top 10)
        </h3>
        <div className="w-full h-80">
          {supervisorChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={supervisorChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" />
                <XAxis
                  dataKey="name"
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#2563eb" name="Workers" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No supervisor data available
            </div>
          )}
        </div>
      </div>

      {/* Gender Distribution */}
      <div className="bg-card border border-border rounded-lg p-6 shadow-card">
        <h3 className="text-xl font-semibold text-primary mb-4">
          Gender Distribution
        </h3>
        <div className="w-full h-80">
          {genderChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  label={({ name, value, percent }) =>
                    `${name}: ${value} (${(percent * 100).toFixed(1)}%)`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {genderChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={GENDER_COLORS[index % GENDER_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              No gender data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
