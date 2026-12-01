/* ════════════════════════════════════════════════════════════════
   LISTA CENTRAL DE VÍDEOS SHORT-FORM (verticais 9:16)
   --------------------------------------------------------------
   Fonte única usada por:
     • index.html (home) — seção "Short-form" com scroll horizontal
     • short-form.html — grid completo estilo Instagram

   streamId    = UID do Cloudflare Stream — tem prioridade
   youtubeId   = ID do vídeo/Short no YouTube
   subtitle    = linha curta (cliente · contexto)
   description = texto do modal. Use \n pra quebrar linha.
   grupo       = seção da página short-form.html, na ordem:
                   'pgprime'   → Grupo PG Prime
                   'talking'   → Talking-Head Comercial
                   'conteudos' → Conteúdos (também é onde cai quem não tem grupo)

   ── CAPA (opcional) ──
   Padrão: vem do YouTube, mesmo tocando pelo Cloudflare.
   thumbFrom: 'stream'      → usa um frame do vídeo no Cloudflare
   thumbTime: '4s'          → com 'stream', escolhe qual frame
   poster: './capas/x.jpg'  → imagem sua, ganha de tudo

   ── COLOR (opcional) ──
   Igual ao de videos.js, aparece dentro do modal abaixo da descrição.
   Some quando nada está preenchido.

     color: {
       before: './color/nome-antes.png',
       after:  './color/nome-depois.png',
       nodes:  './color/nome-nodes.png',
       powergrade: { name: '', url: '' },
       lut:        { name: '', url: '' },
       // opcional: sem esta chave, o bloco do breakdown nem aparece
       breakdown: { streamId: '' },
     },
   ════════════════════════════════════════════════════════════════ */
