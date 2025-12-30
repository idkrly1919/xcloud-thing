
// UI Interactions and State Management

// Initialize the dashboard
function initDashboard() {
    // Update time immediately and then every second
    updateTime();
    setInterval(updateTime, 1000);

    // Setup event listeners for settings and navigation
    setupEventListeners();

    console.log("Dashboard initialized 1:1 mode");
}

function updateTime() {
    const timeEl = document.getElementById('currentTime');
    if (timeEl) {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        timeEl.textContent = `${hours}:${minutes}`;
    }
}

function setupEventListeners() {
    // Settings Button
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsPanel = document.getElementById('settingsPanel');
    const closeSettings = document.getElementById('closeSettings');

    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener('click', () => {
            settingsPanel.classList.remove('hidden');
            // Visual feedback
            settingsBtn.style.transform = "scale(0.9)";
            setTimeout(() => settingsBtn.style.transform = "scale(1)", 100);
        });
    }

    if (closeSettings) {
        closeSettings.addEventListener('click', () => {
            settingsPanel.classList.add('hidden');
        });
    }

    // Click outside to close settings
    window.addEventListener('click', (e) => {
        if (e.target === settingsPanel) {
            settingsPanel.classList.add('hidden');
        }
    });

    // Game Tile Clicks (Launch Stream)
    document.querySelectorAll('.game-card, .feature-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title') || card.querySelector('h3')?.textContent || 'Game';
            launchGame(title);
        });
    });
}

function launchGame(title) {
    console.log("Launching:", title);

    // Vibration feedback
    if (window.controllerManager) {
        Object.keys(window.controllerManager.controllers).forEach(index => {
            window.controllerManager.vibrate(parseInt(index), 100, 0.5, 0.5);
        });
    }

    // Navigate to stream page
    // Encode title for URL
    window.location.href = `stream.html?game=demo&name=${encodeURIComponent(title)}`;
}

// Show Library (My Games & Apps)
function showLibrary() {
    alert("Opening My Games & Apps...");
}

// Expose toast function
function showToast(message) {
    // Create toast element on the fly
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 40px;
        right: 40px;
        background: #107C10;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideUp 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.5s';
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// Export
window.ui = {
    initDashboard,
    showToast
};

// Auto-init when dashboard becomes visible
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.id === 'dashboard' && !mutation.target.classList.contains('hidden')) {
            initDashboard();
        }
    });
});

const dashboard = document.getElementById('dashboard');
if (dashboard) {
    observer.observe(dashboard, { attributes: true, attributeFilter: ['class'] });
}
