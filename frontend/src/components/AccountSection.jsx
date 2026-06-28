import React, { useState, useEffect } from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import { CloudUpload } from 'lucide-react'
import axios from 'axios'

const AccountSection = ({ userEmail, userProfile, setUserEmail, setUserProfile, setUserAccessToken, googleOAuthConfigured }) => {
  return (
    <ConfiguredAccountSection
      userEmail={userEmail}
      userProfile={userProfile}
      setUserEmail={setUserEmail}
      setUserProfile={setUserProfile}
      setUserAccessToken={setUserAccessToken}
      googleOAuthConfigured={googleOAuthConfigured}
    />
  )
}

const ConfiguredAccountSection = ({ userEmail, userProfile, setUserEmail, setUserProfile, setUserAccessToken, googleOAuthConfigured }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Initialize stored email from localStorage on mount
  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail')
    if (storedEmail && !userEmail) {
      setUserEmail(storedEmail)
    }
  }, [])

  // Google OAuth login handler with account selection
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      try {
        setLoading(true)
        setError('')

        // Exchange authorization code for access token
        // or use the access token directly to fetch user info
        const accessToken = codeResponse.access_token

        // Fetch user profile from Google userinfo API
        const response = await axios.get(
          'https://www.googleapis.com/oauth2/v3/userinfo',
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        )

        const { email, name, picture } = response.data

        // Update React state
        setUserEmail(email)
        setUserProfile({ email, name, picture })
        setUserAccessToken(accessToken)

        // Persist to localStorage
        localStorage.setItem('userEmail', email)
        localStorage.setItem('userName', name)
        localStorage.setItem('userPicture', picture)
        localStorage.setItem('userAccessToken', accessToken)

        console.log('Account switched successfully:', { email, name })
      } catch (err) {
        console.error('Error fetching user info:', err)
        setError('Failed to fetch account information. Please try again.')
      } finally {
        setLoading(false)
      }
    },
    onError: (error) => {
      console.error('Google login error:', error)
      setError('Failed to switch account. Please try again.')
      setLoading(false)
    },
    ux_mode: 'popup',
    flow: 'implicit',
    prompt: 'select_account',
    scope: 'openid profile email',
  })

  const applyAccountSelection = (email, name = '', picture = '') => {
    const normalizedEmail = (email || '').trim()
    if (!normalizedEmail) return

    const normalizedName = (name || '').trim()

    setUserEmail(normalizedEmail)
    setUserProfile({ email: normalizedEmail, name: normalizedName, picture })
    setUserAccessToken('')

    localStorage.setItem('userEmail', normalizedEmail)
    localStorage.setItem('userName', normalizedName)
    localStorage.setItem('userPicture', picture)
    localStorage.setItem('userAccessToken', '')
  }

  const handleManualAccountSwitch = () => {
    const currentEmail = userEmail || localStorage.getItem('userEmail') || ''
    const email = window.prompt('Enter the email to use for this form:', currentEmail)

    if (!email) {
      return
    }

    const name = window.prompt('Enter a display name (optional):', userProfile?.name || email.split('@')[0] || '') || ''
    applyAccountSelection(email, name, '')
    setError('')
  }

  const handleSwitchClick = () => {
    setError('')

    if (!googleOAuthConfigured) {
      handleManualAccountSwitch()
      return
    }

    handleGoogleLogin()
  }

  return (
    <div className="rounded-[8px] border border-[#dadce0] bg-[#f8f9fa] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {userProfile?.picture ? (
            <img src={userProfile.picture} alt={userProfile.name || 'avatar'} className="h-8 w-8 rounded-full border border-[#e0e0e0] object-cover" />
          ) : null}
          <div>
            <p className="user-account-line">{userProfile?.email || userEmail || 'Not signed in'}</p>
            {userProfile?.name && <p className="small-muted">{userProfile.name}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleSwitchClick}
            disabled={loading}
            type="button"
            className="text-[14px] text-[#1a73e8] hover:underline font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Switching...' : 'Switch account'}
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-2 text-[13px] text-[#5f6368]">
        <CloudUpload className="h-4 w-4 shrink-0 text-[#5f6368]" />
        <p>
          The name, email, and photo associated with your Google account will be recorded when you upload files and submit this form
        </p>
      </div>

      {!googleOAuthConfigured && (
        <div className="mt-3 rounded border border-amber-200 bg-amber-50 p-2 text-[12px] text-amber-700">
          Google sign-in is not configured yet, so the app is using a simple email fallback for account switching. Add a valid Google OAuth client ID to enable the popup flow.
        </div>
      )}

      {error && (
        <div className="mt-3 text-[12px] text-red-600 bg-red-50 border border-red-200 rounded p-2">
          {error}
        </div>
      )}
    </div>
  )
}

export default AccountSection
