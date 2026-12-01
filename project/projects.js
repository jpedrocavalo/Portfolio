/* ════════════════════════════════════════════════════════════════
   PROJETOS — trabalhos com vários vídeos sob o mesmo guarda-chuva
   --------------------------------------------------------------
   Fonte única usada por:
     • index.html   — a home, seção "Projetos" com as capas
     • project.html — abre um projeto (?p=índice) e lista seus vídeos
     • video.html   — um vídeo de dentro de um projeto (?p=índice&v=índice)

   Cada projeto:
     title       → nome do evento/projeto (aparece na capa)
     subtitle    → cliente ou contexto, uma linha
     year        → ano
     cover       → imagem da capa (ex: './projects/cobrac.png').
                   Sem isso — ou se o arquivo não existir — usa a capa
                   do primeiro vídeo da lista.
     coverFit    → 'cover' (padrão) preenche o card e corta o excesso.
                   'contain' mostra a arte inteira sem cortar e sem
                   escurecer: use pra logo, cartaz, arte com texto.
     description → texto da página do projeto
     color       → look desenvolvido pro projeto inteiro. Aparece na
                   página do projeto abaixo dos vídeos, com o mesmo
                   comparador, nodes e créditos do bloco de um vídeo.
                   Mesmo formato: { before, after, nodes, powergrade,
                   lut, breakdown }. Some enquanto estiver vazio.

                   Look aplicado a mais de uma câmera? Troque o par
                   before/after por uma lista, cada uma com rótulo:
                     comparisons: [
                       { label: 'Sony', before: '...', after: '...' },
                       { label: 'Blackmagic', before: '...', after: '...' },
                     ],
     videos      → lista de vídeos, mesmo formato de videos.js:
                   { title, streamId, youtubeId, description }
                   e opcionalmente o bloco `color` próprio do vídeo.

   Em qualquer vídeo, `hidden: true` tira ele do ar sem apagar nada —
   útil enquanto o vídeo está sendo atualizado.
   ════════════════════════════════════════════════════════════════ */
