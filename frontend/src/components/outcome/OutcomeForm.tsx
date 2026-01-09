import { useState } from 'react';
import { CreateOutcomeLogInput } from '../../types';

interface OutcomeFormProps {
  userId: number;
  sessionId: number;
  onSubmit: (data: CreateOutcomeLogInput) => Promise<void>;
  onCancel?: () => void;
}

export const OutcomeForm = ({ userId, sessionId, onSubmit, onCancel }: OutcomeFormProps) => {
  const [followedPlan, setFollowedPlan] = useState<boolean | null>(null);
  const [regretLevel, setRegretLevel] = useState(5);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (followedPlan === null) {
      setError('Please indicate if you followed the plan');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await onSubmit({
        session_id: sessionId,
        user_id: userId,
        followed_plan: followedPlan,
        regret_level: regretLevel,
        notes: notes.trim() || undefined,
      });
      
      setFollowedPlan(null);
      setRegretLevel(5);
      setNotes('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit outcome');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Log Session Outcome</h2>

      {error && (
        <div className="mb-4 p-3 rounded bg-red-100 text-red-800">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Did you follow your plan?
          </label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setFollowedPlan(true)}
              className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
                followedPlan === true
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-300 hover:border-green-300'
              }`}
            >
              ✓ Yes
            </button>
            <button
              type="button"
              onClick={() => setFollowedPlan(false)}
              className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
                followedPlan === false
                  ? 'border-red-500 bg-red-50 text-red-700'
                  : 'border-gray-300 hover:border-red-300'
              }`}
            >
              ✗ No
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Regret Level: {regretLevel}/10
          </label>
          <input
            type="range"
            min="0"
            max="10"
            value={regretLevel}
            onChange={(e) => setRegretLevel(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #10b981 0%, #ef4444 100%)`
            }}
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>No Regret</span>
            <span>High Regret</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notes (optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            placeholder="Add any thoughts or reflections about this session..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading || followedPlan === null}
            className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
          >
            {loading ? 'Submitting...' : 'Submit Outcome'}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={loading}
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 font-medium transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
};
