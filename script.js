document.getElementById('agendamento-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const data = document.getElementById('data').value;
  const horario = document.getElementById('horario').value;
  const quantidade = document.getElementById('quantidade').value;

  const numero = '5511957571476'; // Número com código do Brasil (55)
  const mensagem = `Olá! Meu nome é ${nome}. Quero agendar ${quantidade} morango(s) do amor para o dia ${data} às ${horario}. 🍓`;

  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, '_blank'); // Abre o WhatsApp em nova aba
});