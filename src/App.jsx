import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

// ============================================================================
// DESIGN TOKENS — shared with gpsettlements.com
// ============================================================================
const COLORS = {
  green900: '#0F2E1B',
  green800: '#1F4A2E',
  green600: '#3A6B4A',
  green400: '#5B8E3E',
  gold: '#C9A961',
  goldDark: '#8B6F2F',
  cream: '#F5F2E8',
  paper: '#FAFAF7',
  ink: '#1A1A1A',
  inkSecondary: '#4A4A4A',
  inkMuted: '#7A7A7A',
  border: '#D8D4C7',
  borderLight: '#E8E4D7',
};

const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = 'ui-sans-serif, system-ui, -apple-system, sans-serif';
const CONTACT = 'mailto:info@thegreenpointgroup.com';
const GPS_URL = 'https://www.gpsettlements.com';

// ============================================================================
// HEADER — two-tier, sticky (mirrors gpsettlements)
// ============================================================================
function Header({ active }) {
  const [hoverKey, setHoverKey] = useState(null);
  const navItems = [
    { key: 'group', label: 'The Group', href: '#group' },
    { key: 'platform', label: 'Platform', href: '#platform' },
    { key: 'approach', label: 'Approach', href: '#approach' },
    { key: 'contact', label: 'Contact', href: '#contact' },
  ];
  function navPillStyle(item) {
    const isActive = active === item.key;
    const isHover = hoverKey === item.key;
    return {
      background: isActive ? COLORS.gold : isHover ? 'rgba(201,169,97,0.18)' : 'rgba(255,255,255,0.04)',
      border: isActive ? `1px solid ${COLORS.gold}` : '1px solid rgba(255,255,255,0.16)',
      color: isActive ? COLORS.green900 : COLORS.cream,
      cursor: 'pointer',
      fontFamily: SANS,
      fontSize: '0.85rem',
      fontWeight: isActive ? 600 : 500,
      padding: '0.55rem 1.1rem',
      borderRadius: '4px',
      transition: 'all 0.15s',
      whiteSpace: 'nowrap',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
    };
  }
  return (
    <header style={{ backgroundColor: COLORS.green900, color: COLORS.cream, position: 'sticky', top: 0, zIndex: 50 }}>
      {/* Row 1 — brand + CTA */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0.9rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none', color: COLORS.cream, whiteSpace: 'nowrap' }}>
          <svg width="28" height="28" viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
            <circle cx="32" cy="32" r="32" fill="#1F4A2E" />
            <circle cx="32" cy="32" r="27" fill="none" stroke="#C9A961" strokeWidth="1.5" />
            <text x="50%" y="50%" dy="0.345em" textAnchor="middle" fontFamily={SERIF} fontSize="38" fill="#C9A961">G</text>
          </svg>
          <span style={{ fontFamily: SERIF, fontSize: '0.95rem', letterSpacing: '0.12em', fontWeight: 500 }}>THE GREENPOINT GROUP</span>
        </a>
        <a href={CONTACT} style={{ backgroundColor: 'transparent', color: COLORS.cream, border: `1px solid ${COLORS.gold}`, padding: '0.6rem 1.2rem', fontFamily: SANS, fontSize: '0.78rem', letterSpacing: '0.05em', cursor: 'pointer', whiteSpace: 'nowrap', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
          Contact us
        </a>
      </div>
      {/* Row 2 — explore pills */}
      <nav style={{ maxWidth: '1200px', margin: '0 auto', padding: '0.7rem 2rem', display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.68rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(245,242,232,0.45)', marginRight: '0.4rem', fontWeight: 500 }}>Explore</span>
        {navItems.map((item) => (
          <a key={item.key} href={item.href} onMouseEnter={() => setHoverKey(item.key)} onMouseLeave={() => setHoverKey(null)} style={navPillStyle(item)}>
            {item.label}
          </a>
        ))}
        <a href={GPS_URL} target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHoverKey('gps')} onMouseLeave={() => setHoverKey(null)}
          style={{ ...navPillStyle({ key: 'gps' }), marginLeft: 'auto', borderColor: 'rgba(201,169,97,0.4)' }}>
          GP Settlements&nbsp;&#8599;
        </a>
      </nav>
    </header>
  );
}

// ============================================================================
// SECTION — reusable (mirrors gpsettlements)
// ============================================================================
function Section({ id, label, title, intro, children, dark = false }) {
  return (
    <section id={id} style={{ backgroundColor: dark ? COLORS.green900 : 'transparent', color: dark ? COLORS.cream : COLORS.ink, padding: '6rem 0', borderTop: dark ? 'none' : `1px solid ${COLORS.borderLight}` }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {label && (
          <div style={{ fontFamily: SANS, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: dark ? COLORS.gold : COLORS.goldDark, marginBottom: '1.5rem', fontWeight: 600 }}>{label}</div>
        )}
        {title && (
          <h2 style={{ fontFamily: SERIF, fontSize: '2.75rem', lineHeight: 1.15, fontWeight: 400, letterSpacing: '-0.015em', marginBottom: intro ? '1.5rem' : '2.5rem', color: dark ? COLORS.cream : COLORS.green900, maxWidth: '900px', marginTop: 0 }}>{title}</h2>
        )}
        {intro && (
          <p style={{ fontSize: '1.15rem', lineHeight: 1.65, color: dark ? 'rgba(245,242,232,0.82)' : COLORS.inkSecondary, maxWidth: '720px', marginBottom: '3rem', marginTop: 0 }}>{intro}</p>
        )}
        {children}
      </div>
    </section>
  );
}

// ============================================================================
// HERO
// ============================================================================
function Hero() {
  return (
    <section style={{ backgroundColor: COLORS.green900, color: COLORS.cream, padding: '6rem 0 8rem', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ fontFamily: SANS, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: COLORS.gold, marginBottom: '2rem' }}>
          A Holding Company for Specialist Advisory Businesses
        </div>
        <h1 style={{ fontFamily: SERIF, fontSize: '4.5rem', lineHeight: 1.05, fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '2rem', maxWidth: '960px', marginTop: 0 }}>
          Settlement strategy and operating expertise for the plaintiffs&rsquo; bar.
        </h1>
        <p style={{ fontSize: '1.2rem', lineHeight: 1.6, maxWidth: '660px', color: 'rgba(245,242,232,0.85)', marginBottom: '3rem' }}>
          The Greenpoint Group is the parent of two complementary advisory firms serving plaintiff law firms and their clients &mdash; one focused on settlement strategy, the other on the business of running a firm.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#platform" style={{ backgroundColor: COLORS.gold, color: COLORS.green900, border: 'none', padding: '1rem 2rem', fontFamily: SANS, fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.02em', cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Explore the platform <ArrowRight size={16} />
          </a>
          <a href={CONTACT} style={{ backgroundColor: 'transparent', color: COLORS.cream, border: '1px solid rgba(245,242,232,0.4)', padding: '1rem 2rem', fontFamily: SANS, fontSize: '0.95rem', cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
            Get in touch
          </a>
        </div>
        {/* meta row */}
        <div style={{ marginTop: '5rem', display: 'flex', gap: '3.5rem', flexWrap: 'wrap' }}>
          {[['Operating Businesses', 'Two'], ['Focus', 'Plaintiff Law Firms'], ['Model', 'Specialist Advisory']].map(([k, v]) => (
            <div key={k}>
              <div style={{ fontSize: '0.72rem', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'rgba(245,242,232,0.6)' }}>{k}</div>
              <div style={{ fontFamily: SERIF, fontSize: '1.1rem', color: COLORS.cream, marginTop: '0.25rem' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// THE GROUP
// ============================================================================
function TheGroup() {
  const pillars = [
    ['01', 'Specialist by design', 'Each business is built around one discipline and run by people who have done the work.'],
    ['02', 'Aligned incentives', 'Senior advisory mandates focused squarely on the client\u2019s outcome.'],
    ['03', 'Senior attention', 'Principal-led engagements. Clients work with decision-makers, not layers.'],
    ['04', 'One relationship', 'Two complementary practices reachable through a single, trusted partner.'],
  ];
  return (
    <Section id="group" label="The Group" title="A single platform. Two specialized practices.">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
        <div>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.75, color: COLORS.inkSecondary, marginTop: 0, marginBottom: '1.4rem' }}>
            The Greenpoint Group is a privately held holding company that brings together focused advisory businesses built for the plaintiffs&rsquo; bar. Each operating firm is a specialist in its own right; together they let a single relationship reach across both the financial outcomes of litigation and the operations of the firms that pursue it.
          </p>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.75, color: COLORS.inkSecondary, margin: 0 }}>
            Founded by veterans of litigation finance and law-firm operations, the Group&rsquo;s businesses advise &mdash; bringing structure, discipline, and senior judgment to decisions that are too important to improvise.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', backgroundColor: COLORS.border, border: `1px solid ${COLORS.border}` }}>
          {pillars.map(([num, h, b]) => (
            <div key={num} style={{ backgroundColor: COLORS.cream, padding: '1.8rem 1.6rem' }}>
              <div style={{ fontFamily: SERIF, color: COLORS.goldDark, fontSize: '0.95rem' }}>{num}</div>
              <h4 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: '1.2rem', margin: '0.6rem 0 0.5rem', color: COLORS.green900 }}>{h}</h4>
              <p style={{ fontSize: '0.9rem', color: COLORS.inkMuted, lineHeight: 1.55, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ============================================================================
// PLATFORM — two businesses
// ============================================================================
function BusinessRow({ eyebrow, name, sub, body, caps, cardLabel, link, alt }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '4rem', alignItems: 'start', marginBottom: '3.5rem' }}>
      <div>
        <div style={{ fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.gold, marginBottom: '1rem', fontWeight: 600 }}>{eyebrow}</div>
        <h3 style={{ fontFamily: SERIF, fontSize: '2.25rem', color: COLORS.cream, margin: '0 0 0.5rem 0', fontWeight: 400, lineHeight: 1.15 }}>{name}</h3>
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', color: 'rgba(245,242,232,0.65)', fontSize: '1.05rem', marginBottom: '1.4rem' }}>{sub}</div>
        <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'rgba(245,242,232,0.85)', margin: 0 }}>{body}</p>
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginTop: '1.6rem', color: COLORS.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `1px solid rgba(201,169,97,0.4)`, paddingBottom: '3px' }}>
            Visit GP Settlements <ArrowRight size={14} />
          </a>
        )}
      </div>
      <div style={{ backgroundColor: 'rgba(255,255,255,0.04)', borderLeft: `3px solid ${COLORS.gold}`, padding: '2rem', borderRadius: '2px' }}>
        <div style={{ fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: COLORS.gold, marginBottom: '1.25rem', fontWeight: 600 }}>{cardLabel}</div>
        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {caps.map((c, i) => (
            <li key={i} style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start', fontSize: '0.95rem', lineHeight: 1.5, color: 'rgba(245,242,232,0.82)' }}>
              <span style={{ width: '6px', height: '6px', marginTop: '0.45rem', background: COLORS.gold, transform: 'rotate(45deg)', flexShrink: 0, display: 'inline-block' }} />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Platform() {
  return (
    <section id="platform" style={{ backgroundColor: COLORS.green900, color: COLORS.cream, padding: '6rem 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ fontFamily: SANS, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.gold, marginBottom: '1.5rem', fontWeight: 600 }}>The Platform</div>
        <h2 style={{ fontFamily: SERIF, fontSize: '2.75rem', lineHeight: 1.15, fontWeight: 400, letterSpacing: '-0.015em', marginBottom: '1.5rem', color: COLORS.cream, maxWidth: '900px', marginTop: 0 }}>Two businesses, each a specialist.</h2>
        <p style={{ fontSize: '1.15rem', lineHeight: 1.65, color: 'rgba(245,242,232,0.78)', maxWidth: '720px', marginBottom: '3.5rem', marginTop: 0 }}>
          Complementary practices that together serve the financial and operational needs of plaintiff law firms.
        </p>
        <BusinessRow
          eyebrow="Settlement Advisory"
          name="GP Settlements"
          sub="Structured-settlement strategy & consulting"
          body={'GP Settlements acts as the settlement \u201cquarterback\u201d for plaintiff attorneys \u2014 a sub-advisor that helps design how a recovery is structured and resolved, so the client\u2019s outcome is maximized and the firm\u2019s process stays clean. Its role is independent and advisory, focused entirely on the shape of the resolution.'}
          cardLabel="What it does"
          caps={[
            'Settlement strategy and structuring guidance for plaintiff attorneys',
            'Sub-advisory role coordinating the resolution process end to end',
            'Independent advisory aligned to the client\u2019s outcome',
          ]}
          link={GPS_URL}
        />
        <BusinessRow
          eyebrow="Firm Advisory"
          name="GPCM Group"
          sub="Business strategy, operations & finance for law firms"
          body={'GPCM Group is the outsourced \u201cCFO and operator\u201d for plaintiff firms \u2014 bringing business strategy, operations, and financial discipline to firms that are exceptional at lawyering but want senior help running the enterprise. It is senior consulting focused on the long-term health of the firm.'}
          cardLabel="What it does"
          caps={[
            'Business strategy and growth planning for plaintiff firms',
            'Operational design \u2014 process, staffing, and systems',
            'Finance and CFO-level advisory on the economics of the firm',
          ]}
        />
      </div>
    </section>
  );
}

// ============================================================================
// APPROACH
// ============================================================================
function Approach() {
  const items = [
    ['Judgment over volume', 'We take on mandates where senior experience changes the outcome, not work that scales by headcount. Depth before breadth.'],
    ['Built for the plaintiffs\u2019 bar', 'Both businesses are designed around how plaintiff firms actually operate \u2014 their economics, their cases, and the moments where the right counsel matters most.'],
    ['Independence by design', 'Both businesses are advisory by design, which keeps our counsel independent and focused squarely on your interests.'],
  ];
  return (
    <section id="approach" style={{ backgroundColor: COLORS.cream, padding: '6rem 0', borderTop: `1px solid ${COLORS.borderLight}` }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ fontFamily: SANS, fontSize: '0.7rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.goldDark, marginBottom: '1.5rem', fontWeight: 600 }}>Our Approach</div>
        <h2 style={{ fontFamily: SERIF, fontSize: '2.75rem', lineHeight: 1.15, fontWeight: 400, letterSpacing: '-0.015em', marginBottom: '3rem', color: COLORS.green900, maxWidth: '900px', marginTop: 0 }}>How we work.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.6rem' }}>
          {items.map(([h, b]) => (
            <div key={h} style={{ borderTop: `2px solid ${COLORS.gold}`, paddingTop: '1.4rem' }}>
              <h4 style={{ fontFamily: SERIF, fontWeight: 400, fontSize: '1.3rem', margin: '0 0 0.7rem', color: COLORS.green900 }}>{h}</h4>
              <p style={{ color: COLORS.inkSecondary, fontSize: '0.96rem', lineHeight: 1.6, margin: 0 }}>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CONTACT
// ============================================================================
function Contact() {
  return (
    <section id="contact" style={{ backgroundColor: COLORS.green900, color: COLORS.cream, padding: '6rem 0', textAlign: 'center' }}>
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ fontFamily: SANS, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: COLORS.gold, marginBottom: '1.25rem', fontWeight: 600 }}>Contact</div>
        <h2 style={{ fontFamily: SERIF, fontSize: '2.75rem', lineHeight: 1.15, fontWeight: 400, marginBottom: '1.4rem', marginTop: 0 }}>Let&rsquo;s discuss how the Greenpoint Group can help.</h2>
        <p style={{ fontSize: '1.1rem', color: 'rgba(245,242,232,0.78)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          Whether you&rsquo;re navigating a complex settlement or building a stronger firm, a conversation is the best place to start.
        </p>
        <a href={CONTACT} style={{ backgroundColor: COLORS.gold, color: COLORS.green900, border: 'none', padding: '1rem 2rem', fontFamily: SANS, fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          info@thegreenpointgroup.com <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

// ============================================================================
// FOOTER
// ============================================================================
function Footer() {
  const col = { fontSize: '0.85rem', lineHeight: 1.9, color: 'rgba(245,242,232,0.72)', display: 'flex', flexDirection: 'column' };
  const head = { fontFamily: SERIF, fontSize: '0.8rem', color: COLORS.gold, letterSpacing: '0.12em', marginBottom: '1rem', textTransform: 'uppercase' };
  const link = { color: 'rgba(245,242,232,0.72)', textDecoration: 'none' };
  return (
    <footer style={{ backgroundColor: COLORS.green900, color: COLORS.cream, padding: '4rem 0 3rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontFamily: SERIF, fontSize: '1.1rem', color: COLORS.cream, marginBottom: '0.75rem' }}>The Greenpoint Group</div>
            <p style={{ fontSize: '0.85rem', color: 'rgba(245,242,232,0.7)', lineHeight: 1.65, margin: 0, maxWidth: '30ch' }}>
              A holding company for specialist advisory businesses serving the plaintiffs&rsquo; bar.
            </p>
          </div>
          <div>
            <div style={head}>Platform</div>
            <div style={col}>
              <a href={GPS_URL} target="_blank" rel="noopener noreferrer" style={link}>GP Settlements &#8599;</a>
              <a href="#platform" style={link}>GPCM Group</a>
            </div>
          </div>
          <div>
            <div style={head}>Company</div>
            <div style={col}>
              <a href="#group" style={link}>The Group</a>
              <a href="#approach" style={link}>Approach</a>
              <a href="#contact" style={link}>Contact</a>
            </div>
          </div>
          <div>
            <div style={head}>Reach Us</div>
            <div style={col}>
              <a href={CONTACT} style={link}>info@thegreenpointgroup.com</a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(245,242,232,0.1)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.6rem', fontSize: '0.78rem', color: 'rgba(245,242,232,0.5)' }}>
          <span>&copy; {new Date().getFullYear()} The Greenpoint Group. All rights reserved.</span>
          <span>The Greenpoint Group is a holding company. GP Settlements and GPCM Group are its operating businesses.</span>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// ROOT
// ============================================================================
export default function App() {
  const [active, setActive] = useState('group');
  useEffect(() => {
    const ids = ['group', 'platform', 'approach', 'contact'];
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="gp-app" id="top" style={{ backgroundColor: COLORS.paper, color: COLORS.ink, minHeight: '100vh', fontFamily: SANS }}>
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        a { color: inherit; }
        @media (max-width: 768px) {
          .gp-app { overflow-x: hidden; }
          .gp-app [style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
          .gp-app h1 { font-size: 2.3rem !important; line-height: 1.1 !important; }
          .gp-app h2 { font-size: 1.7rem !important; line-height: 1.18 !important; }
          .gp-app h3 { font-size: 1.5rem !important; }
          .gp-app [style*="font-size: 4.5rem"] { font-size: 2.3rem !important; line-height: 1.08 !important; }
          .gp-app [style*="font-size: 2.75rem"] { font-size: 1.7rem !important; line-height: 1.18 !important; }
          .gp-app [style*="font-size: 2.25rem"] { font-size: 1.6rem !important; }
          .gp-app section { padding-top: 3rem !important; padding-bottom: 3rem !important; }
          .gp-app header > div, .gp-app header > nav { padding-left: 1.1rem !important; padding-right: 1.1rem !important; }
        }
        @media (max-width: 480px) {
          .gp-app [style*="font-size: 4.5rem"] { font-size: 2rem !important; }
        }
      `}</style>
      <Header active={active} />
      <Hero />
      <TheGroup />
      <Platform />
      <Approach />
      <Contact />
      <Footer />
    </div>
  );
}
