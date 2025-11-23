let cycleCount = 0;

function updateMockStatus() {
    cycleCount++;
    const currentIndex = cycleCount % 4;
    const currentLane = lanes[currentIndex];
    const nextLane = lanes[(currentIndex + 1) % 4];

    mockStatus.currentLane = currentLane;
    mockStatus.lanes[currentLane].signal = "GREEN";
    mockStatus.lanes[currentLane].remaining = 18 - (cycleCount % 20);

    mockStatus.lanes[nextLane].signal = "RED";
    mockStatus.lanes[nextLane].remaining = 0;

    if (cycleCount % 20 === 0) {
        mockLogs.unshift({
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
            message: `Lane ${currentLane} switched to GREEN (20s)`
        });
        if (mockLogs.length > 10) mockLogs.pop();
    }
}

function fetchStatus() {
    return new Promise(async (resolve) => {
        try {
            const response = await fetch("http://localhost:3000/api/traffic/status");
            const res = response.json();
            resolve(res);

        } catch (error) {
            console.warn(error)
        }
    });

}

function fetchMode() {
    return new Promise(async (resolve) => {
        const response = await fetch("http://localhost:3000/api/traffic/mode");
        const res = await response.json();
        const mode = res.mode.toLowerCase();
        resolve(mode);
    });
}

function fetchDensity() {
    return new Promise(async (resolve) => {
        try {
            const response = await fetch("http://localhost:3000/api/traffic/density");
            const res = await response.json();
            resolve(res);
        } catch (error) {
            console.warn(error)
        }
    });
}

function fetchDensityHistory() {
    return new Promise(async (resolve, rejected) => {
        try {
            const response = await fetch("http://localhost:3000/api/traffic/history");
            const res = await response.json();
            resolve(res);
        } catch (error) {
            rejected(error);
        }
    });
}

function updateMode(newMode) {
    const postData = {
        mode: newMode
    }

    return new Promise(async (resolve) => {
        try {
            const response = await fetch("http://localhost:3000/api/traffic/mode", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(postData)
            });
            const data = await response.json()
            resolve(data.mode)
        } catch (error) {
            console.warn(error);
        }
    });
}

function manualControl(lane, signal) {
    return new Promise(async (resolve) => {
        const postData = {
            lane,
            signal
        }
        try {
            const response = await fetch("http://localhost:3000/api/traffic/control", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(postData)
            });
            const data = await response.json()
            resolve(data.mode)
        } catch (error) {
            console.warn(error);
        }
    });
}

function fetchLogs() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockLogs);
        }, 100);
    });
}
