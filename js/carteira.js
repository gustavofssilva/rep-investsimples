// ==========================
//  INICIALIZAÇÃO GERAL
// ==========================
document.addEventListener("DOMContentLoaded", () => {
  console.log("📊 Carteira carregada com sucesso!");

  // Ativar item "Carteira" na sidebar
  const navItems = document.querySelectorAll(".sidebar nav ul li a");
  navItems.forEach(link => {
    if (link.textContent.trim() === "Carteira") {
      link.classList.add("active");
    }
  });

  renderCarteira();
});

// ==========================
//  DADOS SIMULADOS
// ==========================
const carteira = {
  saldoTotal: 45780.25,
  ativos: [
    { nome: "Bitcoin", sigla: "BTC", quantidade: 0.52, valorAtual: 68000 },
    { nome: "Ethereum", sigla: "ETH", quantidade: 3.1, valorAtual: 3600 },
    { nome: "Solana", sigla: "SOL", quantidade: 15, valorAtual: 155 },
    { nome: "Cardano", sigla: "ADA", quantidade: 500, valorAtual: 0.42 },
    { nome: "Dogecoin", sigla: "DOGE", quantidade: 2000, valorAtual: 0.12 }
  ]
};

// ==========================
//  FUNÇÃO PRINCIPAL DE RENDERIZAÇÃO
// ==========================
function renderCarteira() {
  const saldoEl = document.querySelector(".saldo-geral .valor");
  const ativosContainer = document.querySelector(".ativos-lista");
  const ctx = document.getElementById("graficoCarteira")?.getContext("2d");

  // Atualiza o saldo total
  saldoEl.textContent = `R$ ${carteira.saldoTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;

  // Renderiza cards de ativos
  ativosContainer.innerHTML = "";
  carteira.ativos.forEach(a => {
    const valorTotal = a.quantidade * a.valorAtual;
    const card = document.createElement("div");
    card.classList.add("ativo-card");

    card.innerHTML = `
      <h3>${a.nome} (${a.sigla})</h3>
      <p>Quantidade: <strong>${a.quantidade}</strong></p>
      <p>Valor Atual: <strong>$${a.valorAtual.toLocaleString()}</strong></p>
      <p>Total: <strong>R$ ${valorTotal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</strong></p>
    `;

    ativosContainer.appendChild(card);
  });

  // ==========================
  //  GRÁFICO DE DISTRIBUIÇÃO
  // ==========================
  const labels = carteira.ativos.map(a => a.sigla);
  const data = carteira.ativos.map(a => a.quantidade * a.valorAtual);

  if (ctx) {
    if (window.graficoCarteira) window.graficoCarteira.destroy();

    window.graficoCarteira = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: [
            "#3a6ff8",
            "#4bc0c0",
            "#9966ff",
            "#ffcd56",
            "#ff6384"
          ],
          borderColor: "#0e1117",
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: "#fff",
              font: { size: 14 }
            }
          }
        }
      }
    });
  }
}

// ==========================
//  BOTÃO DE LOGOUT (OPCIONAL)
// ==========================
const logoutBtn = document.querySelector(".logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    alert("Sessão encerrada! Você foi desconectado.");
  });
}
