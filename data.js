/* =====================================================================
   KAROLINA LOPES · KL CLINIC — dados reais (fonte indicada em cada bloco).
   Preços e durações: agenda Fresha da clínica (dez. 2026).
   Tudo o que falta confirmar com a cliente vai marcado  // CONFIRMAR
   ===================================================================== */
window.KL = {
  name: "KL Clinic · Karolina Lopes",
  booking: {
    pt: "https://www.fresha.com/pt/a/karolina-lopes-paco-de-arcos-paco-de-arcos-rua-alfredo-lopes-vilaverde-3-glav4740/booking",
    en: "https://www.fresha.com/a/karolina-lopes-paco-de-arcos-paco-de-arcos-rua-alfredo-lopes-vilaverde-3-glav4740/booking",
    es: "https://www.fresha.com/es/a/karolina-lopes-paco-de-arcos-paco-de-arcos-rua-alfredo-lopes-vilaverde-3-glav4740/booking"
  },
  /* página Fresha da clínica: "Comprar um presente" e "Adquirir um pacote" */
  fresha: "https://www.fresha.com/pt/a/karolina-lopes-paco-de-arcos-paco-de-arcos-rua-alfredo-lopes-vilaverde-3-glav4740",
  wa: "351961510587",
  phoneLabel: "+351 961 510 587",
  instagram: "https://www.instagram.com/karolinalopeess/",
  instagramClinic: "https://www.instagram.com/kl.clinic_6/",
  facebook: "https://www.facebook.com/karolinalopesbeauty",
  spotify: "https://open.spotify.com/playlist/0GdHz3Vp1ZEYrK5FlCsZ5z",
  address: "R. Alfredo Lopes Vilaverde 3, loja A, 2770-218 Paço de Arcos",
  mapsLink: "https://maps.app.goo.gl/pXJFeAPL4CKoodZn8",
  mapsEmbed: "https://www.google.com/maps?q=K.L+CLINIC+Karolina+Lopes,+R.+Alfredo+Lopes+Vilaverde+3,+2770-218+Pa%C3%A7o+de+Arcos&z=16&output=embed",
  livro: "https://www.livroreclamacoes.pt/Inicio/",
  // Horário Fresha (Google Maps coincide). [dia JS 0=domingo, abre, fecha]
  hours: [[1, "10:00", "18:00"], [2, "10:00", "18:00"], [3, "10:00", "18:00"], [4, "10:00", "18:00"], [5, "10:00", "18:00"], [6, "10:00", "18:00"], [0, null, null]],
  ratings: [
    { src: "Google", score: "5,0", count: "13", url: "https://maps.app.goo.gl/pXJFeAPL4CKoodZn8" }
  ],
  /* Avaliações reais do Google Maps (dez. 2026), copiadas sem alterações. */
  reviews: [
    { text: "A Karolina é um amor, sempre disposta a ajudar. Faz um trabalho absolutamente incrível.", who: "Melissa S.", src: "Google" },
    { text: "Atendimento de excelência, serviços especializados e formação de qualidade.", who: "Jeniffer Z.", src: "Google" },
    { text: "Profissional maravilhosa, trabalho impecável e atenciosa. Recomendo 😍😍😍😍❤️", who: "Andreia T.", src: "Google" },
    { text: "Recomendo muito ela e impecável no seu trabalho 🥰 ótimo atendimento e boa localização 🥰♥️", who: "Denise S.", src: "Google" },
    { text: "Espetáculo o ambiente o atendimento ❤️", who: "Luara S.", src: "Google" },
    { text: "A Karol é simplesmente incrível… Eu amo", who: "Selma M.", src: "Google" },
    { text: "Local agradável, ótimas profissionais!", who: "Matteo G.", src: "Google" },
    { text: "Trabalho impecável", who: "Rayane T.", src: "Google" }
  ],
  // fotos reais de clientes entre as avaliações (Instagram da Karolina e da KL Clinic)
  lovePhotos: [
    ["client-elegancia", "Cliente da KL Clinic com extensão de pestanas", "KL Clinic client with lash extensions", "Clienta de KL Clinic con extensiones de pestañas"],
    ["lash-close", "Pestanas em aplicação, de perto", "Lashes being applied, close-up", "Pestañas en aplicación, de cerca"],
    ["look-fox-delicado", "Efeito Fox delicado", "Delicate Fox effect", "Efecto Fox delicado"]
  ],

  /* Serviços (fonte: Fresha). d = duração em minutos ou intervalo; from = "a partir de" */
  services: [
    { id: "lash", pt: "Extensão de pestanas", en: "Lash extensions", es: "Extensiones de pestañas", img: "look-efeito-molhado",
      lead_pt: "Do fio a fio natural ao mega volume: cada efeito é desenhado para o teu olhar.",
      lead_en: "From natural classic to mega volume: every effect is designed for your eyes.",
      lead_es: "Del pelo a pelo natural al mega volumen: cada efecto se diseña para tu mirada.",
      items: [
        { pt: "Fio a Fio", en: "Classic (one-by-one)", es: "Pelo a pelo", d: "90–120", eur: 45, from: true },
        { pt: "Volume Brasileira", en: "Brazilian Volume", es: "Volumen Brasileño", d: "90–120", eur: 40, from: true, best: true },
        { pt: "Volume Egípcio", en: "Egyptian Volume", es: "Volumen Egipcio", d: "60–120", eur: 40, from: true, best: true },
        { pt: "Volume 5D", en: "5D Volume", es: "Volumen 5D", d: "90–120", eur: 40, from: true },
        { pt: "Volume Brown", en: "Brown Volume", es: "Volumen Brown", d: "90–120", eur: 40, from: true, note_pt: "Fios castanhos", note_en: "Brown lashes", note_es: "Pelos castaños" },
        { pt: "Efeito Molhado", en: "Wet Look effect", es: "Efecto Mojado", d: "90", eur: 45, from: true },
        { pt: "Efeito Sirena", en: "Siren effect", es: "Efecto Sirena", d: "60–80", eur: 50, from: true },
        { pt: "Efeito Fox", en: "Fox effect", es: "Efecto Fox", d: "90–120", eur: 55, from: true },
        { pt: "Mega Volume", en: "Mega Volume", es: "Mega Volumen", d: "90–120", eur: 55, from: true },
        { pt: "Remoção de pestanas", en: "Lash removal", es: "Retirada de pestañas", d: "10", eur: 10 }
      ] },
    { id: "lift", pt: "Lash lifting & Brow lamination", en: "Lash lift & Brow lamination", es: "Lash lifting y Brow lamination", img: "look-lash-lifting",
      lead_pt: "Os teus próprios fios, curvados e definidos, sem extensões.",
      lead_en: "Your own lashes and brows, lifted and defined, with no extensions.",
      lead_es: "Tus propios pelos, curvados y definidos, sin extensiones.",
      items: [
        { pt: "Lash lifting", en: "Lash lift", es: "Lash lifting", d: "60", eur: 40, best: true },
        { pt: "Brow lamination", en: "Brow lamination", es: "Brow lamination", d: "50", eur: 40 }
      ] },
    { id: "brows", pt: "Sobrancelhas", en: "Brows", es: "Cejas", img: "brows-design",
      lead_pt: "Design pensado na naturalidade e na direção dos teus fios.",
      lead_en: "Shaping designed around your natural brow hairs.",
      lead_es: "Diseño pensado en la naturalidad y la dirección de tus pelos.",
      items: [
        { pt: "Design de sobrancelha simples", en: "Brow shaping", es: "Diseño de cejas simple", d: "10", eur: 12, best: true },
        { pt: "Design de sobrancelha com henna", en: "Brow shaping with henna", es: "Diseño de cejas con henna", d: "40", eur: 25 },
        { pt: "Sobrancelha + buço", en: "Brows + upper lip", es: "Cejas + bozo", d: "15", eur: 18, was: 22 },
        { pt: "Buço", en: "Upper lip", es: "Bozo", d: "5", eur: 10 },
        { pt: "Remoção de sobrancelha antiga", en: "Old brow pigment removal", es: "Retirada de micropigmentación antigua", d: "40", eur: 75 }
      ] },
    { id: "more", pt: "Lábios & laser", en: "Lips & laser", es: "Labios y láser", img: "studio-lounge",
      lead_pt: "Nanopigmentação labial e depilação a laser de díodo, na mesma clínica.",
      lead_en: "Lip nano-pigmentation and diode laser hair removal, in the same clinic.",
      lead_es: "Nanopigmentación labial y depilación láser de diodo, en la misma clínica.",
      items: [
        { pt: "Nanopigmentação labial", en: "Lip nano-pigmentation", es: "Nanopigmentación labial", d: "60", eur: 100 },
        { pt: "Depilação a laser · corpo todo", en: "Laser hair removal · full body", es: "Depilación láser · cuerpo entero", d: "60", eur: 50 }
      ] }
  ],

  /* Looks reais (Instagram). item = nome do serviço acima (pt). Textos: legendas da Karolina / descrições da Fresha. */
  looks: [
    { cat: "lash", item: "Efeito Molhado", img: "look-efeito-molhado", tag: "trend",
      pt: "Efeito Molhado", en: "Wet Look", es: "Efecto Mojado",
      d_pt: "Estilo, sensualidade e volume: para quem adora um olhar mais marcado, moderno e fora do básico.",
      d_en: "Style, sensuality and volume: for anyone who loves a bolder, modern look that's anything but basic.",
      d_es: "Estilo, sensualidad y volumen: para quien adora una mirada más marcada, moderna y nada básica.",
      alt_pt: "Cliente com Efeito Molhado nas pestanas", alt_en: "Client with Wet Look lash extensions", alt_es: "Clienta con Efecto Mojado en las pestañas" },
    { cat: "lash", item: "Efeito Fox", img: "look-fox", tag: "client",
      pt: "Fox Eyes", en: "Fox Eyes", es: "Fox Eyes",
      d_pt: "O olhar mais alongado, sensual e marcante, sem abrir mão da elegância e da feminilidade.",
      d_en: "A longer, sensual and striking look, without giving up elegance and femininity.",
      d_es: "La mirada más alargada, sensual y marcada, sin renunciar a la elegancia y la feminidad.",
      alt_pt: "Cliente com Efeito Fox", alt_en: "Client with Fox effect lashes", alt_es: "Clienta con Efecto Fox" },
    { cat: "lash", item: "Efeito Fox", img: "look-fox-delicado", tag: "client",
      pt: "Fox delicado", en: "Soft Fox", es: "Fox delicado",
      d_pt: "Efeito Fox delicadinho, exatamente como a cliente pediu.",
      d_en: "A soft Fox effect, exactly as the client asked for.",
      d_es: "Efecto Fox delicado, tal y como lo pidió la clienta.",
      alt_pt: "Efeito Fox delicado numa cliente", alt_en: "Soft Fox effect on a client", alt_es: "Efecto Fox delicado en una clienta" },
    { cat: "lash", item: "Volume Brown", img: "look-volume-brown", tag: "",
      pt: "Castanho ou preto?", en: "Brown or black?", es: "¿Castaño o negro?",
      d_pt: "O castanho dá um look mais suave e natural; o preto realça o olhar com mais intensidade. A escolha é tua.",
      d_en: "Brown gives a softer, more natural look; black adds intensity. The choice is yours.",
      d_es: "El castaño da un look más suave y natural; el negro realza la mirada con más intensidad. Tú eliges.",
      alt_pt: "Cliente loira com extensão de pestanas", alt_en: "Blonde client with lash extensions", alt_es: "Clienta rubia con extensiones de pestañas" },
    { cat: "lift", item: "Lash lifting", img: "look-lash-lifting", tag: "best",
      pt: "Lash lifting", en: "Lash lift", es: "Lash lifting",
      d_pt: "Curvatura, brilho e definição nos teus próprios fios. Resultado até 8 semanas, sem máscara e sem manutenção.",
      d_en: "Curl, shine and definition on your own lashes. Lasts up to 8 weeks, no mascara, no maintenance.",
      d_es: "Curvatura, brillo y definición en tus propios pelos. Dura hasta 8 semanas, sin rímel ni mantenimiento.",
      alt_pt: "Resultado de lash lifting, de perto", alt_en: "Lash lift result, close-up", alt_es: "Resultado de lash lifting, de cerca" },
    { cat: "lift", item: "Lash lifting", img: "look-lash-lifting-2", tag: "",
      pt: "Natural e sofisticado", en: "Natural & refined", es: "Natural y sofisticado",
      d_pt: "Para quem gosta de praticidade no dia a dia, mas quer o olhar sempre bonito e bem cuidado.",
      d_en: "For those who love an easy routine but want their eyes always looking polished.",
      d_es: "Para quien busca practicidad en el día a día pero quiere una mirada siempre cuidada.",
      alt_pt: "Lash lifting com fios naturais curvados", alt_en: "Lash lift with natural curled lashes", alt_es: "Lash lifting con pelos naturales curvados" }
  ],

  /* Curso Pestanas Elite (fonte: Fresha + legendas do Instagram) */
  course: {
    days: "2",                 // posts e mensagens de alunas: "dois dias intensivos" / "2 dias"; Fresha diz "8 h"  // CONFIRMAR
    klarna: 3,                 // pagamento em até 3x com Klarna (post de 25 fev 2026)
    students: "300"            // bio do Instagram: "+300 alunas formadas na Europa"
  },
  alumni: [
    ["aluna-1", "Formação Pestanas Elite, dezembro 2025", "Pestanas Elite training, December 2025", "Formación Pestanas Elite, diciembre 2025"],
    ["aluna-2", "Mais uma aluna certificada", "Another certified student", "Otra alumna certificada"],
    ["alunas-4", "Duas alunas, duas decisões", "Two students, two decisions", "Dos alumnas, dos decisiones"],
    ["aluna-3", "Parabéns, Duda!", "Congratulations, Duda!", "¡Enhorabuena, Duda!"],
    ["alunas-5", "Dois dias intensivos de formação", "Two intensive training days", "Dos días intensivos de formación"],
    ["alunas-6", "Mais duas profissionais Pestanas Elite", "Two more Pestanas Elite professionals", "Dos profesionales Pestanas Elite más"],
    ["alunas-feedback", "Resultado real, alunas preparadas", "Real results, prepared students", "Resultado real, alumnas preparadas"]
  ],

  /* Trabalhos feitos pelas alunas (carrossel "Veja alguns resultados das alunas", Instagram 17 jul 2026) */
  works: [
    ["trabalho-8", "Antes e depois · trabalho de aluna", "Before and after · student work", "Antes y después · trabajo de alumna", "ba"],
    ["trabalho-1", "Trabalho de aluna Pestanas Elite", "Pestanas Elite student work", "Trabajo de alumna Pestanas Elite"],
    ["trabalho-2", "Trabalho de aluna Pestanas Elite", "Pestanas Elite student work", "Trabajo de alumna Pestanas Elite"],
    ["trabalho-4", "Trabalho de aluna Pestanas Elite", "Pestanas Elite student work", "Trabajo de alumna Pestanas Elite"],
    ["trabalho-3", "Trabalho de aluna Pestanas Elite", "Pestanas Elite student work", "Trabajo de alumna Pestanas Elite"],
    ["trabalho-6", "Trabalho de aluna Pestanas Elite", "Pestanas Elite student work", "Trabajo de alumna Pestanas Elite"],
    ["trabalho-5", "Trabalho de aluna Pestanas Elite", "Pestanas Elite student work", "Trabajo de alumna Pestanas Elite"],
  ],
  /* Mensagens reais de alunas (mesmo carrossel, slides "Feedback's das alunas"). Excertos sem alterar, sem nomes. */
  studentQuotes: [
    "A sua forma de ensinar fez toda a diferença no meu percurso. […] Sem dúvida que foi um investimento que valeu muito a pena.",
    "Desde o primeiro contacto senti que era contigo que queria fazer a formação, e hoje tenho a certeza de que fiz a escolha certa.",
    "Foram 2 dias de muito conhecimento mas fizeste com que o digerisse de uma forma leve e fácil, adorei a formação e adorei a tua forma de explicar.",
    "Sempre tive muito medo de começar, agora que comecei não quero mais parar.",
    "É uma formadora maravilhosa, com uma paciência incrível, ensina com tanto cuidado, dedicação e delicadeza que torna tudo mais fácil de aprender.",
    "E eu tenho novidades também, vou finalmente deixar de atender em casa e vou para uma loja 🥹❤️"
  ],
  /* Série gratuita "Posicionamento" no Instagram (nov.–dez. 2026) */
  series: [
    { img: "serie-1", url: "https://www.instagram.com/p/DgP3HmmDUk0/" },
    { img: "serie-2", url: "https://www.instagram.com/p/DgXUVgWDcZ6/" },
    { img: "serie-3", url: "https://www.instagram.com/p/DgcvNAIDbu4/" }
  ],

  /* Galeria do espaço: [img, pt, en, es] (Fresha + Instagram) */
  gallery: [
    ["studio-rececao", "Receção da KL Clinic · Academy", "KL Clinic · Academy reception", "Recepción de KL Clinic · Academy"],
    ["studio-lounge", "Sala de espera com luz natural", "Lounge with natural light", "Sala de espera con luz natural"],
    ["studio-academy", "Sala de formação Pestanas Elite", "Pestanas Elite training room", "Sala de formación Pestanas Elite"],
    ["studio-cafe", "Um café enquanto esperas", "A coffee while you wait", "Un café mientras esperas"],
    ["curso-material", "Apostilas e certificados", "Workbooks and certificates", "Manuales y certificados"],
    ["studio-sofa", "Detalhes do espaço", "Details of the space", "Detalles del espacio"],
    ["studio-chavena", "A experiência KL", "The KL experience", "La experiencia KL"]
  ]
};
