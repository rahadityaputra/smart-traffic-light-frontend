let currentMode = 'auto';

function initMode() {
    fetchMode().then(mode => {
        currentMode = mode;
        updateModeDisplay(currentMode);
    });
}

function toggleMode() {
    const newMode = currentMode === 'auto' ? 'manual' : 'auto';
    updateMode(newMode).then((mode) => {
        currentMode = mode;
        updateModeDisplay(currentMode);
    });
}

function handleManualControl(lane, signal) {
    if (currentMode === 'manual') {
        manualControl(lane, signal).then(() => {
            fetchStatus().then(updateAllLanes);
        });
    }
}

function setupModeToggle() {
    const modeToggle = document.getElementById('mode-toggle');
    modeToggle.addEventListener('click', toggleMode);
}

function setupManualControls() {
    const controlButtons = document.querySelectorAll('.control-btn');
    controlButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const lane = e.target.dataset.lane;
            const signal = e.target.dataset.signal;
            handleManualControl(lane, signal);
        });
    });
}
