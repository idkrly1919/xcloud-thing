// Xbox Controller Support with Vibration

class ControllerManager {
    constructor() {
        this.controllers = {};
        this.vibrationEnabled = true;
        this.init();
    }

    init() {
        // Load vibration preference
        const vibrationSetting = localStorage.getItem('vibrationEnabled');
        if (vibrationSetting !== null) {
            this.vibrationEnabled = vibrationSetting === 'true';
        }

        // Listen for controller connection/disconnection
        window.addEventListener('gamepadconnected', (e) => this.onControllerConnected(e));
        window.addEventListener('gamepaddisconnected', (e) => this.onControllerDisconnected(e));

        // Start polling for controller input
        this.pollControllers();
    }

    onControllerConnected(event) {
        const gamepad = event.gamepad;
        this.controllers[gamepad.index] = gamepad;

        console.log(`Controller connected: ${gamepad.id}`);
        this.showToast(`Controller ${gamepad.index + 1} connected`);
        this.updateControllerBadge();

        // Welcome vibration
        this.vibrate(gamepad.index, 200, 0.3, 0.3);
    }

    onControllerDisconnected(event) {
        const gamepad = event.gamepad;
        delete this.controllers[gamepad.index];

        console.log(`Controller disconnected: ${gamepad.id}`);
        this.showToast(`Controller ${gamepad.index + 1} disconnected`);
        this.updateControllerBadge();
    }

    pollControllers() {
        // Get current gamepad states
        const gamepads = navigator.getGamepads ? navigator.getGamepads() : [];

        for (let i = 0; i < gamepads.length; i++) {
            if (gamepads[i]) {
                this.controllers[i] = gamepads[i];
                this.processInput(gamepads[i]);
            }
        }

        requestAnimationFrame(() => this.pollControllers());
    }

    processInput(gamepad) {
        // Button mapping for Xbox controller
        const buttons = {
            A: 0,           // A button
            B: 1,           // B button
            X: 2,           // X button
            Y: 3,           // Y button
            LB: 4,          // Left bumper
            RB: 5,          // Right bumper
            LT: 6,          // Left trigger
            RT: 7,          // Right trigger
            SELECT: 8,      // View/Select
            START: 9,       // Menu/Start
            LS: 10,         // Left stick button
            RS: 11,         // Right stick button
            DPAD_UP: 12,    // D-pad up
            DPAD_DOWN: 13,  // D-pad down
            DPAD_LEFT: 14,  // D-pad left
            DPAD_RIGHT: 15, // D-pad right
            XBOX: 16        // Xbox button
        };

        // Check for button presses and trigger vibration feedback
        for (let i = 0; i < gamepad.buttons.length; i++) {
            const button = gamepad.buttons[i];
            const pressed = button.pressed;
            const value = button.value;

            if (pressed && !button.wasPressed) {
                // Button just pressed
                this.onButtonPress(gamepad.index, i, value);
                button.wasPressed = true;
            } else if (!pressed) {
                button.wasPressed = false;
            }
        }

        // Process analog sticks
        const leftStickX = gamepad.axes[0];
        const leftStickY = gamepad.axes[1];
        const rightStickX = gamepad.axes[2];
        const rightStickY = gamepad.axes[3];

        // Apply deadzone
        const deadzone = 0.15;
        const processAxis = (value) => Math.abs(value) > deadzone ? value : 0;

        // You can use these for navigation or other features
        // For now, just log significant movements
        // console.log('Left stick:', processAxis(leftStickX), processAxis(leftStickY));
    }

