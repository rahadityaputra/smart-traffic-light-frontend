let densityHistoryData = [];

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');
            if (tabName === 'data-table') {
                loadDataTable();
            }
        });
    });
}

function loadDataTable() {
    fetchDensityHistory().then(data => {
        densityHistoryData = data;
        updateDataTable(data);
    });
}

function updateDataTable(data) {
    const tableBody = document.getElementById('data-table-body');
    tableBody.innerHTML = '';

    data.forEach(row => {
        const tr = document.createElement('tr');
        const date = new Date(row.timestamp);
        const formattedTime = formatDateTime(date);

        tr.innerHTML = `
            <td class="time-cell">${formattedTime}</td>
            <td><span class="density-cell ${row.A.density}">${row.A.density}</span></td>
            <td><span class="density-cell ${row.B.density}">${row.B.density}</span></td>
            <td><span class="density-cell ${row.C.density}">${row.C.density}</span></td>
        `;

        tableBody.appendChild(tr);
    });
}

function formatDateTime(date) {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const dayName = days[date.getDay()];

    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');

    return `${dayName} ${hours}:${minutes}`;
}

function startDataPolling() {
    setInterval(() => {
        const dataTab = document.getElementById('data-table');
        if (dataTab.classList.contains('active')) {
            loadDataTable();
        }
    }, 30000);
}