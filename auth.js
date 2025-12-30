// Microsoft Authentication using MSAL.js

// MSAL Configuration
// NOTE: Replace 'YOUR_CLIENT_ID' with your actual Azure AD application client ID
const msalConfig = {
    auth: {
        clientId: 'YOUR_CLIENT_ID', // Replace this with your new Azure Client ID
        authority: 'https://login.microsoftonline.com/consumers',
        redirectUri: window.location.origin
    },
    cache: {
        cacheLocation: 'localStorage',
        storeAuthStateInCookie: false
    }
};

// Scopes for Xbox authentication
const loginRequest = {
    scopes: ['XboxLive.signin', 'XboxLive.offline_access', 'User.Read']
};

let msalInstance;

// Initialize authentication
async function initAuth() {
    try {
        msalInstance = new msal.PublicClientApplication(msalConfig);
        await msalInstance.initialize();

        // Handle redirect hash if present
        await msalInstance.handleRedirectPromise();

        // Check if user is already logged in
        const accounts = msalInstance.getAllAccounts();
        if (accounts.length > 0) {
            handleLoginSuccess(accounts[0]);
        } else {
            showLoginScreen();
        }
    } catch (error) {
        console.error('Auth initialization error:', error);
        showLoginScreen();
    }
}

// Login function
async function login() {
    if (!msalInstance) {
        showError('Authentication service not ready. Refresh the page.');
        return;
    }

    try {
        const response = await msalInstance.loginPopup(loginRequest);
        handleLoginSuccess(response.account);
    } catch (error) {
        console.error('Login error:', error);
        const errorEl = document.getElementById('loginError');

        if (error.message && error.message.includes('unauthorized_client')) {
            errorEl.innerHTML = `
                <strong>Configuration Error:</strong><br>
                The Client ID is invalid or not enabled for personal accounts.<br><br>
                Please create a free app in Azure Portal and update 'auth.js'.
            `;
        } else {
            errorEl.textContent = `Login failed: ${error.message || 'Unknown error'}`;
        }
    }
}

// Handle successful login
async function handleLoginSuccess(account) {
    console.log('Logged in:', account);

    // Update UI profile
    updateUIWithProfile({
        displayName: account.name,
        userPrincipalName: account.username
    });

    showDashboard();

    // Welcome vibration
    if (window.controllerManager) {
        Object.keys(window.controllerManager.controllers).forEach(index => {
            window.controllerManager.pulseVibration(parseInt(index), 2, 80, 120);
        });
    }
}

// Update UI with user profile
function updateUIWithProfile(profile) {
    const gamertagEls = document.querySelectorAll('.gamertag');
    gamertagEls.forEach(el => el.textContent = profile.displayName || 'Player');

    // For specific IDs in the new layout
    const gamertagEl = document.getElementById('gamertag');
    if (gamertagEl) gamertagEl.textContent = profile.displayName || 'Player';

    const avatarEl = document.getElementById('profileAvatar');
    if (avatarEl) {
        // Fallback avatar
        const initials = (profile.displayName || 'U').split(' ').map(n => n[0]).join('').toUpperCase();
        avatarEl.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(initials)}&background=107C10&color=fff&size=128`;
    }
}

// Logout
async function logout() {
    if (msalInstance) {
        await msalInstance.logoutPopup();
    }
    window.location.reload();
}

function showLoginScreen() {
    document.getElementById('loginScreen')?.classList.remove('hidden');
    document.getElementById('dashboard')?.classList.add('hidden');
}

function showDashboard() {
    document.getElementById('loginScreen')?.classList.add('hidden');
    document.getElementById('dashboard')?.classList.remove('hidden');
}

function showError(message) {
    const errorEl = document.getElementById('loginError');
    if (errorEl) errorEl.innerHTML = message;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('loginBtn')?.addEventListener('click', login);
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
    initAuth();
});

window.auth = { login, logout };
