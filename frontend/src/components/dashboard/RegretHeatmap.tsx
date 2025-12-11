import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface RegretHeatmapProps {
  data: {
    hour: number;
    avgRegret: number;
    count: number;
  }[];
}

const getColorForRegret = (regret: number) => {
  if (regret <= 3) return '#10B981';
  if (regret <= 6) return '#F59E0B';
  return '#EF4444';
};

export const RegretHeatmap = ({ data }: RegretHeatmapProps) => {
  const fullData = Array.from({ length: 24 }, (_, i) => {
    const existing = data.find(d => d.hour === i);
    return existing || { hour: i, avgRegret: 0, count: 0 };
  });

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Regret by Time of Day</h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-2">Regret by Time of Day</h3>
      <p className="text-sm text-gray-600 mb-4">
        Average regret level for sessions scheduled at different hours
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={fullData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="hour" 
            label={{ value: 'Hour of Day', position: 'insideBottom', offset: -5 }}
            tickFormatter={(hour) => `${hour}:00`}
          />
          <YAxis 
            label={{ value: 'Avg Regret Level', angle: -90, position: 'insideLeft' }}
            domain={[0, 10]}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-white p-3 border border-gray-300 rounded shadow-md">
                    <p className="font-semibold">{`${data.hour}:00 - ${data.hour + 1}:00`}</p>
                    {data.count > 0 ? (
                      <>
                        <p className="text-sm">Avg Regret: {data.avgRegret.toFixed(1)}/10</p>
                        <p className="text-sm text-gray-600">{data.count} session{data.count !== 1 ? 's' : ''}</p>
                      </>
                    ) : (
                      <p className="text-sm text-gray-500">No data</p>
                    )}
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="avgRegret" radius={[4, 4, 0, 0]}>
            {fullData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.count > 0 ? getColorForRegret(entry.avgRegret) : '#E5E7EB'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#10B981' }} />
          <span>Low (0-3)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#F59E0B' }} />
          <span>Medium (4-6)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: '#EF4444' }} />
          <span>High (7-10)</span>
        </div>
      </div>
    </div>
  );
};
