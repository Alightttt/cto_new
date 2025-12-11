'use client'

import { signOut } from 'next-auth/react'
import { useState } from 'react'

interface UserProfileProps {
  session: any
}

export default function UserProfile({ session }: UserProfileProps) {
  const [isUpdating, setIsUpdating] = useState(false)

  const handleSignOut = async () => {
    try {
      await signOut({ callbackUrl: '/' })
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  const handleUpdatePreferences = async (newPreferences: any) => {
    setIsUpdating(true)
    try {
      const response = await fetch('/api/users/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ preferences: newPreferences }),
      })

      if (!response.ok) {
        throw new Error('Failed to update preferences')
      }

      // Refresh the page to reflect changes
      window.location.reload()
    } catch (error) {
      console.error('Error updating preferences:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  const toggleTheme = () => {
    const currentTheme = session.user.preferences?.theme || 'light'
    const newTheme = currentTheme === 'light' ? 'dark' : 'light'
    handleUpdatePreferences({
      ...session.user.preferences,
      theme: newTheme
    })
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center space-x-4 mb-6">
        {session.user.image && (
          <img
            src={session.user.image}
            alt={session.user.name || 'User'}
            className="w-16 h-16 rounded-full"
          />
        )}
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">
            {session.user.name || 'Anonymous User'}
          </h2>
          <p className="text-gray-600">{session.user.email}</p>
          <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mt-1">
            {session.user.auth_provider}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-t pt-4">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Preferences</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Theme</span>
              <button
                onClick={toggleTheme}
                disabled={isUpdating}
                className={`px-3 py-1 rounded-md text-sm ${
                  (session.user.preferences?.theme || 'light') === 'dark'
                    ? 'bg-gray-800 text-white'
                    : 'bg-gray-200 text-gray-800'
                }`}
              >
                {(session.user.preferences?.theme || 'light') === 'dark' ? '🌙 Dark' : '☀️ Light'}
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Language</span>
              <select
                value={session.user.preferences?.language || 'en'}
                onChange={(e) => handleUpdatePreferences({
                  ...session.user.preferences,
                  language: e.target.value
                })}
                disabled={isUpdating}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-700">Notifications</span>
              <input
                type="checkbox"
                checked={session.user.preferences?.notifications ?? true}
                onChange={(e) => handleUpdatePreferences({
                  ...session.user.preferences,
                  notifications: e.target.checked
                })}
                disabled={isUpdating}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <button
            onClick={handleSignOut}
            className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}