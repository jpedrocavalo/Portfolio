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
    streamId: '',
    youtubeId: 'BVEkWysWKMA',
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
  { year: '2026', grupo: 'talking', streamId: 'db0e90813f1621573992b5f2b6ccd760', youtubeId: 'QAfAJfYf49o' },   // Dr. Gutembergh - Reels 3
  { year: '2026', grupo: 'talking', streamId: 'fb24d8ead762f8e9cdf62884bd164763', youtubeId: 'UG0fLwisH_U' },   // Dr. Gutembergh - Reels 6
  { year: '2026', grupo: 'talking', streamId: '72a7083b07ac9d07dc6ccb0cdb9768ac', youtubeId: 'bh26AsRRqlU' },   // Dr. Gutembergh - Reels 2
  { year: '2026', grupo: 'pgprime', streamId: '45df435cc02dda196a162520fed581da', youtubeId: 'tVyhkeuP1NQ' },   // Black Week PG Prime - Haval H9
  // Novos (01/12/2026): só no YouTube, não listados.
  { year: '2026', grupo: 'conteudos', streamId: 'd2a6c25f707ab9646a6704c6b9f01061', youtubeId: 'RYaLE3El7hs', thumbFrom: 'youtube' }, // Reels estúdio - sobre som (prévia 2)
  { year: '2026', grupo: 'talking', streamId: '33a08cb1a5bc134143e66a32dc71172f', youtubeId: 'NbDRDCYnuKs', thumbFrom: 'youtube' },   // Dr. Gutembergh - Reels 4
  { year: '2026', grupo: 'talking', streamId: '931cba8ad243ea38ef60b991e6a06703', youtubeId: 'Vggrs5saY_4', thumbFrom: 'youtube' },   // Dr. Gutembergh - Reels 4 (outra versão)
  { year: '2026', grupo: 'talking', streamId: 'e7cdfe64d79e8638224bb81aec127ae9', youtubeId: 'BRI0IcV7dqg', thumbFrom: 'youtube' },   // Dr. Gutembergh - Reels 5
];
