const form = document.getElementById("formDoacao");
const resultado = document.getElementById("resultado");

let doadores = [];

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const idade = parseInt(document.getElementById("idade").value);
  const peso = parseFloat(document.getElementById("peso").value);
  const tipoSanguineo = document.getElementById("tipoSanguineo").value;
  const telefone = document.getElementById("telefone").value.trim();
  const cidade = document.getElementById("cidade").value.trim();
  const estado = document.getElementById("estado").value.trim();

  if (!nome.includes(" ")) {
    alert("Digite nome e sobrenome");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Email inválido");
    return;
  }

  if (idade < 16) {
    alert("Idade mínima é 16 anos");
    return;
  }

  if (peso < 50) {
    alert("Peso mínimo é 50kg");
    return;
  }

  if (tipoSanguineo === "") {
    alert("Selecione o tipo sanguíneo");
    return;
  }

  if (!/^\d+$/.test(telefone)) {
    alert("Telefone deve conter apenas números");
    return;
  }

  if (!nome || !email || !idade || !peso || !telefone || !cidade || !estado) {
    alert("Preencha todos os campos");
    return;
  }

  const doador = {
    nome: nome,
    email: email,
    idade: idade,
    peso: peso,
    tipoSanguineo: tipoSanguineo,
    telefone: telefone,
    cidade: cidade,
    estado: estado
  };

  doadores.push(doador);


  mostrarDoadores();

  form.reset();
});

function mostrarDoadores() {
  resultado.innerHTML = "<h2>Doadores cadastrados:</h2>";

  doadores.forEach(d => {
    resultado.innerHTML += `
      <p>
        <strong>${d.nome}</strong> - ${d.tipoSanguineo} <br>
        ${d.cidade} - ${d.estado}
      </p>
    `;
  });

  console.log(doadores);
}