    onButtonPress(controllerIndex, buttonIndex, value) {
        console.log(`Controller ${controllerIndex} - Button ${buttonIndex} pressed (${value})`);

        // Trigger haptic feedback for button presses
        const buttonNames = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT'];

        if (buttonIndex < 8) {
            // Face buttons and triggers - light vibration
            this.vibrate(controllerIndex, 50, 0.2, 0.2);
        } else if (buttonIndex >= 12 && buttonIndex <= 15) {
            // D-pad - very light vibration
            this.vibrate(controllerIndex, 30, 0.1, 0.1);
        } else if (buttonIndex === 9) {
            // Menu/Start button - stronger vibration
            this.vibrate(controllerIndex, 100, 0.4, 0.4);
        }

        // Emit custom event that UI can listen to
        window.dispatchEvent(new CustomEvent('controllerbutton', {
            detail: { controllerIndex, buttonIndex, value }
        }));
    }

    /**
     * Vibrate/rumble the controller
     * @param {number} controllerIndex - Index of the controller
     * @param {number} duration - Duration in milliseconds
     * @param {number} weakMagnitude - Weak motor intensity (0-1)
     * @param {number} strongMagnitude - Strong motor intensity (0-1)
     */
    vibrate(controllerIndex, duration = 100, weakMagnitude = 0.5, strongMagnitude = 0.5) {
        if (!this.vibrationEnabled) return;

        const gamepad = this.controllers[controllerIndex];
        if (!gamepad) return;

        // Check if vibration actuator is supported
        if (!gamepad.vibrationActuator) {
            console.warn('Controller does not support vibration');
            return;
        }

        // Different vibration types based on API support
        if (gamepad.vibrationActuator.type === 'dual-rumble') {
            // Modern API with dual motors
            gamepad.vibrationActuator.playEffect('dual-rumble', {
                duration: duration,
                weakMagnitude: weakMagnitude,
                strongMagnitude: strongMagnitude
            }).catch(err => {
                console.warn('Vibration failed:', err);
            });
        } else {
            // Fallback for older API
            gamepad.vibrationActuator.playEffect(gamepad.vibrationActuator.type, {
                duration: duration,
                startDelay: 0,
                strongMagnitude: strongMagnitude,
                weakMagnitude: weakMagnitude
            }).catch(err => {
                console.warn('Vibration failed:', err);
            });
        }
    }

    /**
     * Stop all vibration on a controller
     */
    stopVibration(controllerIndex) {
        const gamepad = this.controllers[controllerIndex];
        if (gamepad && gamepad.vibrationActuator) {
            gamepad.vibrationActuator.reset();
        }
    }

    /**
     * Pulse vibration effect (multiple short bursts)
     */
    async pulseVibration(controllerIndex, pulseCount = 3, pulseDuration = 50, pulseGap = 100) {
        for (let i = 0; i < pulseCount; i++) {
            this.vibrate(controllerIndex, pulseDuration, 0.5, 0.5);
            await new Promise(resolve => setTimeout(resolve, pulseDuration + pulseGap));
        }
    }

    /**
     * Toggle vibration on/off
     */
    toggleVibration(enabled) {
        this.vibrationEnabled = enabled;
        localStorage.setItem('vibrationEnabled', enabled.toString());

        if (enabled) {
            // Test vibration on all connected controllers
            Object.keys(this.controllers).forEach(index => {
                this.vibrate(parseInt(index), 100, 0.3, 0.3);
            });
        }
    }

    updateControllerBadge() {
        const count = Object.keys(this.controllers).length;
        const badge = document.querySelector('.controller-badge');
        if (badge) {
            badge.textContent = count;
            badge.style.background = count > 0 ? 'var(--xbox-green)' : '#666';
        }
    }

    showToast(message) {
        const toast = document.getElementById('controllerToast');
        const toastMessage = document.getElementById('toastMessage');

        if (toast && toastMessage) {
            toastMessage.textContent = message;
            toast.classList.remove('hidden');

            setTimeout(() => {
                toast.classList.add('hidden');
            }, 3000);
        }
    }

    getControllerCount() {
        return Object.keys(this.controllers).length;
    }

    getController(index) {
        return this.controllers[index];
    }
}

// Create global controller manager instance
const controllerManager = new ControllerManager();

// Export for use in other modules
window.controllerManager = controllerManager;
