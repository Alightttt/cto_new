import { useState } from 'react';
import { User } from '../../types';

interface NotificationSettingsProps {
  user: User;
  onUpdate: (preferences: Partial<User>) => Promise<User>;
}

export const NotificationSettings = ({ user, onUpdate }: NotificationSettingsProps) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handlePreferenceChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLoading(true);
    setMessage('');
    try {
      await onUpdate({ notification_preference: e.target.value as 'email' | 'in_app' | 'both' });
      setMessage('Preferences updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update preferences');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (field: 'email_notifications_enabled' | 'in_app_notifications_enabled') => {
    setLoading(true);
    setMessage('');
    try {
      await onUpdate({ [field]: !user[field] });
      setMessage('Preferences updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update preferences');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl">
      <h2 className="text-2xl font-bold mb-6">Notification Settings</h2>
      
      {message && (
        <div className={`mb-4 p-3 rounded ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notification Preference
          </label>
          <select
            value={user.notification_preference}
            onChange={handlePreferenceChange}
            disabled={loading}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          >
            <option value="email">Email Only</option>
            <option value="in_app">In-App Only</option>
            <option value="both">Both Email and In-App</option>
          </select>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h3 className="font-medium text-gray-900">Email Notifications</h3>
            <p className="text-sm text-gray-500">Receive reminder emails for session follow-ups</p>
          </div>
          <button
            onClick={() => handleToggle('email_notifications_enabled')}
            disabled={loading}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 ${
              user.email_notifications_enabled ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                user.email_notifications_enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h3 className="font-medium text-gray-900">In-App Notifications</h3>
            <p className="text-sm text-gray-500">Show notifications within the application</p>
          </div>
          <button
            onClick={() => handleToggle('in_app_notifications_enabled')}
            disabled={loading}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 ${
              user.in_app_notifications_enabled ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                user.in_app_notifications_enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
