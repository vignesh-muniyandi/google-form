# Intern Details Form - OAuth Integration Guide

## Overview

This guide provides complete instructions for setting up Google OAuth 2.0 account switching with real Google accounts. The implementation includes:

- ✅ Real Google account authentication
- ✅ Account switching UI (shows account selector every time)
- ✅ Form data persistence during account switching
- ✅ Email persistence across page refreshes
- ✅ Automatic profile fetching (name, picture)
- ✅ Optional backend token verification for production

## Architecture

### Frontend Components

**AccountSection.jsx** - OAuth handler component
- Implements `useGoogleLogin({ prompt: "select_account" })`
- Fetches user profile from Google API
- Manages account switching UI
- Persists email to localStorage
- Handles error states

**HeaderCard.jsx** - Form header with account management
- Displays form title and account info
- Renders AccountSection component
- Shows current logged-in email and picture

**App.jsx** - Application state management
- Manages `userEmail` and `userProfile` state
- Persists OAuth data to localStorage
- Maintains form data during account switches
- Passes OAuth state down to HeaderCard

**main.jsx** - OAuth provider wrapper
- Wraps App with GoogleOAuthProvider
- Supplies Google Client ID to all components

### Backend Components (Optional)

**authRoutes.js** - OAuth verification endpoints
- POST `/api/auth/verify-token` - Verify token with Google servers
- POST `/api/auth/user-profile` - Get user profile using access token

**authController.js** - Token verification logic
- Server-side token validation
- User profile fetching for extra security

## Setup Instructions

### Step 1: Get Google Client ID

