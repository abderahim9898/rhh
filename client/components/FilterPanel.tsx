import { type Farm } from "@/lib/firebase";

interface FilterPanelProps {
  farms: Farm[];
  selectedFarms: string[];
  onFarmsChange: (farms: string[]) => void;
  startDate: string;
  onStartDateChange: (date: string) => void;
  endDate: string;
  onEndDateChange: (date: string) => void;
}

export default function FilterPanel({
  farms,
  selectedFarms,
  onFarmsChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
}: FilterPanelProps) {
  const handleFarmToggle = (farmId: string) => {
    if (selectedFarms.includes(farmId)) {
      onFarmsChange(selectedFarms.filter((id) => id !== farmId));
    } else {
      onFarmsChange([...selectedFarms, farmId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedFarms.length === farms.length) {
      onFarmsChange([]);
    } else {
      onFarmsChange(farms.map((f) => f.id));
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-card">
      <div className="space-y-6">
        {/* Date Range Filter */}
        <div>
          <h3 className="text-lg font-semibold text-primary mb-4">
            Filter by Date Range
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => onStartDateChange(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => onEndDateChange(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>
        </div>

        {/* Farm Filter */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-primary">
              Filter by Farms
            </h3>
            <button
              onClick={handleSelectAll}
              className="text-sm text-accent hover:text-accent/80 font-medium"
            >
              {selectedFarms.length === farms.length
                ? "Clear All"
                : "Select All"}
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {farms.map((farm) => (
              <label
                key={farm.id}
                className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-muted transition-colors"
              >
                <input
                  type="checkbox"
                  checked={selectedFarms.includes(farm.id)}
                  onChange={() => handleFarmToggle(farm.id)}
                  className="w-4 h-4 rounded border-border cursor-pointer"
                />
                <span className="text-sm text-foreground">{farm.nom}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
