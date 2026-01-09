'use client'

import { useState } from 'react'

export default function GuestLogin() {
  const [name, setName] = useState('')
  const [isCreatingGuest, setIsCreatingGuest] = useState(false)
  const [guestCreated, setGuestCreated] = useState(false)

  const handleCreateGuest = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    setIsCreatingGuest(true)
    try {
      const response = await fetch('/api/auth/create-guest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name }),
      })

      if (!response.ok) {
        throw new Error('Failed to create guest user')
      }

      const { success } = await response.json()
      
      if (success) {
        setGuestCreated(true)
        // Refresh the page to show the new session
        setTimeout(() => {
          window.location.reload()
        }, 1000)
      }
    } catch (error) {
      console.error('Error creating guest user:', error)
    } finally {
      setIsCreatingGuest(false)
    }
  }

  if (guestCreated) {
    return (
      <div className="max-w-md mx-auto bg-green-50 border border-green-200 rounded-lg p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-green-800 font-medium">Creating guest session...</p>
          <p className="text-green-600 text-sm mt-2">Please wait while we set up your guest account</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleCreateGuest} className="space-y-4">
        <div>
          <label htmlFor="guest-name" className="block text-sm font-medium text-gray-700 mb-2">
            Choose a display name
          </label>
          <input
            id="guest-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
            placeholder="Enter your name"
            maxLength={50}
          />
        </div>
        <button
          type="submit"
          disabled={isCreatingGuest || !name.trim()}
          className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isCreatingGuest ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Creating Guest Session...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Continue as Guest
            </>
          )}
        </button>
      </form>
      
      <div className="mt-4 p-4 bg-gray-50 rounded-md">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Guest Session Features:</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Temporary user account</li>
          <li>• Preferences saved locally</li>
          <li>• Convert to full account anytime</li>
          <li>• Data retained for 7 days</li>
        </ul>
      </div>
    </div>
  )
}