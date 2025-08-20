// ======= DAGBOK APP =======
let entries = JSON.parse(localStorage.getItem("entries") || "[]");

const form = document.getElementById("logForm");
const entriesList = document.getElementById("entriesList");

// ---- Chart.js grafer ----
let weightChart, caloriesChart;
function initCharts() {
  const ctx1 = document.getElementById("weightChart").getContext("2d");
  const ctx2 = document.getElementById("caloriesChart").getContext("2d");

  weightChart = new Chart(ctx1, {
    type: "line",
    data: { labels: [], datasets: [{ label: "Vikt (kg)", data: [], borderColor: "#ff6f61", backgroundColor: "#ff6f6144", fill: true }] },
    options: { responsive: true, scales: { y: { beginAtZero: false } } }
  });

  caloriesChart = new Chart(ctx2, {
    type: "bar",
    data: { labels: [], datasets: [{ label: "Kalorier (kcal)", data: [], backgroundColor: "#66b3ff" }] },
    options: { responsive: true, scales: { y: { beginAtZero: true } } }
  });
}

function updateCharts() {
  const sorted = [...entries].sort((a,b) => new Date(a.date) - new Date(b.date));
  const labels = sorted.map(e => e.date);

  // vikt
  weightChart.data.labels = labels;
  weightChart.data.datasets[0].data = sorted.map(e => e.weight || null);
  weightChart.update();

  // kalorier
  caloriesChart.data.labels = labels;
  caloriesChart.data.datasets[0].data = sorted.map(e => {
    if (!e.meals) return 0;
    return e.meals.reduce((sum, m) => sum + (m.kcal || 0), 0);
  });
  caloriesChart.update();
}

// ---- Render loggar ----
function renderEntries() {
  entriesList.innerHTML = "";
  entries.forEach((entry, i) => {
    const li = document.createElement("li");
    li.className = "entry";
    li.innerHTML = `
      <strong>${entry.date}</strong> – Vikt: ${entry.weight || "-"} kg <br>
      Humör: ${entry.mood || ""} <br>
      Måltider: ${entry.meals?.length || 0}, Träning: ${entry.workouts?.length || 0}
      <div>
        <button onclick="deleteEntry(${i})">❌ Ta bort</button>
      </div>
    `;
    entriesList.appendChild(li);
  });
  updateCharts();
}

// ---- Spara ----
form.addEventListener("submit", e => {
  e.preventDefault();
  const entry = {
    date: document.getElementById("date").value,
    weight: parseFloat(document.getElementById("weight").value) || null,
    mood: document.getElementById("mood").value,
    notes: document.getElementById("notes").value,
    meals: [], // förenklat
    workouts: [] // förenklat
  };
  entries.push(entry);
  localStorage.setItem("entries", JSON.stringify(entries));
  form.reset();
  renderEntries();
});

// ---- Ta bort ----
function deleteEntry(i) {
  entries.splice(i,1);
  localStorage.setItem("entries", JSON.stringify(entries));
  renderEntries();
}

// ---- Init ----
initCharts();
renderEntries();
