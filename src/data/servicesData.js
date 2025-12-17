// // servicesData.js
// // Imagens locais da pasta src/assets/img
// import droneImg from "../assets/img/drone.jpg";
// import casamentoImg from "../assets/img/casamento.jpg";
// import aniversarioImg from "../assets/img/aniversario.jpg";
// import corporativoImg from "../assets/img/corporativo.jpg";
// import produtoImg from "../assets/img/produto.jpg";
// import institucionalImg from "../assets/img/institucional.jpg";
// import miniDocImg from "../assets/img/mini-doc.jpg";
// import lancamentoImg from "../assets/img/lancamento.jpg";
// import influencersImg from "../assets/img/influencers.jpg";
// import comercioImg from "../assets/img/comercio.jpg";
// import festaFechadaImg from "../assets/img/festa-fechada.jpg";
// import arLivreImg from "../assets/img/ar-livre.jpg";
// import videoclipeImg from "../assets/img/videoclipe.jpg";
// import formaturaImg from "../assets/img/formatura.jpg";

// // Obs: basePrice continua como referência geral;
// // basePriceMobile / basePriceDrone / basePriceMobileDrone
// // permitem separar a precificação por tipo de captação.

// export const services = [
//   {
//     id: 1,
//     name: "Filmagem com Drone",
//     category: "Captação Aérea",
//     captureType: "Drone",
//     durationIncluded: "Até 30 minutos",
//     basePrice: 50,
//     basePriceDrone: 50,
//     hasExtraHour: true,
//     extraHourPrice: 30,
//     equipments: ["Drone DJI"],
//     specifications: [
//       "5 a 7 takes aéreos",
//       "Planos panorâmicos",
//       "Vista aérea do local",
//       "Edição simples"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: droneImg,
//   },
//   {
//     id: 2,
//     name: "Casamento – Drone + Mobile",
//     category: "Casamentos",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 4 horas",
//     basePrice: 450,
//     basePriceMobile: 380,
//     basePriceDrone: 180,
//     basePriceMobileDrone: 450,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15", "Drone DJI"],
//     specifications: [
//       "Making of",
//       "Cerimônia",
//       "Captação de áudio ambiente",
//       "Convidados, detalhes e decoração",
//       "Vista aérea",
//       "Vídeo resumo emocional"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 5 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: casamentoImg,
//   },
//   {
//     id: 3,
//     name: "Aniversário",
//     category: "Festas",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 3 horas",
//     basePrice: 300,
//     basePriceMobile: 250,
//     basePriceDrone: 100,
//     basePriceMobileDrone: 330,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [
//       "Aniversariante",
//       "Família e convidados",
//       "Ambiente e decoração",
//       "Vídeo dinâmico"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "1 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: aniversarioImg,
//   },
//   {
//     id: 4,
//     name: "Evento Fechado (Corporativo)",
//     category: "Corporativo",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 2 horas",
//     basePrice: 300,
//     basePriceMobile: 280,
//     basePriceDrone: 160,
//     basePriceMobileDrone: 330,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [
//       "Registro geral",
//       "Ambiente",
//       "Momentos-chave"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: corporativoImg,
//   },
//   {
//     id: 5,
//     name: "Vídeo de Produto",
//     category: "Produtos",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 1 hora",
//     basePrice: 150,
//     basePriceMobile: 100,
//     basePriceDrone: 80,
//     basePriceMobileDrone: 160,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [
//       "Close no produto",
//       "Detalhes",
//       "Vídeo curto para redes sociais"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: produtoImg,
//   },
//   {
//     id: 6,
//     name: "Vídeo Institucional",
//     category: "Institucional",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 5 horas",
//     basePrice: 350,
//     basePriceMobile: 350,
//     basePriceDrone: 200,
//     basePriceMobileDrone: 400,
//     extraHourPrice: 70,
//     hasExtraHour: true,
//     equipments: ["iPhone 15", "Drone DJI"],
//     specifications: [
//       "Empresa",
//       "Ambiente interno e externo",
//       "Apresentação profissional"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "5 a 7 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: institucionalImg,
//   },
//   {
//     id: 7,
//     name: "Documentário (Mini Doc)",
//     category: "Documentário",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 8 horas",
//     basePrice: 500,
//     basePriceMobile: 400,
//     basePriceDrone: 270,
//     basePriceMobileDrone: 540,
//     extraHourPrice: 70,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [
//       "Entrevistas",
//       "Imagens de apoio",
//       "Narrativa humanizada"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "10 a 15 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: miniDocImg,
//   },
//   {
//     id: 8,
//     name: "Vídeo de Lançamento",
//     category: "Lançamentos",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 2 horas",
//     basePrice: 250,
//     basePriceMobile: 200,
//     basePriceDrone: 120,
//     basePriceMobileDrone: 260,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [
//       "Vídeo impactante",
//       "Edição dinâmica"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: lancamentoImg,
//   },
//   {
//     id: 9,
//     name: "Vídeos com Influencers",
//     category: "Redes Sociais",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 1h30",
//     basePrice: 200,
//     basePriceMobile: 150,
//     basePriceDrone: 80,
//     basePriceMobileDrone: 200,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [
//       "Conteúdo com gancho",
//       "Formato Reels/TikTok"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: influencersImg,
//   },
//   {
//     id: 10,
//     name: "Divulgação de Comércio / Loja",
//     category: "Comércio Local",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 2 horas",
//     basePrice: 250,
//     basePriceMobile: 180,
//     basePriceDrone: 80,
//     basePriceMobileDrone: 240,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15", "Drone DJI"],
//     specifications: [
//       "Fachada",
//       "Ambiente",
//       "Serviços"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "3 a 5 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: comercioImg,
//   },
//   {
//     id: 11,
//     name: "Festa Fechada (Chá Revelação / Fralda)",
//     category: "Festas",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 3 horas",
//     basePrice: 300,
//     basePriceMobile: 200,
//     basePriceDrone: 80,
//     basePriceMobileDrone: 250,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15"],
//     specifications: [],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "3 a 5 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: festaFechadaImg,
//   },
//   {
//     id: 12,
//     name: "Vídeos ao Ar Livre (Público)",
//     category: "Eventos Públicos",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 2 horas",
//     basePrice: 200,
//     basePriceMobile: 250,
//     basePriceDrone: 130,
//     basePriceMobileDrone: 300,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15", "Drone DJI"],
//     specifications: [],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 4 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: arLivreImg,
//   },
//   {
//     id: 13,
//     name: "Vídeo-clipe Musical",
//     category: "Clipe Musical",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 4 horas",
//     basePrice: 400,
//     basePriceMobile: 380,
//     basePriceDrone: 180,
//     basePriceMobileDrone: 440,
//     extraHourPrice: 60,
//     hasExtraHour: true,
//     equipments: ["iPhone 15", "Drone DJI"],
//     specifications: [],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "7 a 10 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: videoclipeImg,
//   },
//   {
//     id: 14,
//     name: "Formatura (Infantil / Adulto)",
//     category: "Formaturas",
//     captureType: "Mobile (+ Drone opcional)",
//     durationIncluded: "Até 4 horas",
//     basePrice: 380,
//     basePriceMobile: 300,
//     basePriceDrone: 150,
//     basePriceMobileDrone: 350,
//     extraHourPrice: 50,
//     hasExtraHour: true,
//     equipments: ["iPhone 15", "Drone DJI"],
//     specifications: [
//       "Entrada dos formandos",
//       "Cerimônia e discursos",
//       "Família e convidados",
//       "Momentos de celebração"
//     ],
//     delivery: {
//       digital: true,
//       resolution: "Full HD ou 4K",
//       platforms: ["Google Drive", "OneDrive"],
//       socialVersion: true,
//       averageDeadline: "2 a 3 dias úteis"
//     },
//     notes: "Valores podem variar conforme complexidade e deslocamento.",
//     imageUrl: formaturaImg,
//   },
// ];



