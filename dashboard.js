document.addEventListener("DOMContentLoaded", function () {
    initLiveClock();
    renderProductivityHeatmap();
    renderKpiTrendChart();
    calculateMeetingCost();
});

function initLiveClock() {
    const timeTarget = document.getElementById("current-time");
    setInterval(() => {
        const d = new Date();
        const days = ["일", "월", "화", "수", "목", "금", "토"];
        if(timeTarget) {
            timeTarget.innerText = `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,'0')}.${String(d.getDate()).padStart(2,'0')} (${days[d.getDay()]}) ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
        }
    }, 1000);
}

function switchDashboardMode(targetMode) {
    const adminView = document.getElementById("view-admin-dashboard");
    const researchView = document.getElementById("view-research-dashboard");
    const btns = document.querySelectorAll(".btn-mode");
    
    btns.forEach(b => b.classList.remove("active"));
    
    if (targetMode === 'admin') {
        adminView.style.display = "grid";
        researchView.style.display = "none";
    } else {
        adminView.style.display = "none";
        researchView.style.display = "grid";
    }
}

function renderProductivityHeatmap() {
    const container = document.getElementById("productivity-heatmap");
    if (!container) return;
    
    const colors = [
        '#1e3a8a', '#2563eb', '#3b82f6', '#1d4ed8', '#1e40af',
        '#3b82f6', '#1d4ed8', '#1e3a8a', '#1e40af', '#2563eb',
        '#1d4ed8', '#3b82f6', '#2563eb', '#1e3a8a', '#1d4ed8'
    ];
    
    container.innerHTML = '';
    colors.forEach(color => {
        const cell = document.createElement("div");
        cell.className = "heatmap-cell";
        cell.style.backgroundColor = color;
        container.appendChild(cell);
    });
}

function renderKpiTrendChart() {
    const ctx = document.getElementById('kpiTrendChart');
    if(!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['월', '화', '수', '목', '금'],
            datasets: [{
                data: [75, 88, 82, 92, 95],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderWidth: 2,
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { min: 60, max: 100, grid: { color: '#1e293b' } },
                x: { grid: { display: false } }
            }
        }
    });
}

function calculateMeetingCost() {
    const users = Number(document.getElementById("calc-users").value) || 0;
    const minutes = Number(document.getElementById("calc-time").value) || 0;
    const salary = Number(document.getElementById("calc-salary").value) || 0;
    
    const totalCost = Math.round(users * (minutes / 60) * salary);
    document.getElementById("calc-total-result").innerText = totalCost.toLocaleString() + "원";
}

function openApiModal() { document.getElementById("api-modal").style.display = "flex"; }
function closeApiModal() { document.getElementById("api-modal").style.display = "none"; }

window.switchDashboardMode = switchDashboardMode;
window.calculateMeetingCost = calculateMeetingCost;
window.openApiModal = openApiModal;
window.closeApiModal = closeApiModal;