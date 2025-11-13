const addForm = document.getElementById("addForm");
const lista = document.getElementById("listaInvestimentos");
const totalInvestido = document.getElementById("totalInvestido");

let investimentos = JSON.parse(localStorage.getItem("investimentos")) || [];

function atualizarLista() {
  lista.innerHTML = "";
  let total = 0;

  investimentos.forEach((inv, index) => {
    total += inv.valor;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${inv.nome} - R$ ${inv.valor.toLocaleString('pt-BR', {minimumFractionDigits: 2})} - ${inv.instituicao}</span>
      <button data-index="${index}"><i class="fa fa-trash"></i></button>
    `;

    li.querySelector("button").addEventListener("click", (e) => {
      investimentos.splice(index, 1);
      localStorage.setItem("investimentos", JSON.stringify(investimentos));
      atualizarLista();
    });

    lista.appendChild(li);
  });

  totalInvestido.textContent = `R$ ${total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}`;
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nomeInvest").value.trim();
  const valor = parseFloat(document.getElementById("valorInvest").value);
  const instituicao = document.getElementById("instituicaoInvest").value.trim();

  if (!nome || !valor || !instituicao) return;

  investimentos.push({ nome, valor, instituicao });
  localStorage.setItem("investimentos", JSON.stringify(investimentos));

  addForm.reset();
  atualizarLista();
});

// Inicializa a lista ao carregar a página
atualizarLista();
