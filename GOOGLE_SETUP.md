# Google OAuth Setup Guide

## Prerequisites
1. A Google Cloud Console account
2. A Google Cloud Project

## Setup Steps

### 1. Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API and Google OAuth2 API

### 2. Configure OAuth Consent Screen
1. Go to "APIs & Services" > "OAuth consent screen"
2. Choose "External" user type
3. Fill in the required information:
   - App name: "TOSBS Admin"
   - User support email: Your email
   - Developer contact information: Your email
4. Add scopes: `email`, `profile`
5. Add test users if needed

### 3. Create OAuth 2.0 Credentials
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "OAuth 2.0 Client IDs"
3. Choose "Web application"
4. Add authorized JavaScript origins:
   - `http://localhost:5173` (for development)
   - `http://localhost:3000` (if using different port)
   - Your production domain
5. Add authorized redirect URIs:
   - `http://localhost:5173`
   - `http://localhost:3000`
   - Your production domain
6. Copy the Client ID

### 4. Configure Environment Variables
Create a `.env` file in your project root and add:

```env
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
VITE_API_BASE_URL=http://localhost:3000/api
```

### 5. Backend Integration
Your backend needs to handle Google OAuth authentication. The frontend will send:
- `googleToken`: The access token from Google
- `googleUser`: User information from Google
- `isGoogleAuth`: Boolean flag indicating Google authentication

### 6. Testing
1. Start your development server
2. Go to the login page
3. Click "Continue with Google"
4. Complete the Google OAuth flow

## Troubleshooting

### Common Issues:
1. **"Google Sign-In not available"**: Make sure the Google script is loaded
2. **"Invalid client_id"**: Check your Google Client ID in environment variables
3. **CORS errors**: Ensure your domain is added to authorized origins
4. **Redirect URI mismatch**: Verify redirect URIs in Google Console

### Security Notes:
- Never commit your `.env` file to version control
- Use environment variables for all sensitive configuration
- Implement proper token validation on your backend
- Consider implementing refresh token logic for better UX
