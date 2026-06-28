import express from 'express'
import { verifyGoogleToken, getGoogleUserProfile } from '../controllers/authController.js'

const router = express.Router()

// Optional: Verify Google OAuth token
// POST /api/auth/verify-token
// Body: { token: "access_token" }
router.post('/verify-token', verifyGoogleToken)

// Optional: Get user profile using access token
// POST /api/auth/user-profile
// Body: { accessToken: "access_token" }
router.post('/user-profile', getGoogleUserProfile)

export default router
