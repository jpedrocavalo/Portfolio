/* global React */
/* ════════════════════════════════════════════════════════════════
   MOLDURA DO SITE — cabeçalho, chamada de contato e rodapé
   --------------------------------------------------------------
   As mesmas peças em todas as páginas, pra mudar num lugar só.

   Expõe:
     window.useIsMobile()
     window.SiteHeader({ current, lang, setLang, onContactOpen, colorist })
       current:  'works' | 'about' — qual item fica em negrito
       colorist: true nas páginas do ramo de color (colorist.html e
                 sobree.html). Troca o destino do logo e do menu pra
                 dentro desse ramo, sem saída pro site de editor.
     window.ContactCta({ lang, isMobile })   — "Vamos conversar."
     window.SiteFooter({ lang })             — linha final com o ©
     window.Seta()                           — a seta ↘ que abre os títulos
   ════════════════════════════════════════════════════════════════ */

const TH = window.THEME;
const CH_P = TH.palette;
const CH_F = TH.fonts;

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false);
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return isMobile;
}

// Seta que abre os blocos de título, como na referência.
function Seta({ size }) {
  const s = size || 22;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true"
      style={{ display: 'block', color: CH_P.fg }}>
      <path d="M5 5 L19 19 M19 8 V19 H8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function NavItem({ href, label, active, last, onClick, cores }) {
  const [hover, setHover] = React.useState(false);
  const c = cores || CH_P;
  const style = {
    color: active || hover ? c.fg : c.muted,
    fontWeight: active ? 600 : 400,
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'color 0.2s',
  };
  const inner = <>{label}{last ? '' : ','}</>;
  return href
    ? <a href={href} style={style} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>{inner}</a>
    : <span onClick={onClick} style={style} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>{inner}</span>;
}

// escuro: versão pra página de fundo preto (projeto de colorista). Começa
// transparente por cima da foto e escurece ao rolar.
const CORES_ESCURO = { fg: '#ffffff', muted: 'rgba(255,255,255,0.6)' };

function SiteHeader({ current, lang, setLang, onContactOpen, colorist, escuro }) {
  const isMobile = useIsMobile();
  const P = escuro ? CORES_ESCURO : CH_P;
  const [rolou, setRolou] = React.useState(false);
  React.useEffect(() => {
    if (!escuro) return;
    const f = () => setRolou(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [escuro]);
  const N = window.I18N[lang].nav;
  // O site tem dois ramos que não se cruzam. No de editor, 'Trabalhos' é
  // a home; no de colorista (colorist=true), é o feed de color, e 'Sobre'
  // é a bio de colorista. Quem entra por /colorist fica lá dentro.
  const inicio = colorist ? './colorist.html' : './index.html';
  const items = colorist
    ? [
        { key: 'works', href: './colorist.html', label: N.works },
        { key: 'transformation', href: './color-transformation.html', label: N.transformation },
        { key: 'about', href: './sobree.html', label: N.about },
      ]
    : [
        { key: 'works', href: './index.html', label: N.works },
        { key: 'about', href: './about.html', label: N.about },
      ];
  // No mobile não cabe tudo: some o item da página atual.
  const shown = isMobile ? items.filter((it) => it.key !== current) : items;

  const langBtn = (code) => (
    <span
      onClick={() => setLang(code)}
      style={{
        cursor: 'pointer',
        color: lang === code ? P.fg : P.muted,
        fontWeight: lang === code ? 600 : 400,
        transition: 'color 0.2s',
      }}
    >{code.toUpperCase()}</span>
  );

  const nav = (
    <div style={{ display: 'flex', gap: 6 }}>
      {shown.map((it, i) => (
        <NavItem key={it.key} href={it.href} label={it.label}
          active={it.key === current} last={i === shown.length - 1} cores={P} />
      ))}
    </div>
  );

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 20,
      padding: isMobile ? '16px 20px' : '20px 40px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      fontFamily: CH_F.sans, fontSize: 13, lineHeight: 1,
      color: P.fg,
      background: escuro ? (rolou ? 'rgba(10,10,10,0.72)' : 'transparent') : CH_P.chrome,
      backdropFilter: escuro && !rolou ? 'none' : 'blur(14px)', WebkitBackdropFilter: escuro && !rolou ? 'none' : 'blur(14px)',
      transition: 'background 0.3s',
    }}>
      <a href={inicio} style={{
        fontWeight: 600, color: P.fg, textDecoration: 'none', letterSpacing: '-0.01em',
      }}>{colorist ? 'Jotap Colorist' : 'Jotap Films'}<sup style={{ fontSize: 8, marginLeft: 1, fontWeight: 500 }}>®</sup></a>

      {!isMobile && (
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
          {nav}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 16 : 28 }}>
        {isMobile && nav}
        <span style={{ display: 'flex', gap: 5, fontSize: 11 }}>
          {langBtn('pt')}<span style={{ color: P.muted }}>/</span>{langBtn('en')}
        </span>
        {!isMobile && (
          <span onClick={onContactOpen} style={{ cursor: 'pointer', fontWeight: 500 }}>{N.contact}</span>
        )}
      </div>
    </div>
  );
}

