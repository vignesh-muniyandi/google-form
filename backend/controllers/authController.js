// Optional: Backend endpoint to verify Google OAuth tokens
// Use this for production to securely verify tokens server-side

import axios from 'axios'

// Verify Google OAuth token with Google's servers
export const verifyGoogleToken = async (req, res) => {
  try {
    const { token } = req.body

    if (!token) {
      return res.status(400).json({
        success: false,
        message: 'Token is required',
      })
    }

    // Call Google tokeninfo endpoint to verify token
    const response = await axios.get(`https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=${token}`)

    const { email, email_verified, expires_in } = response.data

    if (!email_verified) {
      return res.status(401).json({
        success: false,
        message: 'Email not verified',
      })
    }

    // Token is valid, return user info
    return res.status(200).json({
      success: true,
      data: {
        email,
        emailVerified: email_verified,
        expiresIn: expires_in,
      },
    })
  } catch (error) {
    console.error('Token verification error:', error.message)

    if (error.response?.status === 400) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired token',
      })
    }

    res.status(500).json({
      success: false,
      message: 'Token verification failed',
    })
  }
}

// Get user profile info from Google using access token
export const getGoogleUserProfile = async (req, res) => {
  try {
    const { accessToken } = req.body

    if (!accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Access token is required',
      })
    }

    // Fetch user profile from Google userinfo API
    const response = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    const { email, name, picture } = response.data

    return res.status(200).json({
      success: true,
      data: {
        email,
        name,
        picture,
      },
    })
  } catch (error) {
    console.error('Error fetching user profile:', error.message)

    if (error.response?.status === 401) {
      return res.status(401).json({
        success: false,
        message: 'Invalid access token',
      })
    }

    res.status(500).json({
      success: false,
      message: 'Failed to fetch user profile',
    })
  }
}
