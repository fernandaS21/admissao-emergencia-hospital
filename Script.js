// Máscara CPF - Memória e Chunking
document.getElementById('cpf').addEventListener('input', function(e) {
  let value = e.target.value.replace(/\D/g, '');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  e.target.value = value;
});

// Máscara Telefone - Memória e Chunking
document.getElementById('telefone').addEventListener('input', function(e) {
  let value = e.target.value.replace(/\D/g, '');
  value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
  value = value.replace(/(\d{5})(\d{4})$/, '$1-$2');
  e.target.value = value;
});

// Validação simples com mensagem redundante
document.getElementById('admissaoForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const cpf = document.getElementById('cpf').value;

  if (!nome || cpf.length < 14) {
    document.getElementById('mensagemErro').textContent =
      "Erro: Preencha todos os campos obrigatórios corretamente.";
  } else {
    document.getElementById('mensagemErro').textContent = "";
    alert("Admissão confirmada com sucesso!");
  }
});