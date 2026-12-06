/* ════════════════════════════════════════════════════════════════
   LISTA CENTRAL DE VÍDEOS DO PORTFÓLIO
   --------------------------------------------------------------
   Fonte única usada por:
     • index.html — a home, monta o grid "Selected Works" (cards clicáveis)
     • video.html — exibe a página de um vídeo (?v=índice)

   Índice 0 = mais recente. Ao adicionar um trabalho novo, coloque-o
   no TOPO da lista — ele vira automaticamente o "Latest work" da hero.

   De onde vem o vídeo (ver media.js):
     streamId  = UID do Cloudflare Stream — tem prioridade
     youtubeId = ID do YouTube (youtube.com/watch?v=ESTE_AQUI)

   Preencha o streamId pra mover um vídeo do YouTube pro Cloudflare.

   ── ONDE APARECE ──
   Por padrão o vídeo entra nos dois lugares: "Trabalhos selecionados"
   (na home) e "Ver tudo" (works.html).

   featured: false  → tira só dos selecionados; continua no "Ver tudo".
   featuredTitle    → título só no grid da home (ex: 'Toguro - Click
                      Digital'); Ver tudo e página do vídeo usam title.
   hidden: true     → tira do ar de vez (some dos dois), sem apagar nada.
   vertical: true   → vídeo 9:16 (Short/Reel): o player abre em pé.

   ── COLOR (opcional) ──
   Aparece na página do vídeo, abaixo da descrição. Preencha só o que
   já tiver — o resto vira espaço reservado. Se nada estiver preenchido,
   a seção inteira não aparece.

     color: {
       before: './color/nome-antes.jpg',   // frame sem tratamento
       after:  './color/nome-depois.jpg',  // frame tratado
       nodes:  './color/nome-nodes.jpg',   // print da árvore de nodes
       // vídeo do processo — sem esta chave o bloco nem aparece
       breakdown: { streamId: '' },
       // Bases usadas — aparecem abaixo do print de nodes. Pode ter as duas.
       powergrade: { name: '', url: '' },
       lut:        { name: '', url: '' },
     },

   Look aplicado a mais de uma câmera? No lugar de before/after, use
   uma lista com rótulo — vira um comparador por câmera:
     comparisons: [
       { label: 'Sony',       before: '...', after: '...' },
       { label: 'Blackmagic', before: '...', after: '...' },
     ],

   ── CAPA (opcional) ──
   Por padrão a capa vem do YouTube (a que você subiu lá), mesmo com o
   vídeo tocando pelo Cloudflare. Pra mudar isso num vídeo só:

   thumbFrom: 'stream'  → usa um frame do vídeo no Cloudflare
   thumbTime: '4s'      → com thumbFrom 'stream', escolhe qual frame.
                          Aceita '4s', '90s', '1m20s'.
   poster: './capas/nome.jpg'
                        → imagem sua, ganha de tudo. Coloque em project/.
   ════════════════════════════════════════════════════════════════ */
