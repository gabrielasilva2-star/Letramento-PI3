function cadastrar() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const confirmar = document.getElementById("confirmar").value;
  const turma = document.getElementById("turma").value;

  if (!nome || !email || !senha || !turma) {
    alert("Preencha todos os campos.");
    return;
  }

  if (senha !== confirmar) {
    alert("As senhas não coincidem.");
    return;
  }

  const aluno = { nome, email, senha, turma };
  localStorage.setItem("aluno", JSON.stringify(aluno));

  alert("Cadastro realizado com sucesso!");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const senha = document.getElementById("loginSenha").value;

  const aluno = JSON.parse(localStorage.getItem("aluno"));

  if (!aluno || aluno.email !== email || aluno.senha !== senha) {
    alert("E-mail ou senha inválidos.");
    return;
  }

  localStorage.setItem("logado", "true");
  window.location.href = "painel.html";
}