1. Open [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project: "Intern Form App"
3. Enable Google OAuth APIs:
   - Navigate to "OAuth consent screen"
   - Select "External" user type
   - Fill app name: "Intern Details Form"
   - Add your email as support/developer contact
4. Create OAuth 2.0 credentials:
   - Go to "Credentials" → "Create Credentials" → "OAuth client ID"
   - Select "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:5173`
     - `http://localhost:3000` (if different port)
   - Copy the **Client ID**

### Step 2: Configure Frontend

1. Create `.env` file in `/frontend` directory:

```env
VITE_GOOGLE_CLIENT_ID=your_client_id_here
```

Replace `your_client_id_here` with the Client ID from Google Cloud Console.

2. Restart frontend dev server:

```bash
cd frontend
npm run dev
```

Vite will automatically read the `.env` file and make it available as `process.env.VITE_GOOGLE_CLIENT_ID`.

### Step 3: Verify Installation

Check that all files are in place:

```
frontend/
├── .env                           # New - with VITE_GOOGLE_CLIENT_ID
├── src/
│   ├── main.jsx                   # Updated - with GoogleOAuthProvider
│   ├── App.jsx                    # Updated - OAuth state management
│   └── components/
│       ├── AccountSection.jsx     # New - OAuth handler
│       └── HeaderCard.jsx         # Updated - uses AccountSection

backend/
├── server.js                      # Updated - auth routes registered
├── routes/
│   └── authRoutes.js              # New - optional token verification
└── controllers/
    └── authController.js          # New - token verification logic
```

## Testing OAuth Integration

### Local Testing (Development)

1. **Start both servers:**

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

2. **Open browser:**
   - Navigate to `http://localhost:5173`
   - You should see the form with "Switch account" button in header

3. **Test account switching:**
   - Click "Switch account" button
   - Google account chooser should appear
   - Select a Gmail account and authenticate
   - Header should show your selected email
   - Form data should remain intact

4. **Test persistence:**
   - Refresh page (F5 or Cmd+R)
   - Your email should still be visible in header
   - Form data should be preserved

5. **Test account switching:**
   - Click "Switch account" again
   - Select a different Google account
   - Header email should update
   - Form fields should retain previous data

### Production Testing Checklist

Before deploying to production:

- [ ] Client ID added to production `.env`
- [ ] Production URL added to Google OAuth console authorized URIs
- [ ] HTTPS enabled (Google OAuth requires HTTPS in production)
- [ ] localStorage is cleared on new deployments if needed
- [ ] Backend token verification endpoints tested (optional)
- [ ] Error handling tested (invalid token, network issues)
- [ ] Multiple account switching tested

## API Endpoints

### Frontend OAuth Flow

```
User clicks "Switch account" button
    ↓
useGoogleLogin({ prompt: "select_account" }) triggered
    ↓
Google account chooser popup appears
    ↓
User selects account
    ↓
Google returns access token
    ↓
Frontend calls Google API: /oauth2/v3/userinfo
    ↓
Get email, name, picture
    ↓
Update App state + localStorage
    ↓
HeaderCard displays new email
```

### Optional Backend Verification (Production)

**Verify Token:**
```bash
POST /api/auth/verify-token
Content-Type: application/json

{
  "token": "access_token_from_google"
}

Response:
{
  "success": true,
  "data": {
    "email": "user@gmail.com",
    "emailVerified": true,
    "expiresIn": 3600
  }
}
```

**Get User Profile:**
```bash
POST /api/auth/user-profile
Content-Type: application/json

{
  "accessToken": "access_token_from_google"
}

Response:
{
  "success": true,
  "data": {
    "email": "user@gmail.com",
    "name": "User Name",
    "picture": "https://..."
  }
}
```

To use these endpoints from AccountSection.jsx:

```javascript
// After getting token from useGoogleLogin
const response = await axios.post('http://localhost:5000/api/auth/verify-token', {
  token: response.access_token
})
```

## Environment Variables

### Frontend (.env)

```
VITE_GOOGLE_CLIENT_ID=your_client_id_from_google_cloud_console
```

**Note**: Vite prefixes environment variables with `VITE_` by default. Access in code as:
```javascript
process.env.VITE_GOOGLE_CLIENT_ID
```

### Backend (.env)

No additional OAuth variables needed - backend endpoints are optional and will work with any access token.

## Troubleshooting

### "Button doesn't show OAuth popup"

**Causes & Solutions:**
1. Client ID not set correctly
   - Verify `VITE_GOOGLE_CLIENT_ID` in frontend `.env`
   - Check Client ID matches exactly from Google Cloud Console
   
2. Authorized redirect URIs not configured
   - Add `http://localhost:5173` to Google OAuth console
   - For production, add your domain

3. Frontend dev server not restarted
   - Stop and restart `npm run dev` after updating `.env`

### "Email doesn't persist after refresh"

**Causes & Solutions:**
1. localStorage disabled in browser
   - Enable localStorage in browser settings
   - Check DevTools → Application → LocalStorage

2. Cookies/site data cleared
   - Don't clear site data when clearing cache
   
3. useEffect not triggering on mount
   - Check browser console for errors
   - Verify localStorage has `email` and `name` keys

### "Can't switch accounts - stuck on same account"

**Solution**: Must use `prompt: "select_account"`
- Current implementation already uses this
- Each click of "Switch account" should show account chooser
- If not working, check AccountSection.jsx has correct useGoogleLogin config

### "Form data disappears when switching accounts"

**This should NOT happen** - form data is independent of OAuth state
- Check that form inputs maintain their state
- Verify no unintended App component re-renders
- Open browser DevTools → Performance to check for re-renders

### "Backend token verification fails"

**Solution**: Optional endpoints are for production use
- Not required for development
- Use if you want server-side token validation
- Ensure backend is running on port 5000
- Check CORS is enabled for your frontend domain

## Security Notes

### Current Implementation (Frontend-Only)

The current setup validates OAuth tokens client-side by calling Google's API directly. This is safe for:
- User profile fetching (public data)
- Form submission with email verification
- Account switching and persistence

### Production Recommendations

1. **Use Backend Token Verification**
   - Don't rely only on client-side OAuth validation
   - Use `/api/auth/verify-token` to verify tokens server-side
   - This prevents token forgery

2. **HTTPS Required**
   - Google OAuth requires HTTPS in production
   - Never expose Client Secret (not used in this setup)
   - Use only Client ID (public) for frontend

3. **Token Expiration**
   - Google access tokens expire (default 3600 seconds)
   - Current implementation handles this gracefully
   - User can click "Switch account" again to refresh token

4. **Form Submission**
   - Current setup sends email with form data
   - Consider validating email server-side
   - Optional: Store OAuth token with form submission for audit trail

## File Structure Summary

```
form/
├── frontend/
│   ├── .env                          # VITE_GOOGLE_CLIENT_ID
│   ├── src/
│   │   ├── main.jsx                  # GoogleOAuthProvider wrapper
│   │   ├── App.jsx                   # userEmail, userProfile state
│   │   └── components/
│   │       ├── AccountSection.jsx    # OAuth login/switch account
│   │       ├── HeaderCard.jsx        # Account display
│   │       ├── InputField.jsx
│   │       ├── FileUploadField.jsx
│   │       └── Footer.jsx
│   ├── GOOGLE_OAUTH_SETUP.md         # Quick setup guide
│   └── README.md
│
├── backend/
│   ├── server.js                     # Auth routes registered
│   ├── routes/
│   │   ├── internRoutes.js
│   │   └── authRoutes.js             # Token verification (optional)
│   ├── controllers/
│   │   ├── internController.js
│   │   └── authController.js         # Token verification (optional)
│   ├── models/
│   │   └── Intern.js
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── upload.js
│   ├── uploads/
│   ├── .env
│   └── package.json
│
└── README.md
```

## Next Steps

1. **Get Client ID** from Google Cloud Console (see Step 1 above)
2. **Add to .env** file in frontend directory
3. **Restart frontend** dev server
4. **Test locally** using the testing checklist above
5. **Deploy to production** when ready (update .env and OAuth console URIs)

## Support

For issues or questions:
1. Check Troubleshooting section above
2. Review browser console (F12 → Console tab) for error messages
3. Check network tab (F12 → Network) for failed requests
4. Verify all files created and updated correctly
5. Ensure both frontend and backend servers are running

---

Last Updated: Current Session
OAuth Implementation: Complete ✅
Testing Status: Ready for Local Testing
Production Status: Ready (awaiting Client ID configuration)