window.VIDEOS = [
  {
    title: '1 ano do Posto cobé',
    year: '2026',
    // Sem categoria: no card aparece só o ano
    streamId: 'c82d9404bda12fe0d3041c1686eab8a3',
    youtubeId: 'Y-VhAgLrrvg',
    thumbFrom: 'youtube', // mesma capa de antes
    // Capa própria (original em 4K em capas/Postocobe.jpg, 2 MB; esta é
    // a versão leve pra web). Ganha do frame do Cloudflare.
    poster: './capas/posto-cobe.jpg',
    description: 'Trabalho freelancer de edição para Vic Filmes.\nDireção, direção de fotografia e operação de câmera: Vic Filmes.',
  },
  {
    title: 'Making Of da Noiva - Júlia e Ícaro',
    year: '2026',
    category: 'Making of',
    streamId: 'a73d0f00fad3bf5f9a6d5b28fb522b00',
    youtubeId: '9MD8pAtQXoU',
    thumbFrom: 'youtube', // mesma capa de antes
    // Capa própria (original em heroes/Thumb Making of.png, 3,5 MB;
    // esta é a versão leve pra web)
    poster: './capas/making-of-julia-depois.jpg', // capa = o Depois do color
    color: {
      before: './color/Antes-Makingofjulia.png',
      after:  './color/Depois-Makingofjulia.png',
      nodes:  './color/Node-Makingofjulia.png',
      breakdown: { streamId: '2df617c38b8b272b27ad0b565ef72e7a', youtubeId: 'D1rRKy5JePI' },
    },
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Osteomed Hands-On',
    year: '2026',
    category: 'COBRAC',
    streamId: '27ece325fd7c23c68a2c3bc248e080e6',
    youtubeId: '5APIH15Dqzs',
    thumbFrom: 'youtube', // mesma capa de antes
    // Fora da lista principal (segue no projeto COBRAC). Tire esta
    // linha pra voltar ao "Ver tudo".
    hidden: true,
    // Color: preencha os caminhos quando as imagens estiverem na pasta color/
    // color: {
    //   before: './color/Antes-OsteomedHandsOn.png',
    //   after:  './color/Depois-OsteomedHandsOn.png',
    //   nodes:  './color/Node-OsteomedHandsOn.png',
    // },
    description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
  },
  {
    title: 'Osteomed Stands',
    year: '2026',
    category: 'COBRAC',
    streamId: '965ca00112b62808711ab9bd22798027',
    youtubeId: 'CP-8HF5MyPw',
    thumbFrom: 'youtube', // mesma capa de antes
    // Capa própria (original em heroes/Thumb osteomed stands.png)
    poster: './capas/osteomed-stands.jpg',
    // Só no "Ver tudo", fora dos selecionados da home.
    featured: false,
    description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
  },
  {
    title: 'Trailer Casamento - Beatriz e Erick',
    year: '2026',
    category: 'Wedding film',
    streamId: 'dd5aa4e199077986fe1f303cf2599cbe',
    youtubeId: '8gt8Q8ZzfDk',
    thumbFrom: 'youtube',
    poster: './capas/trailer-casamento.jpg', // capa = o Depois do color
    color: {
      before: './color/Antes-Trailercasamento.jpg',
      after:  './color/Depois-Trailercasamento.jpg',
      powergrade: {
        name: 'CinePrint Studio',
        url: 'https://www.tombolles.net/cineprint-studio',
      },
      breakdown: { streamId: 'c06cabdc4557b5ef5acf4bf2a1f14974', youtubeId: 'd9m5OHT22cw' },
    },
    description: 'Edição e finalização para Capítulos Films.',
  },
  {
    title: 'Toguro',
    // Só no grid da home; no resto o título fica sem o sufixo.
    featuredTitle: 'Toguro - Click Digital',
    year: '2026',
    category: 'Click Digital',
    streamId: '1491a335ab3c15974aa6000d53fbc9b5',
    youtubeId: 'tISm1v0PylA',
    thumbFrom: 'youtube', // mesma capa de antes
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'XV Sofia',
    year: '2026',
    category: 'Sweet 15 film',
    streamId: '7fc60480d966835d6532c10eadf92e03', // versão nova (02/12/2026)
    youtubeId: 'X-CdVrMuhlw',
    thumbFrom: 'youtube',
    poster: './capas/xv-sofia.jpg', // capa = o Depois do color
    color: {
      before: './color/Antes-XVSofia.jpg',
      after:  './color/Depois-XVSofia.jpg',
      nodes:  './color/Node-XVSofia.png',
      powergrade: {
        name: 'CinePrint Studio',
        url: 'https://www.tombolles.net/cineprint-studio',
      },
      breakdown: { streamId: '890db37ff74564f1311d460a2f31a074', youtubeId: 'mTbsDhtG5I8' },
    },
    description: 'Edição e finalização para Capítulos Films.',
  },
  {
    title: 'Pre Wedding',
    year: '2026',
    category: 'Pre Wedding Session',
    streamId: 'f9cc938298d6e0fb48998c5840057db2',
    youtubeId: 'Ipon4iQpWMQ',
    thumbFrom: 'youtube',
    poster: './capas/pre-wedding.jpg', // capa = o Depois do color
    featured: false, // visível no "Ver tudo"
    color: {
      before: './color/Antes-Prewedding.jpg',
      after:  './color/Depois-Prewedding.jpg',
      nodes:  './color/Node-Prewedding.png',
      breakdown: { streamId: 'b62bed2505529300c5cd26e2716f52df', youtubeId: 'Sydr_1pNoUg' },
    },
    description: 'Edição e finalização para Capítulos Films.',
  },
  {
    title: 'Prof. Gilberto',
    // Só no grid da home; no resto o título fica sem o sufixo.
    featuredTitle: 'Prof. Gilberto - Click Digital',
    year: '2026',
    category: 'Click Digital',
    streamId: '580227e2ddbcee79d2518b82ea5b52cd',
    youtubeId: 'm5ONXDVMCxE',
    thumbFrom: 'youtube', // mesma capa de antes
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Formatura da Gio',
    year: '2026',
    category: 'Graduation film',
    streamId: 'e18e064a56ced6553e0ec220def58618',
    youtubeId: 'i2zMYQGhsQU',
    thumbFrom: 'youtube', // mesma capa de antes
    // Só no "Ver tudo": a home fica com 6.
    featured: false,
    // Frames verticais (9:16) — a moldura se adapta sozinha.
    poster: './capas/formatura-gio.jpg', // capa = o Depois do color
    color: {
      before: './color/Antes-FormaturaGio.png',
      after:  './color/Depois-FormaturaGio.png',
      nodes:  './color/Node-FormaturaGio.png',
      lut: {
        name: 'LA CREME',
        url: 'https://looks.fjr.io/',
      },
      // Sem breakdown ainda — sem a chave, o bloco nem aparece.
    },
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'henRICO MEIreles',
    year: '2026',
    category: 'Click Digital',
    streamId: '617e60a4fc87d3a9f86341c60927052e',
    youtubeId: 'TZWZGTslZwk',
    thumbFrom: 'youtube', // mesma capa de antes
    // Só no "Ver tudo", fora dos selecionados da home.
    featured: false,
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'São Julhão do Riachuelo Contact Center',
    hidden: true, // tirado do site (ADPAZ/Riachuelo)
    year: '2026',
    category: 'Aftermovie',
    streamId: 'fd615f2e70246c9f3922cfcf86b58086',
    youtubeId: 'KyalhB1Udh4',
    thumbFrom: 'youtube', // mesma capa de antes
    featured: false, // visível no "Ver tudo"
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Pre Wedding Thaynara e Ruan',
    year: '2026',
    category: 'Pre Wedding Session',
    streamId: '44d487d915c51a3b1dd41d3d9ee425cc',
    youtubeId: 'IzkRaAMCK7E',
    thumbFrom: 'youtube', // mesma capa de antes
    // Só no "Ver tudo": a home fica com 6.
    featured: false,
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Corte Pastor Edson - Igreja ADPAZ',
    hidden: true, // tirado do site (ADPAZ/Riachuelo)
    year: '2026',
    category: 'Corte',
    streamId: '91bd705f3afb67bbe3940b1c89725477',
    youtubeId: 'tXvVcFDQ8v0',
    thumbFrom: 'youtube', // mesma capa de antes
    featured: false, // visível no "Ver tudo"
    description: 'Trabalho voluntário de edição para a igreja ADPaz - Campus Zona Sul',
  },
  {
    title: 'Desfile Riachuelo Contact Center',
    hidden: true, // tirado do site (ADPAZ/Riachuelo)
    year: '2026',
    category: 'Desfile',
    streamId: '2f0edcdeec3d19dfdc37d62c0458d121',
    youtubeId: 'C1hckGs0EIQ',
    thumbFrom: 'youtube',
    featured: false, // visível no "Ver tudo"
    color: {
      breakdown: { streamId: '8f60ffde5c574b441c8f7cfb0fa993ce', youtubeId: 'JrbH6NxLlXg' },
    },
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Vender é minha arte',
    year: '2026',
    category: 'Frame Company',
    streamId: '814ed84eea8f5df5116be4b4d104cf05',
    youtubeId: 'lDxuQXhBGoU',
    // Sem YouTube, a capa vem de um frame do Cloudflare. O primeiro
    // quadro é preto (fade in), então escolhemos um mais à frente.
    thumbTime: '15s',
    featured: false, // saiu da home (01/12/2026); segue no "Ver tudo"
    description: 'Trabalho de edição Real Time para o evento Vender é minha arte.\n\nrepresentando a Frame Company',
  },
  {
    title: 'Aftermovie - Guará e Graziele',
    year: '2026',
    category: 'Wedding film',
    streamId: '9e9771ce9e088a4aa0f8ae636945b9eb',
    youtubeId: 'uMAAN81NUl4',
    thumbFrom: 'youtube', // mesma capa de antes
    poster: './capas/casamento-grazi.jpg', // capa = o Depois do color
    featured: false, // saiu da home (02/12/2026); segue no "Ver tudo"
    color: {
      before: './color/Antes-CasamentoGrazi.png',
      after:  './color/Depois-CasamentoGrazi.png',
      semTransformation: true, // fora da página Color transformation
      powergrade: {
        name: 'VCF PowerGrade V02',
        url: 'https://vincentcolorfilm.com/products/vcf-powergrade-v02',
      },
      breakdown: { streamId: 'f0a000100232ad45614997b60eafa9e8', youtubeId: 'XyllHy_dS2M' },
    },
    description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
  },
  {
    title: 'Batismo - Igreja ADPAZ',
    hidden: true, // tirado do site (ADPAZ/Riachuelo)
    year: '2026',
    category: 'Igreja ADPAZ',
    streamId: '8fdef96dab09febe292b9b118e00e6e7',
    youtubeId: '57KpYnk0A1s',
    thumbFrom: 'youtube',
    featured: false, // visível no "Ver tudo"
    description: 'Trabalho voluntário de edição para a igreja ADPaz - Campus Zona Sul',
  },
  {
    title: 'After Vigília - Igreja ADPAZ',
    hidden: true, // tirado do site (ADPAZ/Riachuelo)
    year: '2026',
    category: 'Igreja ADPAZ',
    streamId: 'fc2772216c03a46ab729c4c82ac18f06',
    youtubeId: 'zV04tSv7QZw',
    thumbFrom: 'youtube',
    featured: false, // visível no "Ver tudo"
    description: 'Trabalho voluntário de edição para a igreja ADPaz - Campus Zona Sul',
  },
];
