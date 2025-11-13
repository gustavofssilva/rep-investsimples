// ==========================
//  USER INFO (Simulado)
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  const userInfo = document.getElementById("user-info");
  if (userInfo) {
    userInfo.innerHTML = `<span>Bem-vindo, <strong>Gustavo</strong> 👋</span>`;
  }

  renderCryptos();
  updateChart();
});


// ==========================
//  DADOS SIMULADOS DE CRIPTOS
// ==========================
const cryptos = [
  { name: "Bitcoin", symbol: "BTC", price: 68000, change: +2.3 },
  { name: "Ethereum", symbol: "ETH", price: 3750, change: -1.1 },
  { name: "Solana", symbol: "SOL", price: 155, change: +4.8 },
  { name: "Cardano", symbol: "ADA", price: 0.42, change: -0.6 },
  { name: "XRP", symbol: "XRP", price: 0.58, change: +0.9 },
  { name: "Dogecoin", symbol: "DOGE", price: 0.12, change: +3.2 }
];

const cryptoGrid = document.getElementById("crypto-grid");

function renderCryptos() {
  if (!cryptoGrid) return;

  cryptoGrid.innerHTML = "";
  cryptos.forEach(c => {
    const card = document.createElement("div");
    card.classList.add("crypto-card");

    card.innerHTML = `
      <h3>${c.name} (${c.symbol})</h3>
      <p>Preço: <strong>$${c.price.toLocaleString()}</strong></p>
      <p style="color: ${c.change >= 0 ? '#00ff99' : '#ff6666'}">
        ${c.change >= 0 ? '▲' : '▼'} ${c.change}%
      </p>
    `;

    // Ao clicar no card, muda o gráfico
    card.addEventListener("click", () => updateChart(c.symbol));

    cryptoGrid.appendChild(card);
  });
}


// ==========================
//  GRÁFICO DE PERFORMANCE
// ==========================
const ctx = document.getElementById("cryptoChart").getContext("2d");
let chartInstance;

function generateRandomData() {
  return Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 50);
}

function updateChart(symbol = "BTC") {
  const labels = Array.from({ length: 30 }, (_, i) => `Dia ${i + 1}`);
  const data = generateRandomData();

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: `${symbol} - Últimos 30 dias`,
          data,
          borderColor: "#3a6ff8",
          borderWidth: 2,
          fill: true,
          backgroundColor: "rgba(58, 111, 248, 0.2)",
          pointRadius: 0,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false, // Permite controlar o tamanho pelo CSS
      plugins: {
        legend: {
          labels: { color: "#fff" }
        }
      },
      scales: {
        x: {
          ticks: { color: "#aaa" },
          grid: { color: "rgba(255,255,255,0.05)" }
        },
        y: {
          ticks: { color: "#aaa" },
          grid: { color: "rgba(255,255,255,0.05)" }
        }
      }
    }
  });
}
