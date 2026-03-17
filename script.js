let contatos = [
  {
    nome: "Maxwell Wright",
    telefone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
  },
  {
    nome: "Raja Villarreal",
    telefone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
  },
  {
    nome: "Helen Richards",
    telefone: "0800 1111",
    email: "libero@convallis.edu"
  }
];

// Adicionando novo contato
contatos.push({
  nome: "Maisie Haley",
  telefone: "0913 531 3030",
  email: "risus.Quisque@urna.ca"
});

// Primeiro contato
let primeiro = contatos[0];

// Último contato
let ultimo = contatos[contatos.length - 1];

// Exibir no HTML
document.getElementById("primeiro").textContent =
  `${primeiro.nome} / ${primeiro.telefone} / ${primeiro.email}`;

document.getElementById("ultimo").textContent =
  `${ultimo.nome} / ${ultimo.telefone} / ${ultimo.email}`;