window.SHORTFORM = [
  {
    title: 'Stand da Altrum',
    grupo: 'conteudos',
    subtitle: 'COBRAC · Frame Company',
    year: '2026',
    streamId: '896dd845895c10551232fc031e50fd98',
    youtubeId: 'BVEkWysWKMA',
    thumbFrom: 'youtube', // mesma capa de antes
    // Fora do ar enquanto o vídeo é atualizado. Tire esta linha pra voltar.
    hidden: true,
    description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
  },
  {
    title: 'Formatura da Gio',
    grupo: 'conteudos',
    subtitle: 'Frame Company',
    year: '2026',
    streamId: 'e18e064a56ced6553e0ec220def58618',
    youtubeId: 'i2zMYQGhsQU',
    thumbFrom: 'youtube', // mesma capa de antes
    // Fora do ar. Tire esta linha pra voltar.
    hidden: true,
    // Mesmo trabalho que aparece em videos.js — mesma color.
    poster: './capas/formatura-gio.jpg', // capa = o Depois do color
    color: {
      before: './color/Antes-FormaturaGio.png',
      after:  './color/Depois-FormaturaGio.png',
      nodes:  './color/Node-FormaturaGio.png',
      lut: {
        name: 'LA CREME',
        url: 'https://looks.fjr.io/',
      },
    },
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Reels Test',
    grupo: 'conteudos',
    subtitle: 'Material do Lucas haither',
    year: '2026',
    streamId: 'd2d30e79ee9d8525478731dafb5c2250',
    youtubeId: 'OS2igPCMd6Y',
    thumbFrom: 'youtube', // mesma capa de antes
    poster: './capas/reels-lucas.jpg', // capa = o Depois do color
    color: {
      before: './color/Antes-ReelsLucas.png',
      after:  './color/Depois-ReelsLucas.png',
      nodes:  './color/Node-ReelsLucas.png',
      lut: {
        name: 'LA CREME',
        url: 'https://looks.fjr.io/',
      },
    },
    description: 'Material do Lucas haither.',
  },
  // youtubeId = mesmo vídeo, não listado no YouTube (casado pela duração).
  // Continua tocando pelo Cloudflare até a troca de 21/12 (FONTE_PREFERIDA em media.js).
  { year: '2026', grupo: 'conteudos', streamId: 'f4bf4cb3efd3de240ce415406da19362', youtubeId: 'npFxcccuCi0' }, // Reels estúdio - composição e edição
  { year: '2026', grupo: 'talking', streamId: 'db0e90813f1621573992b5f2b6ccd760', youtubeId: 'QAfAJfYf49o', description: 'Edição e finalização para Vic Filmes.' },   // Dr. Gutembergh - Reels 3
  { year: '2026', grupo: 'talking', streamId: 'fb24d8ead762f8e9cdf62884bd164763', youtubeId: 'UG0fLwisH_U', description: 'Edição e finalização para Vic Filmes.' },   // Dr. Gutembergh - Reels 6
  { year: '2026', grupo: 'talking', streamId: '72a7083b07ac9d07dc6ccb0cdb9768ac', youtubeId: 'bh26AsRRqlU', description: 'Edição e finalização para Vic Filmes.' },   // Dr. Gutembergh - Reels 2
  { year: '2026', grupo: 'pgprime', streamId: '45df435cc02dda196a162520fed581da', youtubeId: 'tVyhkeuP1NQ' },   // Black Week PG Prime - Haval H9
  // Novos (01/12/2026): só no YouTube, não listados.
  { year: '2026', grupo: 'conteudos', streamId: 'd2a6c25f707ab9646a6704c6b9f01061', youtubeId: 'RYaLE3El7hs', thumbFrom: 'youtube' }, // Reels estúdio - sobre som (prévia 2)
  { year: '2026', grupo: 'talking', streamId: '33a08cb1a5bc134143e66a32dc71172f', youtubeId: 'NbDRDCYnuKs', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' },   // Dr. Gutembergh - Reels 4
  { year: '2026', grupo: 'talking', streamId: '931cba8ad243ea38ef60b991e6a06703', youtubeId: 'Vggrs5saY_4', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' },   // Dr. Gutembergh - Reels 4 (outra versão)
  { year: '2026', grupo: 'talking', streamId: 'e7cdfe64d79e8638224bb81aec127ae9', youtubeId: 'BRI0IcV7dqg', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' },   // Dr. Gutembergh - Reels 5
  // Talking-Head (01/12/2026): YouTube não listado + Cloudflare.
  { year: '2026', grupo: 'talking', streamId: 'e8407e58bce58a40f36f50853d360d4c', youtubeId: 'tC_IyVOKWMI', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Hipócrates
  { year: '2026', grupo: 'talking', streamId: 'c5abf67280f4ffa9c30c31c97858d523', youtubeId: 'u2hsMsBynd4', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Êxito
  { year: '2026', grupo: 'talking', streamId: '4d8ab7900705bfc2eb6f472e45798e10', youtubeId: 'WVdQZRZR5OQ', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Vacinação
  { year: '2026', grupo: 'talking', streamId: '35409ef6ba75a3c8fdacdec1098ddb22', youtubeId: 'B14YUWPMFns', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Qual roupa ir
  { year: '2026', grupo: 'talking', streamId: '927f84fbbcefe6545af205a0e97e4567', youtubeId: 'yLOgvXCeJpw', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Qual processo
  { year: '2026', grupo: 'talking', streamId: '5adf12781f6054b11458439ffd0fe768', youtubeId: 'HjTlwgEiWbo', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Novembro Azul
  { year: '2026', grupo: 'talking', streamId: 'a63a56b6b00ba1286d818fc9e0beb7d2', youtubeId: 'tm8pe-fR0ZA', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Inauguração Bendle
  { year: '2026', grupo: 'talking', streamId: '1fe57b514bd7ab50669dc8c747961c84', youtubeId: '1-Y0TJc6HvQ', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Paulo conteúdo
  { year: '2026', grupo: 'talking', streamId: 'b9178c32cc9e60e727739cf040ced161', youtubeId: 'NvaO3KAUGv0', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Organização
  { year: '2026', grupo: 'talking', streamId: '59c34a43e11196e8b8c76d875b783b2c', youtubeId: 'ikFgZHQFh2c', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Nenel loja com lettering
  { year: '2026', grupo: 'talking', streamId: '69b2527ecd06b97bc38032c08db2eef9', youtubeId: 'ucCVXgj6rh4', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Nenel apresentação
  { year: '2026', grupo: 'talking', streamId: '0c55803031756f498c8eabd25eae478a', youtubeId: 'nE_NCA9FfzQ', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Nenel 4
  { year: '2026', grupo: 'talking', streamId: '2dbbb0aa45a8dc1df9eb20f93813540e', youtubeId: 'KFIIybe15Hw', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Nenel 3
  { year: '2026', grupo: 'talking', streamId: '99fe65ee32261d5b9599e129dc9bd3e6', youtubeId: 'vB5gEQ9FzYM', thumbFrom: 'youtube', description: 'Edição e finalização para Vic Filmes.' }, // Inauguração TH
  // Grupo PG Prime (01/12/2026): YouTube não listado + Cloudflare.
  { year: '2026', grupo: 'pgprime', streamId: '1aa4cedc9c29fff8b418fc6041b6a976', youtubeId: 'lDY-BdowlTM', thumbFrom: 'youtube' }, // Volvo 0511
  { year: '2026', grupo: 'pgprime', streamId: 'f4cca6ae518ecb6a820cb4fac618d73c', youtubeId: 'm5kuT6zmrug', thumbFrom: 'youtube' }, // Terapia automotiva
  { year: '2026', grupo: 'pgprime', streamId: 'dbc713a3418da2206cb145af6dacd3ea', youtubeId: 'E5VVbaEATwQ', thumbFrom: 'youtube' }, // RAM 1211
  { year: '2026', grupo: 'pgprime', streamId: '631993834394dc914cf34ecbc49a5dbf', youtubeId: 'o2P_6BUnLYQ', thumbFrom: 'youtube' }, // Preso no reels
  { year: '2026', grupo: 'pgprime', streamId: 'b900dba6c081cd53963316497e9795b4', youtubeId: 'Bl5XBAvCcco', thumbFrom: 'youtube' }, // H6 Black week
  { year: '2026', grupo: 'pgprime', streamId: '1a81102fc57be545d4ca97bc64983a31', youtubeId: 'jF9SU-SAN44', thumbFrom: 'youtube' }, // EX40 1211
  { year: '2026', grupo: 'pgprime', streamId: '01be4e8931ddac33b4e1d8333e75a218', youtubeId: 'rFg-oLrvno8', thumbFrom: 'youtube' }, // ES90 1211
  { year: '2026', grupo: 'pgprime', streamId: 'bf28c01defd7aa4447e48cd65156faf0', youtubeId: 'W7WCAo89vYA', thumbFrom: 'youtube' }, // Chamada Dia D
  { year: '2026', grupo: 'pgprime', streamId: '6cf202c907570361729065a7bf032400', youtubeId: 'EJs4hXm-mMY', thumbFrom: 'youtube' }, // Carro evento 1811
  { year: '2026', grupo: 'pgprime', streamId: 'a8232b136cb8afd4081aeeb97c8f8f2e', youtubeId: 'aTnlpSV6Ad4', thumbFrom: 'youtube' }, // Black PGPrime
  { year: '2026', grupo: 'pgprime', streamId: '84d0b8d581e789ac69cbe2818b72ef5c', youtubeId: 'TwDAsxu0atk', thumbFrom: 'youtube' }, // Black 2 Jeep
  { year: '2026', grupo: 'pgprime', streamId: 'c455102c01e214f21331bef2b56c6f0e', youtubeId: 'm5F1ba78y0U', thumbFrom: 'youtube' }, // Black 1 LeapMotor
  { year: '2026', grupo: 'pgprime', streamId: '06980709bd3e99ec1bb9597294b17e24', youtubeId: 'j4JPmV8W3NQ', thumbFrom: 'youtube' }, // Algoritmo
  { year: '2026', grupo: 'pgprime', streamId: '9bd1e4d9579ed0951d1e25bda14beb87', youtubeId: '7e1puR2MxqA', thumbFrom: 'youtube' }, // 0511 noite
  // Novos (01/12/2026)
  { hidden: true, title: 'Mauricio - Palestra', subtitle: 'COBRAC · Frame Company', year: '2026', grupo: 'conteudos', streamId: '6c346906243f00ed82fc4df19c11a8bc', youtubeId: 'pFfIUTCkhs0', thumbFrom: 'youtube' },
  { hidden: true, title: 'Guilherme - Palestra', subtitle: 'COBRAC · Frame Company', year: '2026', grupo: 'conteudos', streamId: 'eb559967d9feae1525fd50f0a570a5af', youtubeId: 'OQn7O94kTWY', thumbFrom: 'youtube' },
  { hidden: true, title: 'Gymga', year: '2026', grupo: 'conteudos', streamId: 'acef6b7e89ef36bb9936f35aa3107598', youtubeId: '_BDD0PH_GsA', thumbFrom: 'youtube' },
];
