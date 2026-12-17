// =============================================
//  EDITE SÓ ESTE ARQUIVO com as informações de vocês
// =============================================
const DADOS = {
  quemFez: "Jadi",
  nomeDela: "Bia",

  // Data em que começaram a namorar (ano-mês-dia hora:min)
  juntosDesde: "2022-09-30T00:00:00",

  // Uma data especial para mostrar na tela final
  dataEspecial: { titulo: "Data especial", data: "30 de Setembro" },

  // Música (coloque o arquivo .mp3 na pasta musica/)
  musica: {
    // ID da música no Spotify (toca direto no site)
    spotify: "1bguAEOqZ6UU6Cnljrgn0t",
    arquivo: "musica/musica.mp3",
    nome: "Lied To",
    artista: "ZAYN",
    frase: "Eu te amo mais que tudo! ❤️",
  },

  // música que toca na tela final do Wrapped
  musicaFinal: { spotify: "74QtGMeYncf3wP6fhg00zb", nome: "Diga Sim pra Mim", artista: "Desejo De Menina" },

  fotoCapa: "fotos/capa.jpg",
  fotoCasal: "fotos/foto2.jpg",
  fotoFinal: "fotos/foto2.jpg",

  mensagem:
    "Obrigada por mais um ano incrível ao seu lado e que ano, né? Deu tudo certo, eu te amo ainda mais e tenho mais certeza que eu te quero pro resto da minha vida, eu quero sempre aprender a ser alguém melhor pra nós e por nós. Eu te amo infinitamente 💚",

  // Fotos com legenda e data (aparecem em "Nossos momentos" e no Wrapped)
  momentos: [
    { foto: "fotos/foto5.jpg", legenda: "Virada do ano na praia" },
    { foto: "fotos/foto4.jpg", legenda: "Uma viagem especial" },
    { foto: "fotos/foto7.jpg", legenda: "Fizemos o L" },
    { foto: "fotos/foto6.jpg", legenda: "Primeira Libertadores juntas" },
    { foto: "fotos/foto8.jpg", legenda: "Nossa viagem de inverno" },
    { foto: "fotos/foto9.jpg", legenda: "Niver da Bibi" },
    { foto: "fotos/foto10.jpg", legenda: "Nossa viagem de verão" },
    { foto: "fotos/foto11.jpg", legenda: "Perdemos a conta de quantas vezes fomos no nosso restaurante" },
    { foto: "fotos/foto12.jpg", legenda: "Boas fotos nunca são postadas" },
    { foto: "fotos/foto13.jpg", legenda: "E essa pizza?" },
    { foto: "fotos/foto14.jpg", legenda: "O melhor sorriso é nosso!" },
    { foto: "fotos/foto15.jpg", legenda: "Combinadas de marrom" },
  ],

  saudades: {
    fotos: [
      "fotos/saudade1.jpg",
      "fotos/saudade2.jpg",
      "fotos/saudade3.jpg",
      "fotos/saudade4.jpg",
      "fotos/saudade5.jpg",
      "fotos/saudade6.jpg",
      "fotos/saudade7.jpg",
      "fotos/saudade8.jpg",
      "fotos/saudade9.jpg",
      "fotos/saudade10.jpg",
      "fotos/saudade11.jpg",
    ],
    titulo: "Saudades de momentos 🥹",
    texto: "Muitos momentos bons que queríamos que fossem eternos infelizmente passam, e nós restam só as lembranças 🤍",
  },

  // Quiz "Em que dia tudo começou?" (a certa é a data de juntosDesde)
  datasErradas: ["2022-10-30", "2022-09-13"],

  fraseCeu: "O céu quando nossos mundos se colidiram 🤍",

  roleta: {
    titulo: "Para onde vamos sair hoje?",
    opcoes: ["Cinema", "Praia", "Shopping", "Restaurante", "Parque", "Hambúrguer"],
    // a roleta sempre cai nesta opção
    resultado: "Restaurante",
    mensagem: "",
    voucher: "Você ganhou um voucher para jantar comigo no Amaná",
  },

  // Palavra secreta do jogo (sem acento, até 8 letras)
  palavraSecreta: "TUDO",
  fraseDaPalavra: "Eu amo TUDO em você ❤️",
  tituloRevelar: "Errou tudo! 😜",
};