// servicesData.js
// Imagens locais da pasta src/assets/img
import droneImg from "../assets/img/drone.jpg";
import casamentoImg from "../assets/img/casamento.jpg";
import aniversarioImg from "../assets/img/aniversario.jpg";
import corporativoImg from "../assets/img/corporativo.jpg";
import produtoImg from "../assets/img/produto.jpg";
import institucionalImg from "../assets/img/institucional.jpg";
import miniDocImg from "../assets/img/mini-doc.jpg";
import lancamentoImg from "../assets/img/lancamento.jpg";
import influencersImg from "../assets/img/influencers.jpg";
import comercioImg from "../assets/img/comercio.jpg";
import festaFechadaImg from "../assets/img/festa-fechada.jpg";
import arLivreImg from "../assets/img/ar-livre.jpg";
import videoclipeImg from "../assets/img/videoclipe.jpg";
import formaturaImg from "../assets/img/formatura.jpg";

// Obs: basePrice continua como referência geral;
// basePriceMobile / basePriceDrone / basePriceMobileDrone
// permitem separar a precificação por tipo de captação.

export const services = [
  {
    id: 1,
    name: "Filmagem com Drone",
    category: "Captação Aérea",
    captureType: "Drone",
    durationIncluded: "Até 30 minutos",
    basePrice: 50,
    basePriceDrone: 50,
    hasExtraHour: true,
    extraHourPrice: 30,
    equipments: ["Drone DJI"],
    specifications: [
      "5 a 7 takes aéreos",
      "Planos panorâmicos",
      "Vista aérea do local",
      "Edição simples com correção básica de cor",
      "Vídeo final editado pronto para compartilhar"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: droneImg,
  },
  {
    id: 2,
    name: "Casamento – Drone + Mobile",
    category: "Casamentos",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 4 horas",
    basePrice: 450,
    basePriceMobile: 380,
    basePriceDrone: 180,
    basePriceMobileDrone: 450,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15", "Drone DJI"],
    specifications: [
      "Making of",
      "Cerimônia",
      "Captação de áudio ambiente",
      "Convidados, detalhes e decoração",
      "Vista aérea",
      "Vídeo resumo emocional",
      "Edição completa com trilha sonora e correção de cor",
      "Entrega de vídeo completo + versão curta para redes sociais"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 5 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: casamentoImg,
  },
  {
    id: 3,
    name: "Aniversário",
    category: "Festas",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 3 horas",
    basePrice: 300,
    basePriceMobile: 250,
    basePriceDrone: 100,
    basePriceMobileDrone: 330,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Aniversariante",
      "Família e convidados",
      "Ambiente e decoração",
      "Vídeo dinâmico",
      "Vídeo final editado com cortes dinâmicos",
      "Versão curta pensada para status e stories"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "1 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: aniversarioImg,
  },
  {
    id: 4,
    name: "Evento Fechado (Corporativo)",
    category: "Corporativo",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 2 horas",
    basePrice: 300,
    basePriceMobile: 280,
    basePriceDrone: 160,
    basePriceMobileDrone: 330,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Registro geral",
      "Ambiente",
      "Momentos-chave",
      "Vídeo institucional curto do evento",
      "Edição com inserção de logotipo e título do evento"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: corporativoImg,
  },
  {
    id: 5,
    name: "Vídeo de Produto",
    category: "Produtos",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 1 hora",
    basePrice: 150,
    basePriceMobile: 100,
    basePriceDrone: 80,
    basePriceMobileDrone: 160,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Close no produto",
      "Detalhes",
      "Vídeo curto para redes sociais",
      "Edição com destaques de texto e cortes rápidos",
      "Entrega de versão otimizada para anúncios e reels"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: produtoImg,
  },
  {
    id: 6,
    name: "Vídeo Institucional",
    category: "Institucional",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 5 horas",
    basePrice: 350,
    basePriceMobile: 350,
    basePriceDrone: 200,
    basePriceMobileDrone: 400,
    extraHourPrice: 70,
    hasExtraHour: true,
    equipments: ["iPhone 15", "Drone DJI"],
    specifications: [
      "Empresa",
      "Ambiente interno e externo",
      "Apresentação profissional",
      "Roteiro básico e orientação de fala",
      "Vídeo final editado com identidade visual da empresa"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "5 a 7 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: institucionalImg,
  },
  {
    id: 7,
    name: "Documentário (Mini Doc)",
    category: "Documentário",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 8 horas",
    basePrice: 500,
    basePriceMobile: 400,
    basePriceDrone: 270,
    basePriceMobileDrone: 540,
    extraHourPrice: 70,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Entrevistas",
      "Imagens de apoio",
      "Narrativa humanizada",
      "Montagem com narrativa e trilha sonora",
      "Vídeo final editado com ritmo cinematográfico"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "10 a 15 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: miniDocImg,
  },
  {
    id: 8,
    name: "Vídeo de Lançamento",
    category: "Lançamentos",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 2 horas",
    basePrice: 250,
    basePriceMobile: 200,
    basePriceDrone: 120,
    basePriceMobileDrone: 260,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Vídeo impactante",
      "Edição dinâmica",
      "Cortes rápidos e transições modernas",
      "Entrega de versão curta em formato vertical para redes sociais"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: lancamentoImg,
  },
  {
    id: 9,
    name: "Vídeos com Influencers",
    category: "Redes Sociais",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 1h30",
    basePrice: 200,
    basePriceMobile: 150,
    basePriceDrone: 80,
    basePriceMobileDrone: 200,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Conteúdo com gancho",
      "Formato Reels/TikTok",
      "Edição dinâmica com legendas e cortes rápidos",
      "Vídeo final pronto para postar nas redes sociais"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: influencersImg,
  },
  {
    id: 10,
    name: "Divulgação de Comércio / Loja",
    category: "Comércio Local",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 2 horas",
    basePrice: 250,
    basePriceMobile: 180,
    basePriceDrone: 80,
    basePriceMobileDrone: 240,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15", "Drone DJI"],
    specifications: [
      "Fachada",
      "Ambiente",
      "Serviços",
      "Vídeo final apresentando os pontos fortes do negócio",
      "Versão curta para status, reels e stories"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "3 a 5 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: comercioImg,
  },
  {
    id: 11,
    name: "Festa Fechada (Chá Revelação / Fralda)",
    category: "Festas",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 3 horas",
    basePrice: 300,
    basePriceMobile: 200,
    basePriceDrone: 80,
    basePriceMobileDrone: 250,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15"],
    specifications: [
      "Momentos principais da revelação",
      "Reações da família e amigos",
      "Vídeo final editado contando a história do evento"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "3 a 5 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: festaFechadaImg,
  },
  {
    id: 12,
    name: "Vídeos ao Ar Livre (Público)",
    category: "Eventos Públicos",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 2 horas",
    basePrice: 200,
    basePriceMobile: 250,
    basePriceDrone: 130,
    basePriceMobileDrone: 300,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15", "Drone DJI"],
    specifications: [
      "Registro do público e do ambiente",
      "Planos gerais do evento",
      "Vídeo final editado em formato destaque"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 4 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: arLivreImg,
  },
  {
    id: 13,
    name: "Vídeo-clipe Musical",
    category: "Clipe Musical",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 4 horas",
    basePrice: 400,
    basePriceMobile: 380,
    basePriceDrone: 180,
    basePriceMobileDrone: 440,
    extraHourPrice: 60,
    hasExtraHour: true,
    equipments: ["iPhone 15", "Drone DJI"],
    specifications: [
      "Captação de performance e cenas extras",
      "Sugestão de planos e movimentos de câmera",
      "Vídeo final editado seguindo o ritmo da música"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "7 a 10 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: videoclipeImg,
  },
  {
    id: 14,
    name: "Formatura (Infantil / Adulto)",
    category: "Formaturas",
    captureType: "Mobile (+ Drone opcional)",
    durationIncluded: "Até 4 horas",
    basePrice: 380,
    basePriceMobile: 300,
    basePriceDrone: 150,
    basePriceMobileDrone: 350,
    extraHourPrice: 50,
    hasExtraHour: true,
    equipments: ["iPhone 15", "Drone DJI"],
    specifications: [
      "Entrada dos formandos",
      "Cerimônia e discursos",
      "Família e convidados",
      "Momentos de celebração",
      "Vídeo final editado com foco nas principais homenagens"
    ],
    delivery: {
      digital: true,
      resolution: "Full HD ou 4K",
      platforms: ["Google Drive", "OneDrive"],
      socialVersion: true,
      averageDeadline: "2 a 3 dias úteis"
    },
    notes: "Valores podem variar conforme complexidade e deslocamento.",
    imageUrl: formaturaImg,
  },
];
