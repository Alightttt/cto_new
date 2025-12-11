import { useAnalytics } from '../../hooks/useAnalytics';
import { StreakCard } from './StreakCard';
import { StatsOverview } from './StatsOverview';
import { CategoryChart } from './CategoryChart';
import { RegretHeatmap } from './RegretHeatmap';

interface DashboardProps {
  userId: number;
}

export const Dashboard = ({ userId }: DashboardProps) => {
  const { analytics, loading, error } = useAnalytics(userId);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg">
          <p className="font-semibold">Error loading analytics</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Outcome Dashboard</h1>
        
        <div className="space-y-6">
          <StreakCard streak={analytics.streak} />
          
          <StatsOverview
            totalLogs={analytics.totalLogs}
            avgRegretLevel={analytics.avgRegretLevel}
            followedPlanRate={analytics.followedPlanRate}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryChart data={analytics.categoryDistribution} />
            <RegretHeatmap data={analytics.regretHeatmap} />
          </div>
        </div>
      </div>
    </div>
  );
};
