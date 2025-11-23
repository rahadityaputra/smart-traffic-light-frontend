let histories = [];

function initHistory() {
    fetchDensityHistory().then(fetchedHistories => {
        histories = fetchedHistories;
        updateDataTable(histories);
    });
}

function pollHistories() {
    fetchDensityHistory().then(fetchedHistories => {
        if (JSON.stringify(fetchedHistories) !== JSON.stringify(histories)) {
            histories = fetchedHistories;
            updateDataTable(histories);
        }
    });
}

function startHistoryPolling() {
    setInterval(pollHistories, 5000);
}
