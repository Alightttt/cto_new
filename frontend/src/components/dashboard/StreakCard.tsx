interface StreakCardProps {
  streak: number;
}

export const StreakCard = ({ streak }: StreakCardProps) => {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-blue-100 text-sm font-medium mb-1">Current Streak</p>
          <p className="text-4xl font-bold">{streak}</p>
          <p className="text-blue-100 text-sm mt-1">
            {streak === 1 ? 'day' : 'days'}
          </p>
        </div>
        <div className="text-6xl">🔥</div>
      </div>
      <div className="mt-4 pt-4 border-t border-blue-400">
        <p className="text-sm text-blue-100">
          {streak === 0 
            ? 'Start logging outcomes to build your streak!' 
            : streak === 1
            ? 'Great start! Keep going!'
            : `Amazing! You've logged outcomes for ${streak} consecutive days!`}
        </p>
      </div>
    </div>
  );
};
