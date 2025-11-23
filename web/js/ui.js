function updateLaneDisplay(lane, data) {
    const signalEl = document.getElementById(`signal-${lane}`);
    const timeEl = document.getElementById(`time-${lane}`);
    const controlsEl = document.getElementById(`controls-${lane}`);
    const laneEl = document.getElementById(`lane-${lane}`);

    signalEl.textContent = data.signal;
    signalEl.className = `signal ${data.signal.toLowerCase()}`;
    timeEl.textContent = `${data.remaining}s`;

    laneEl.classList.remove('active-green', 'active-yellow', 'active-red', 'current-lane');

    const signalState = data.signal.toLowerCase();
    laneEl.classList.add(`active-${signalState}`);

    if (lane === data.currentLane) {
        laneEl.classList.add('current-lane');
    }
}

function updateAllLanes(status) {
    Object.keys(status.lanes).forEach(lane => {
        updateLaneDisplay(lane, { ...status.lanes[lane], currentLane: status.currentLane });
    });

    Object.keys(status.lanes).forEach(lane => {
        const now = new Date();
        addLogEntry({
            timestamp: now.toLocaleString('sv-SE', { timeZone: 'Asia/Jakarta' }),
            message: `Lane ${lane} is ${status.lanes[lane].signal} with ${status.lanes[lane].remaining}s remaining`
        });
    });

}

function updateModeDisplay(mode) {
    
    const modeDisplay = document.getElementById('mode-display');
    const modeToggle = document.getElementById('mode-toggle');

    modeDisplay.textContent = mode === 'auto' ? 'AUTO MODE' : 'MANUAL MODE';

    const modeText = modeToggle.querySelector('.mode-text');
    const modeIcon = modeToggle.querySelector('.mode-icon');

    modeText.textContent = mode === 'auto' ? 'Switch to Manual' : 'Switch to Smart';
    modeIcon.textContent = mode === 'auto' ? '⚙️' : '🤖';

    if (mode === 'auto') {
        modeDisplay.style.background = 'rgba(40, 167, 69, 0.9)';
    } else {
        modeDisplay.style.background = 'rgba(255, 193, 7, 0.9)';
        modeDisplay.style.color = '#212529';
    }

    const controls = document.querySelectorAll('.controls');
    const times = document.querySelectorAll('.time');
    controls.forEach(control => {
        control.style.display = mode === 'manual' ? 'block' : 'none';
    });
    times.forEach(time => {
        time.style.display = mode === 'manual' ? 'none' : 'block';
    });
}


function addLogEntry(log) {
    const logsContainer = document.getElementById('logs-container');
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    const timestamp = document.createElement('div');
    timestamp.className = 'timestamp';
    timestamp.textContent = log.timestamp;
    const message = document.createElement('div');
    message.className = 'message';
    message.textContent = log.message;
    logEntry.appendChild(timestamp);
    logEntry.appendChild(message);
    logsContainer.insertBefore(logEntry, logsContainer.firstChild);
}

function updateLogs(logs) {
    const logsContainer = document.getElementById('logs-container');
    logsContainer.innerHTML = '';
    logs.forEach(addLogEntry);
}

function updateDensityDisplay(lane, densityStatus) {
    const densityData = densityStatus;
    
    const densityLevelEl = document.getElementById(`density-level-${lane}`);
    const densityValueEl = document.getElementById(`density-value-${lane}`);
    const densityBoxEl = document.getElementById(`density-${lane}`);

    if (densityData) {

        const level = densityData == 0 ? 'rendah' :densityData == 1 ? 'sedang' : 'tinggi';
        densityLevelEl.textContent = level;
        densityValueEl.textContent = `${densityData || 0} kendaraan`;
        densityBoxEl.classList.remove('data-level-low', 'data-level-medium', 'data-level-high');
        if (level === 'rendah' || level === 'low') {
            densityBoxEl.setAttribute('data-level', 'low');
        } else if (level === 'sedang' || level === 'medium') {
            densityBoxEl.setAttribute('data-level', 'medium');
        } else if (level === 'tinggi' || level === 'high') {
            densityBoxEl.setAttribute('data-level', 'high');
        }
    }
}

function updateAllDensity(densityStatus) {
    if (densityStatus && typeof densityStatus === 'object') {
        Object.keys(densityStatus).forEach(lane => {
            updateDensityDisplay(lane, densityStatus[lane]);
        });
    }
}

function updateSystemStatus(isOnline = true) {
    const statusIndicator = document.querySelector('.status-indicator');
    const statusText = document.querySelector('.status-text');

    if (isOnline) {
        statusIndicator.classList.remove('offline');
        statusIndicator.classList.add('active');
        statusText.textContent = 'System Online';
    } else {
        statusIndicator.classList.remove('active');
        statusIndicator.classList.add('offline');
        statusText.textContent = 'System Offline';
    }
}
