let logs = [];

function initLogs() {
    fetchLogs().then(fetchedLogs => {
        logs = fetchedLogs;
        updateLogs(logs);
    });
}

function pollLogs() {
    fetchLogs().then(fetchedLogs => {
        if (JSON.stringify(fetchedLogs) !== JSON.stringify(logs)) {
            logs = fetchedLogs;
            updateLogs(logs);
        }
    });
}

function startLogPolling() {
    setInterval(pollLogs, 1000);
}
