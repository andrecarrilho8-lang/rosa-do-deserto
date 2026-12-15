// Dados do site. Quando a área administrativa entrar, isto vira banco de dados.

export const musicas = [
  {
    slug: "denuncias-gerais",
    nome: "Denúncias Gerais",
    youtube: "ZuzGH4Dsixs",
    resumo: "Clipe oficial, gravado ao vivo na gravação do DVD.",
    testemunho: "",
    trecho: "",
  },
  {
    slug: "saudade",
    nome: "Saudade",
    youtube: "bVfFE7b9ybc",
    resumo: "A primeira de todas. Escreveu a letra inteira saindo do banho.",
    testemunho:
      "Escrita na noite em que uma amiga contou ter perdido três filhos antes de eles nascerem. Ao orar, Juninho lembrou de um episódio da própria família: os médicos indicaram o aborto para salvar a vida da mãe dele, e o pai pediu que tentassem salvar os dois. A letra saiu inteira de uma vez.",
    trecho: "Só Deus pode curar, só Deus pode restaurar o que a saudade levou.",
  },
  {
    slug: "choveu",
    nome: "Choveu",
    youtube: "9tA3pFzqF3g",
    resumo: "Do EP Rosa do Deserto.",
    testemunho: "",
    trecho: "",
  },
  {
    slug: "muda-sim",
    nome: "Muda sim",
    youtube: "yJYZ9IAX7o4",
    resumo: "Lançamento recente no canal do projeto.",
    testemunho: "",
    trecho: "",
  },
  {
    slug: "deus-criador",
    nome: "Deus Criador",
    youtube: "fHczhDk-vZg",
    resumo: "Gravada com banda, ao vivo.",
    testemunho: "",
    trecho: "",
  },
];

export const ep = {
  titulo: "Rosa do Deserto",
  lancamento: "junho de 2024",
  faixas: ["Saudade", "Cicatrizes", "Choveu", "Deus Criador", "Sacrário Novo"],
};

export const posts = [
  {
    slug: "clipe-denuncias-gerais",
    titulo: "O clipe de Denúncias Gerais está no ar",
    data: "Novembro de 2026",
    resumo:
      "A música do DVD O Casamento, a Rosa e a Pedra ganhou clipe oficial no canal do projeto.",
  },
  {
    slug: "muda-sim-no-ar",
    titulo: "Muda sim já está no canal",
    data: "Novembro de 2026",
    resumo:
      "A música mais nova do projeto subiu no YouTube e já pode ser compartilhada.",
  },
  {
    slug: "o-dvd-foi-gravado",
    titulo: "O DVD foi gravado",
    data: "Novembro de 2026",
    resumo:
      "Seis músicas, seis testemunhos e trinta pessoas na plateia. Agora começa a parte de colocar no mundo.",
  },
  {
    slug: "convites-abertos",
    titulo: "Agenda aberta para convites",
    data: "Novembro de 2026",
    resumo:
      "Paróquias, retiros e grupos de oração já podem chamar o Juninho para cantar e dar testemunho.",
  },
];

export const agenda = [];

// Numero unico do projeto. Preencher com DDI e DDD, so digitos: 5543999999999.
// Enquanto estiver vazio, todo botao de WhatsApp do site aparece desligado.
export const redes = {
  instagram: "https://www.instagram.com/projetorosadodeserto/",
  instagramNome: "@projetorosadodeserto",
  spotifyArtista: "https://open.spotify.com/artist/1DVgyKLL6WH93kNqT6MWRR",
  // O player abaixo lista sozinho o que estiver no perfil do artista, entao
  // cada lancamento novo aparece no site sem mexer no codigo.
  spotifyEmbed:
    "https://open.spotify.com/embed/artist/1DVgyKLL6WH93kNqT6MWRR?utm_source=generator&theme=0",
  youtube: "https://www.youtube.com/@projetorosadodeserto",
};

export const whatsapp = {
  numero: "",
};

// Lojinha. Nao e loja virtual: os itens ficam expostos e o pedido sai pelo
// WhatsApp. Quando a lista do que a produtora consegue fazer chegar, cada item
// entra aqui neste formato:
//
//   {
//     slug: "caneca",
//     nome: "Caneca do projeto",
//     descricao: "Uma linha sobre o item.",
//     valor: "R$ 00,00",          // ou "" quando o valor for combinado na conversa
//     foto: "/img/loja/caneca.webp", // ou "" para cair no selo da rosa
//     esgotado: false,
//   }
export const loja = {
  itens: [],
};

export const contribuicao = {
  pix: "projetorosadodeserto24@gmail.com",
  nomeTitular: "Alisson Custódio da Silva",
  banco: "290 · PagSeguro Internet Instituição de Pagamento S.A.",
  agencia: "0001",
  conta: "88031324-2",
  qr: "/img/qr-pix.png",
  // Mesmo conteudo do QR acima, no formato que os aplicativos chamam de
  // "Pix copia e cola". Gerado a partir da chave, do nome do titular e da
  // cidade, com o CRC do padrao do Banco Central.
  copiaECola:
    "00020126540014BR.GOV.BCB.PIX0132projetorosadodeserto24@gmail.com5204000053039865802BR5925ALISSON CUSTODIO DA SILVA6008LONDRINA62070503***6304C499",
};
