document.getElementById('buscar').addEventListener('click', function() {
  const cep = document.getElementById('cep').value.replace(/\D/g, '');

  if (cep.length !== 8) {
    alert('Por favor, digite um CEP válido com 8 números.');
    return;
  }

  const url = `https://viacep.com.br/ws/${cep}/json/`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.erro) {
        alert('CEP não encontrado!');
        return;
      }

      document.getElementById('logradouro').value = data.logradouro;
      document.getElementById('complemento').value = data.complemento;
      document.getElementById('bairro').value = data.bairro;
      document.getElementById('cidade').value = data.localidade;
      document.getElementById('uf').value = data.uf;
    })
    .catch(() => alert('Erro ao consultar o CEP.'));
});
