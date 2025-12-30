# Xbox Cloud Gaming Frontend

A fully functional Xbox Series X-inspired cloud gaming frontend with Microsoft authentication, game streaming, and controller support with vibration feedback.

## Features

- ✅ **Microsoft OAuth Authentication** - Secure login with MSAL.js
- ✅ **Xbox Series X UI** - Authentic dashboard with glassmorphism effects
- ✅ **Game Streaming** - Integration with Xbox Cloud Gaming backend
- ✅ **Controller Support** - Full gamepad support with vibration/haptic feedback
- ✅ **Premium Design** - Smooth animations and modern aesthetics
- ✅ **Responsive Layout** - Works on desktop and mobile

## Setup

### 1. Microsoft OAuth Configuration

To enable authentication, you need to register an Azure AD application:

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to "App registrations" → "New registration"
3. Set redirect URI to your domain (e.g., `http://localhost` for local testing)
4. Copy the **Application (client) ID**
5. Open `auth.js` and replace `'YOUR_CLIENT_ID'` with your client ID

### 2. Running Locally

Simply open `index.html` in a web browser. For best results, use a local web server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

Then navigate to `http://localhost:8000`

### 3. Controller Setup

- Connect an Xbox controller via USB or Bluetooth
- The application will automatically detect it
- Press buttons to feel vibration feedback
- Click the controller icon to see connection status

## Files

- `index.html` - Main dashboard
- `stream.html` - Game streaming page
- `styles.css` - Complete styling system
- `auth.js` - Microsoft authentication
- `controller.js` - Gamepad support with vibration
- `game-data.js` - Game library data
- `ui.js` - UI interactions
- `stream.js` - Stream management

## Usage

1. **Login** - Click "Sign in with Microsoft"
2. **Browse Games** - Explore the dashboard
3. **Launch Game** - Click any game tile to start streaming
4. **Controller** - Use your Xbox controller for navigation and feel the haptic feedback
5. **Settings** - Click the settings icon to adjust quality and vibration

## Notes

- The frontend is fully functional with UI, controller support, and vibration working
- Actual game streaming requires production Xbox Cloud Gaming API credentials
- Controller vibration uses the Gamepad API's dual-rumble actuator
- Microsoft authentication requires Azure AD app registration

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari (limited gamepad support)

Requires modern browser with Gamepad API and Vibration Actuator support.

## Credits

Built with love for Xbox Cloud Gaming 💚