window.PROJECTS = [
  {
    title: 'COBRAC',
    subtitle: 'Frame Company',
    year: '2026',
    // Vazio = usa a capa do primeiro vídeo. O logo segue em
    // ./projects/cobrac.png se quiser voltar (com coverFit: 'contain').
    cover: '',
    description: 'Cobertura de edição Real Time e pós-evento no Congresso Brasileiro de Cirurgia e Traumatologia Buco-Maxilo-Facial.',
    videos: [
      {
        title: 'Abertura',
        streamId: '868f80b8cb5ad63f4585db1c6e24e697',
        youtubeId: 'Lvz-7CaKMTU',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Dia 1',
        streamId: '29c6a9e14f66a1a79465f0b2c55fd731',
        youtubeId: 'My95rPharFA',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição Real Time para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Dia 2',
        streamId: 'ba8f7c7be7ad1823fbb80f136e63027a',
        youtubeId: 'om_1w1xagQU',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição Real Time para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Dia 3',
        streamId: '740ee85b8957cb9e86c6317da49c2ed2',
        youtubeId: 'QUlrdJqv6qU',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição Real Time para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Stand da Altrum',
        streamId: '896dd845895c10551232fc031e50fd98',
        youtubeId: 'BVEkWysWKMA',
        thumbFrom: 'youtube', // mesma capa de antes
        // Short vertical: o player abre em 9:16 em vez de 16:9
        vertical: true,
        // Fora do ar enquanto o vídeo é atualizado. Tire esta linha pra voltar.
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Palestra Dr. Alexandre Jácome',
        streamId: 'e000b5f456ffbe8bbfba55c2a0bda7da',
        youtubeId: 'hEzpZxtrGU8',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Materialise dia 1',
        streamId: 'fae41761717fa1b1789e58eccfebbcb4',
        youtubeId: '5HcYlKl8qNA',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Materialise dia 2',
        streamId: '317a2bf950d43859e7ac307797076421',
        youtubeId: 'Y-uVkDipKCU',
        thumbFrom: 'youtube',
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Osteomed Stands',
        streamId: '965ca00112b62808711ab9bd22798027',
        youtubeId: 'CP-8HF5MyPw',
        thumbFrom: 'youtube', // mesma capa de antes
        // Capa própria (original em heroes/Thumb osteomed stands.png)
        poster: './capas/osteomed-stands.jpg',
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        // Também está nos Trabalhos selecionados da home (videos.js)
        title: 'Osteomed Hands-On',
        streamId: '27ece325fd7c23c68a2c3bc248e080e6',
        youtubeId: '5APIH15Dqzs',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
      {
        title: 'Mauricio e Guilherme Hands-On',
        streamId: '7dc59ec45aba050a26bcc43e0602a10c',
        youtubeId: 'pEefDxmzO3Y',
        thumbFrom: 'youtube',
        description: 'Trabalho de edição para o Congresso Brasileiro de cirurgia e traumatologia buco-maxilo facial.\n\nrepresentando a Frame Company',
      },
    ],
  },
  {
    title: 'Click Digital',
    subtitle: 'Frame Company',
    year: '2026',
    cover: '',
    description: '',
    // Look do projeto — aparece abaixo dos vídeos. O mesmo look foi
    // aplicado a duas câmeras, então são duas comparações com rótulo.
    color: {
      comparisons: [
        {
          label: 'Blackmagic',
          before: './color/Click digital/Antes-Blackmagic1.png',
          after:  './color/Click digital/Depois-Blackmagic1.png',
        },
        {
          label: 'Sony',
          before: './color/Click digital/Antes-Sony.png',
          after:  './color/Click digital/Depois-Sony.png',
        },
      ],
      nodes: './color/Click digital/NodeTree.png',
      lut: {
        name: 'LA CREME',
        url: 'https://looks.fjr.io/',
      },
    },
    videos: [
      {
        title: 'Alan Nicolas',
        streamId: '31bdfa33b770e8139d7ada09a71e1dbe',
        youtubeId: 'gvQKwn_Rv9w',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'André e Wanderley',
        streamId: '8e5b047613a63d0e32dbb04eeb881ed0',
        youtubeId: 'H3Fqsdyv2Dk',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Cadu Neiva',
        streamId: 'cc380fb0adb8399e652a95413595e120',
        youtubeId: 'IUSMUQKj4g8',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Diandra',
        streamId: 'ae8ca6b2a9d3a771627eff035ece1086',
        youtubeId: 'VCW5sNH4iPg',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Prof. Gilberto',
        streamId: '580227e2ddbcee79d2518b82ea5b52cd',
        youtubeId: 'm5ONXDVMCxE',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'henRICO MEIreles',
        streamId: '617e60a4fc87d3a9f86341c60927052e',
        youtubeId: 'TZWZGTslZwk',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'João Adolfo',
        streamId: '44fbe8c4e9837513dcf901a25c90ae84',
        youtubeId: 'UrfXK3sruO8',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Mônica Salgado',
        streamId: '71fe3221f9a284f7df9efb147e8858f6',
        youtubeId: 'K0iL6tGXSIs',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Renan',
        streamId: '599273f2ea66200193fc1a3e08e0818f',
        youtubeId: 'QuUDm62NN9E',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Thiago Veras',
        streamId: 'c4cd755dff1a159997f0859415071887',
        youtubeId: 'qDoQuoG4Ea8',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Toguro',
        streamId: '1491a335ab3c15974aa6000d53fbc9b5',
        youtubeId: 'tISm1v0PylA',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
      {
        title: 'Wanderley',
        streamId: 'a5ad66710827ea3cb37152e106601415',
        youtubeId: 'QKY_EhwZVz8',
        thumbFrom: 'youtube', // mesma capa de antes
        description: 'Trabalho freelancer de edição para Frame Company.\nDireção, direção de fotografia e operação de câmera: Frame Company.',
      },
    ],
  },
];
