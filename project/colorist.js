/* ════════════════════════════════════════════════════════════════
   PORTFÓLIO DE COLOR — o feed da página jotapfilms.com/colorist
   --------------------------------------------------------------
   Cada item é um trabalho. Na primeira tela ele vira uma capa no
   feed; ao clicar, abre a página do projeto (colorist-project.html):
   fundo preto, um still grande com o nome e os stills abaixo.

     slug   → opcional; o endereço vira colorist-project?w=<slug>.
              Sem ele, vale o nome da pasta das fotos.
     hero   → opcional; o still do topo. Sem ele, usa a capa.
     client → opcional; linha pequena abaixo do nome.
     transformations → opcional; os antes/depois do projeto. Com pelo
              menos um, aparece a aba "Color transformation" abaixo do
              topo. Ex.: [{ before: './color/x-antes.jpg', after: './color/x-depois.jpg' }]

     title  → nome que aparece ao passar o mouse na capa
     year   → ano, logo abaixo do nome
     cover  → a foto da capa no feed
     photos → as fotos da galeria, na ordem em que aparecem.
              A capa não entra sozinha: repita ela aqui se quiser
              que seja a primeira da galeria.

   Onde colocar as fotos: na pasta `colorist/`, uma subpasta por
   trabalho. Exemplo:

     colorist/casamento-grazi/01.jpg
     colorist/casamento-grazi/02.jpg

   e aqui:

     {
       title: 'Casamento Guará & Graziele',
       year: '2026',
       cover: './colorist/casamento-grazi/01.jpg',
       photos: [
         './colorist/casamento-grazi/01.jpg',
         './colorist/casamento-grazi/02.jpg',
       ],
     },

   hidden: true tira o trabalho do feed sem apagar nada.
   ════════════════════════════════════════════════════════════════ */
window.COLORIST = [
  {
    title: 'Pre Wedding',
    year: '2026',
    cover: './colorist/pre-wedding/capa.jpg',
    transformations: [
      { before: './color/Antes-Prewedding.jpg', after: './color/Depois-Prewedding.jpg' },
    ],
    photos: [
      './colorist/pre-wedding/01.jpg',
      './colorist/pre-wedding/02.jpg',
      './colorist/pre-wedding/03.jpg',
      './colorist/pre-wedding/04.jpg',
      './colorist/pre-wedding/05.jpg',
      './colorist/pre-wedding/06.jpg',
      './colorist/pre-wedding/07.jpg',
      './colorist/pre-wedding/08.jpg',
      './colorist/pre-wedding/09.jpg',
      './colorist/pre-wedding/10.jpg',
    ],
  },
  {
    title: 'Making Of da Noiva - Júlia e Ícaro',
    year: '2026',
    cover: './colorist/makingof-julia/capa.jpg',
    transformations: [
      { before: './color/Antes-Makingofjulia.png', after: './color/Depois-Makingofjulia.png' },
    ],
    photos: [
      './colorist/makingof-julia/01.jpg',
      './colorist/makingof-julia/02.jpg',
      './colorist/makingof-julia/03.jpg',
      './colorist/makingof-julia/04.jpg',
      './colorist/makingof-julia/05.jpg',
      './colorist/makingof-julia/06.jpg',
      './colorist/makingof-julia/07.jpg',
      './colorist/makingof-julia/08.jpg',
      './colorist/makingof-julia/09.jpg',
      './colorist/makingof-julia/10.jpg',
      './colorist/makingof-julia/11.jpg',
      './colorist/makingof-julia/12.jpg',
      './colorist/makingof-julia/13.jpg',
      './colorist/makingof-julia/14.jpg',
      './colorist/makingof-julia/15.jpg',
    ],
  },
  {
    title: 'Trailer Casamento - Beatriz e Erick',
    year: '2026',
    cover: './colorist/Wedding-trailer/capa.jpg',
    transformations: [
      { before: './color/Antes-Trailercasamento.jpg', after: './color/Depois-Trailercasamento.jpg' },
    ],
    photos: [
      './colorist/Wedding-trailer/01.jpg',
      './colorist/Wedding-trailer/02.jpg',
      './colorist/Wedding-trailer/03.jpg',
      './colorist/Wedding-trailer/04.jpg',
      './colorist/Wedding-trailer/05.jpg',
      './colorist/Wedding-trailer/06.jpg',
      './colorist/Wedding-trailer/07.jpg',
      './colorist/Wedding-trailer/08.jpg',
      './colorist/Wedding-trailer/09.jpg',
      './colorist/Wedding-trailer/10.jpg',
      './colorist/Wedding-trailer/11.jpg',
      './colorist/Wedding-trailer/12.jpg',
    ],
  },
];
