function recuperar() {
  const email = document.getElementById("recEmail").value;
  const aluno = JSON.parse(localStorage.getItem("aluno"));
  const msg = document.getElementById("msg");

  if (!aluno || aluno.email !== email) {
    msg.innerText = "E-mail não encontrado.";
    msg.style.color = "red";
    return;
  }

  msg.innerText = "Um link de recuperação foi enviado para o e-mail.";
  msg.style.color = "lime";
}