function PillButton({ href, filled, children }) {
  const [hover, setHover] = React.useState(false);
  const base = TH.button(filled);
  const style = hover
    ? { ...base, background: filled ? CH_P.hoverFilled : CH_P.fg, borderColor: filled ? CH_P.hoverFilled : CH_P.fg, color: CH_P.bg }
    : base;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={style}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {children}
    </a>
  );
}

// Chamada de contato no fim das páginas.
// instagram: conta do link (a página de colorista usa jotapcolorist).
function ContactCta({ lang, isMobile, email = 'contato@jotapfilms.com', instagram = 'jotapfilms' }) {
  const t = window.I18N[lang].contact;
  return (
    <section id="contact" style={{
      padding: isMobile ? '80px 20px 72px' : '140px 40px 120px',
      borderTop: TH.sectionRule,
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
      gap: isMobile ? 28 : 40,
      alignItems: 'end',
    }}>
      <div>
        <div style={{ ...TH.label, marginBottom: 18 }}>{t.smallLabel}</div>
        <h2 style={TH.heading(isMobile ? 'clamp(40px, 12vw, 64px)' : 'clamp(48px, 6vw, 104px)')}>
          {t.headingA} {t.headingB}.
        </h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: isMobile ? 'flex-start' : 'flex-end', gap: 16 }}>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <PillButton href="https://wa.me/5584988370946" filled>WhatsApp <span>↗</span></PillButton>
          <PillButton href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}>{email} <span>↗</span></PillButton>
          <PillButton href={`https://www.instagram.com/${instagram}/`}>Instagram <span>↗</span></PillButton>
        </div>
        <div style={TH.label}>{t.openFor}</div>
      </div>
    </section>
  );
}

function SiteFooter({ lang, colorist }) {
  const t = window.I18N[lang].footer;
  return (
    <footer style={{
      padding: '24px 40px',
      borderTop: TH.sectionRule,
      display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
      ...TH.label,
    }}>
      <span style={{ color: CH_P.fg, fontWeight: 600 }}>{colorist ? 'Jotap Colorist' : 'Jotap Films'}<sup style={{ fontSize: 7, marginLeft: 1 }}>®</sup></span>
      <a href={`https://www.instagram.com/${colorist ? 'jotapcolorist' : 'jotapfilms'}/`} target="_blank" rel="noopener noreferrer"
        style={{ color: 'inherit', textDecoration: 'none' }}
        onMouseEnter={(e) => (e.currentTarget.style.color = CH_P.fg)}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'inherit')}
      >Instagram ↗</a>
      <span>{t.rightsReserved}</span>
    </footer>
  );
}

window.useIsMobile = useIsMobile;
window.Seta = Seta;
window.SiteHeader = SiteHeader;
window.PillButton = PillButton;
window.ContactCta = ContactCta;
window.SiteFooter = SiteFooter;
