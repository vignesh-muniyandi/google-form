# Google OAuth Setup Guide

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Select a Project" → "New Project"
3. Enter project name: `Intern Form App`
4. Click "Create"
5. Wait for project to be created

## Step 2: Enable Google OAuth APIs

1. In Google Cloud Console, search for "OAuth consent screen"
2. Click "OAuth consent screen" in left sidebar
3. Select "External" user type
4. Click "Create"
5. Fill in the form:
   - App name: `Intern Details Form`
   - User support email: your email
   - Developer contact: your email
6. Click "Save and Continue"
7. On "Scopes" page, click "Save and Continue" (default scopes are fine)
8. Click "Save and Continue" on Test users page (optional to add test users)
9. Review and click "Back to Dashboard"

## Step 3: Create OAuth 2.0 Credentials

1. Go to "Credentials" in left sidebar
2. Click "Create Credentials" → "OAuth client ID"
3. Select "Web application"
4. Fill in:
   - Name: `Intern Form Frontend`
5. Under "Authorized redirect URIs", add:
   - `http://localhost:5173` (for local development)
   - `http://localhost:3000` (if using different port)
   - Your production URL when deployed
6. Click "Create"
7. Copy the **Client ID** (you'll need this)

## Step 4: Configure Frontend Environment

1. Create `.env` file in `/frontend` directory:

```
VITE_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE
```

2. Replace `YOUR_CLIENT_ID_HERE` with the Client ID from Step 3

3. Update `src/main.jsx` to use the Client ID:

```javascript
const GOOGLE_CLIENT_ID = process.env.VITE_GOOGLE_CLIENT_ID
```

## Step 5: Test Locally

1. Start both frontend and backend:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

2. Open `http://localhost:5173`
3. You should see the "Switch account" button
4. Clicking it should open Google account chooser
5. Select your Google account
6. Form header should show your Google email

## Important Notes

- Always use `prompt: "select_account"` to show account chooser every time
- Never use `prompt: "login"` - this auto-logs in the previous account
- Form data persists when switching accounts
- User email is saved to localStorage for persistence across sessions
- Never commit your `.env` file with real Client ID to version control

## Troubleshooting

### Button doesn't work:
- Check that `VITE_GOOGLE_CLIENT_ID` is set correctly
- Verify your Client ID in Google Cloud Console Credentials page
- Make sure `http://localhost:5173` is in authorized redirect URIs

### "Popup closed by user":
- This is normal when user cancels the login
- An error message will display in the form

### Email not persisting:
- Check browser localStorage is enabled
- Clear localStorage if switching between different accounts

## Production Deployment

Before deploying to production:

1. Update authorized redirect URIs to include your production URL
2. Set `VITE_GOOGLE_CLIENT_ID` environment variable on hosting platform
3. Ensure HTTPS is enabled (Google OAuth requires it)
4. Remove `http://localhost:*` from authorized URIs
