function initApp() {
    initHistory();
    initMode();
    initTabs();
    setupModeToggle();
    setupManualControls();
    startPolling();
    startHistoryPolling();
    startDensityPolling();
    startDataPolling();
    updateSystemStatus(true); 
}

function startPolling() {
    fetchStatus().then(updateAllLanes);
    setInterval(() => {
        fetchStatus().then(updateAllLanes);
    }, 1000);
}

function startDensityPolling() {
    fetchDensity().then(updateAllDensity);
    setInterval(() => {
        fetchDensity().then(updateAllDensity);
    }, 1000);
}

document.addEventListener('DOMContentLoaded', initApp);
