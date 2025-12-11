interface StatsOverviewProps {
  totalLogs: number;
  avgRegretLevel: number;
  followedPlanRate: number;
}

export const StatsOverview = ({ totalLogs, avgRegretLevel, followedPlanRate }: StatsOverviewProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Total Sessions</p>
            <p className="text-3xl font-bold text-gray-900">{totalLogs}</p>
          </div>
          <div className="text-4xl">📊</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Avg Regret Level</p>
            <p className="text-3xl font-bold text-gray-900">{avgRegretLevel.toFixed(1)}/10</p>
          </div>
          <div className="text-4xl">
            {avgRegretLevel <= 3 ? '😊' : avgRegretLevel <= 6 ? '😐' : '😞'}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Followed Plan</p>
            <p className="text-3xl font-bold text-gray-900">{followedPlanRate.toFixed(0)}%</p>
          </div>
          <div className="text-4xl">
            {followedPlanRate >= 80 ? '🎯' : followedPlanRate >= 50 ? '👍' : '💪'}
          </div>
        </div>
      </div>
    </div>
  );
};
