import { useState } from 'react';
import { Dashboard } from './components/dashboard/Dashboard';
import { OutcomeForm } from './components/outcome/OutcomeForm';
import { NotificationSettings } from './components/notifications/NotificationSettings';
import { useUser } from './hooks/useUser';
import { useOutcomeLogs } from './hooks/useOutcomeLogs';
import { useSessions } from './hooks/useSessions';

type View = 'dashboard' | 'log-outcome' | 'notifications';

function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const userId = 1;
  
  const { user, updateNotificationPreferences } = useUser(userId);
  const { createOutcomeLog, refetch: refetchOutcomeLogs } = useOutcomeLogs(userId);
  const { sessions } = useSessions(userId);

  const handleOutcomeSubmit = async (data: any) => {
    await createOutcomeLog(data);
    await refetchOutcomeLogs();
    setCurrentView('dashboard');
  };

  const incompleteSessions = sessions.filter(s => !s.completed);
  const mostRecentSession = incompleteSessions[0];

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Outcome Tracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentView('log-outcome')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'log-outcome'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Log Outcome
              </button>
              <button
                onClick={() => setCurrentView('notifications')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'notifications'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Notifications
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-8">
        {currentView === 'dashboard' && <Dashboard userId={userId} />}
        
        {currentView === 'log-outcome' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {mostRecentSession ? (
              <OutcomeForm
                userId={userId}
                sessionId={mostRecentSession.id}
                onSubmit={handleOutcomeSubmit}
                onCancel={() => setCurrentView('dashboard')}
              />
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-600 mb-4">No sessions available to log outcomes for.</p>
                <p className="text-sm text-gray-500">Sessions will appear here after they are scheduled.</p>
              </div>
            )}
          </div>
        )}
        
        {currentView === 'notifications' && user && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <NotificationSettings
              user={user}
              onUpdate={updateNotificationPreferences}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
