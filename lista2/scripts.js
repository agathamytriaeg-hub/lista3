let tarefas = [];

function adicionarTarefa() {
  let nome = document.getElementById("nome").value.trim();
  let horas = Number(document.getElementById("horas").value);
  let valorHora = Number(document.getElementById("valorHora").value);

  if (nome === "" || horas <= 0 || valorHora <= 0) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  tarefas.push({
    nome: nome,
    horas: horas,
    valorHora: valorHora
  });

  mostrarLista();

  document.getElementById("nome").value = "";
  document.getElementById("horas").value = "";
  document.getElementById("valorHora").value = "";
}

function mostrarLista() {
  let lista = document.getElementById("listaTarefas");
  lista.innerHTML = "";

  tarefas.forEach((tarefa, i) => {
    lista.innerHTML += `
      <div class="item">
        ${i + 1}. ${tarefa.nome} - ${tarefa.horas}h - R$ ${tarefa.valorHora}/h
      </div>
    `;
  });
}

function calcular() {

  if (tarefas.length === 0) {
    alert("Adicione pelo menos uma tarefa!");
    return;
  }

  let resultado = document.getElementById("resultado");
  let total = 0;

  resultado.innerHTML = "";

  tarefas.forEach(tarefa => {

    let valor = tarefa.horas * tarefa.valorHora;
    total += valor;

    resultado.innerHTML += `
      <div class="linha">
        ${tarefa.nome} = R$ ${valor.toFixed(2)}
      </div>
    `;
  });

  let urgencia = Number(document.getElementById("urgencia").value);

  total = total + (total * urgencia / 100);

  resultado.innerHTML += `
    <div class="linha">
      Acréscimo urgência: ${urgencia}%
    </div>
  `;

  document.getElementById("total").innerHTML =
    `Total do Projeto: R$ ${total.toFixed(2)}`;

  document.getElementById("orcamento").scrollIntoView({
    behavior: "smooth"
  });
}

function voltar() {
  document.getElementById("inicio").scrollIntoView({
    behavior: "smooth"
  });
}0

