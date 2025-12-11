'use client'

import { useSession } from 'next-auth/react'
import { useState } from 'react'
import AuthButtons from '../components/auth/AuthButtons'
import UserProfile from '../components/auth/UserProfile'
import GuestLogin from '../components/auth/GuestLogin'

export default function Home() {
  const { data: session, status } = useSession()
  const [showGuestLogin, setShowGuestLogin] = useState(false)

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Authentication System
        </h1>
        <p className="text-lg text-gray-600">
          Sign in with Email, Google, GitHub, or continue as guest
        </p>
      </div>

      {session ? (
        <div className="space-y-6">
          <UserProfile session={session} />
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setShowGuestLogin(!showGuestLogin)}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              {showGuestLogin ? 'Hide Guest Login' : 'Try Guest Login'}
            </button>
          </div>
          {showGuestLogin && <GuestLogin />}
        </div>
      ) : (
        <div className="space-y-8">
          <AuthButtons />
          <div className="text-center">
            <p className="text-gray-500 mb-4">Or continue without an account</p>
            <GuestLogin />
          </div>
        </div>
      )}
    </div>
  )
}
