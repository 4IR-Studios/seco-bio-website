import React from 'react';
import { Play, X, ArrowRight, Mail } from 'lucide-react';

const BLUE = '#3B60E4';
const BLUE_DEEP = '#2F4FC9';
const GREEN = '#1E8E5A';
const GREEN_DEEP = '#176E46';
const SLATE = '#3D4654';
const MUTED = '#6B7280';
const INK = '#2E4259';
const BG = '#FAFBFD';
const BLUE_BG_LIGHT = '#EEF1FD';
const GREEN_BG_LIGHT = '#EAF7EF';
const PINK = '#D1226B';
const PINK_BG = '#FDECF2';

// Fixed nav is ~80-90px tall — without this, jumping to an anchor lands the
// section heading half-hidden underneath it.
const ANCHOR_OFFSET = { scrollMarginTop: 96 };

// Native href="#id" anchor scrolling doesn't reliably fire in every context
// (confirmed: even a direct location.hash assignment sometimes updates the
// URL without scrolling) — so anchor links here scroll explicitly via JS
// instead of depending on default browser fragment-navigation behavior.
function scrollToId(e, id) {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function HomePage({ onContactClick, onNavigate }) {
  const [videoReady, setVideoReady] = React.useState(false);
  const [filmPlaying, setFilmPlaying] = React.useState(false);
  const filmRef = React.useRef(null);

  React.useEffect(() => {
    if (filmPlaying && filmRef.current) {
      filmRef.current.currentTime = 0;
      filmRef.current.play().catch(() => {});
    }
  }, [filmPlaying]);

  return (
    <div>
      {/* HERO — the narrated film plays inline inside this same section
          (absolutely positioned within it) rather than as a full-screen
          modal, and only starts when the visitor clicks "Watch Our Story."
          No auto-play on load: it read as an ad and, on mobile, obscured
          the page instead of sitting inside it. */}
      <section className="relative w-full" style={{ height: '100vh', minHeight: 560, backgroundColor: INK, backgroundImage: 'url(/images/hero-poster.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <video autoPlay muted loop playsInline preload="auto" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: videoReady && !filmPlaying ? 1 : 0, transition: 'opacity 700ms' }} onPlaying={() => setVideoReady(true)} onLoadedData={() => setVideoReady(true)}>
          <source src="/videos/secobio2.mp4" type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(12,16,24,0.72) 0%, rgba(12,16,24,0.34) 26%, rgba(12,16,24,0) 55%)', opacity: filmPlaying ? 0 : 1, transition: 'opacity 300ms' }} />

        {!filmPlaying && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 1.5rem 8vh' }}>
            <div style={{ maxWidth: 760 }}>
              <h1 style={{ fontSize: 'clamp(32px, 5.5vw, 56px)', fontWeight: 700, color: 'white', lineHeight: 1.15, letterSpacing: '-0.01em', textShadow: '0 2px 24px rgba(0,0,0,0.35)' }}>
                Protecting what matters.
              </h1>
              <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.95)', lineHeight: 1.65, marginTop: '1.5rem', maxWidth: 640, marginLeft: 'auto', marginRight: 'auto', textShadow: '0 1px 12px rgba(0,0,0,0.35)' }}>
                Our platform finds the right protective formulation for each strain, keeping microbes alive and active from the factory to the moment they are used.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
                <a
                  href="#platform"
                  onClick={(e) => scrollToId(e, 'platform')}
                  style={{ display: 'inline-block', padding: '14px 28px', borderRadius: '999px', background: `linear-gradient(90deg, ${BLUE} 0%, ${BLUE_DEEP} 100%)`, color: 'white', fontSize: '15px', fontWeight: 600, textDecoration: 'none' }}
                >
                  Learn more
                </a>
                <button
                  onClick={() => setFilmPlaying(true)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '14px 28px', borderRadius: '999px', border: '1.5px solid rgba(255,255,255,0.7)', background: 'transparent', color: 'white', fontSize: '15px', fontWeight: 600, cursor: 'pointer' }}
                >
                  <Play size={16} fill="white" />
                  Watch Our Story
                </button>
              </div>
            </div>
          </div>
        )}

        {filmPlaying && (
          <div style={{ position: 'absolute', inset: 0, backgroundColor: '#000', zIndex: 2 }}>
            <video
              ref={filmRef}
              controls
              playsInline
              className="w-full h-full"
              style={{ objectFit: 'contain', display: 'block' }}
              poster="/images/video-poster.jpg"
            >
              <source src="/videos/secobiointro.mp4" type="video/mp4" />
            </video>
            <button
              onClick={() => setFilmPlaying(false)}
              aria-label="Close video"
              className="inline-flex items-center gap-2 pl-4 pr-3 py-2.5 rounded-full font-semibold transition-opacity hover:opacity-80"
              style={{ position: 'absolute', top: 84, right: 16, color: '#fff', backgroundColor: 'rgba(255,255,255,0.16)', fontSize: 14, zIndex: 3 }}
            >
              Close
              <X size={18} />
            </button>
          </div>
        )}

        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, width: '100%', height: 'clamp(70px, 13vw, 200px)', display: 'block', opacity: filmPlaying ? 0 : 1 }}>
          <path d="M0,200 L0,8 C360,150 1080,150 1440,8 L1440,200 Z" fill={BG} />
        </svg>
      </section>

      {/* THE TECHNOLOGY — what the coating is and why it matters. Moved up
          from Platform & Science, where it sat too far down to do its job. */}
      <section style={{ padding: '4rem 1.5rem', backgroundColor: 'white' }}>
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.25rem)', fontWeight: 700, color: SLATE, marginBottom: '2.5rem', lineHeight: 1.2 }}>Seco's technology provides a protective coat of safe ingredients <span style={{ color: BLUE, fontStyle: 'italic' }}>wrapped around every living cell.</span></h2>

          {/* Joe's own deck image — LIVE CELL / SAFE COATING callouts are baked
              into the photo itself (with pointer lines to exact spots on the
              cell), so it replaces the separate code-drawn boxes we used to
              overlay on a plain stock photo. Shown at its native ~1.95:1
              ratio, full width, so nothing near the edges gets cropped. */}
          <div style={{ borderRadius: '12px', overflow: 'hidden', marginBottom: '2rem', aspectRatio: '1906 / 978' }}>
            <img
              src="/images/science/bacteria-coating-deck.jpg"
              alt="Live probiotic cell with protective safe coating, annotated"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </div>

          <div style={{ maxWidth: 480, margin: '0 auto 2rem' }}>
            <div style={{ backgroundColor: BLUE_BG_LIGHT, borderRadius: '12px', borderTop: `4px solid ${BLUE}`, padding: '2rem' }}>
              <h4 style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', color: BLUE, marginBottom: '1.5rem' }}>How It Works</h4>
              <div style={{ backgroundColor: 'rgba(59,96,228,0.15)', border: `1px solid ${BLUE}`, borderRadius: '999px', padding: '14px 10px', textAlign: 'center' }}>
                <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px', color: BLUE, marginBottom: '8px' }}>SAFE COATING</div>
                <div style={{ backgroundColor: BLUE, color: 'white', borderRadius: '999px', padding: '10px 20px', fontSize: '13px', fontWeight: 700, display: 'inline-block' }}>LIVE CELL</div>
              </div>
              <p style={{ fontSize: '13px', color: MUTED, fontStyle: 'italic', textAlign: 'center', margin: '1rem 0 1.5rem' }}>Shields the cell through milling, drying, shelf life & digestion</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { title: 'No genetic modification', desc: 'The strain is never altered' },
                  { title: 'GRAS / FDA-approved only', desc: 'Already-approved compounds — no new approvals' },
                  { title: 'Keeps cells alive', desc: 'Viable to point of consumption' }
                ].map(({ title, desc }) => (
                  <div key={title} style={{ display: 'flex', gap: '0.75rem' }}>
                    <div style={{ width: 26, height: 26, borderRadius: '50%', backgroundColor: GREEN, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>✓</div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: SLATE }}>{title}</div>
                      <div style={{ fontSize: '13px', color: MUTED }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'stretch', justifyContent: 'center' }}>
            <div style={{ flex: '1 1 300px', backgroundColor: PINK_BG, borderRadius: '10px', padding: '1.5rem' }}>
              <h4 style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: PINK, marginBottom: '0.75rem' }}>Today's Industry Fix: Overfill</h4>
              <p style={{ fontSize: '14px', color: SLATE, lineHeight: 1.7 }}>Brands load <strong>200%–36,000%+ above label</strong> to survive die-off — yet viability stays unpredictable and can <strong>miss the claim by end of shelf life.</strong></p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: '0 0 auto', fontSize: '28px', color: MUTED }}>→</div>
            <div style={{ flex: '1 1 300px', backgroundColor: GREEN_BG_LIGHT, borderRadius: '10px', padding: '1.5rem' }}>
              <h4 style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: GREEN, marginBottom: '0.75rem' }}>The Seco Coating</h4>
              <p style={{ fontSize: '14px', color: SLATE, lineHeight: 1.7 }}>The cell stays alive on its own, so brands <strong>slash overfill, cut COGS (cost of goods sold),</strong> and <strong>meet the label claim at consumption.</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM IT SOLVES — moved up from Platform & Science. */}
      <section style={{ padding: '4rem 1.5rem', backgroundColor: BG }}>
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.25rem)', fontWeight: 700, color: SLATE, marginBottom: '1rem', lineHeight: 1.2 }}>Most dry form probiotics don't survive the shelf.</h2>
          <p style={{ fontSize: '16px', color: MUTED, lineHeight: 1.8, marginBottom: '2.5rem' }}>Probiotics are alive. That's the entire point of them — and it's also the problem. Bacteria have to survive being dried, pressed into tablets, sealed in bottles, shipped through heat, and stored for months before anyone opens the package.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
            {[
              { label: 'Matched the label', value: '7 of 13', caption: 'probiotic products tested contained the number of living cells printed on the label' },
              { label: 'Alive on arrival', value: '1 in 50', caption: 'cells in the average product was still alive when the consumer opened it' },
              { label: 'Overfilled to compensate', value: '360×', caption: 'more bacteria loaded at the factory than the label promises, to compensate for the die-off' }
            ].map(({ label, value, caption }) => (
              <div key={label} style={{ backgroundColor: 'white', borderRadius: '12px', borderTop: `4px solid ${BLUE}`, padding: '1.5rem' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: BLUE, marginBottom: '0.75rem' }}>{label}</div>
                <div style={{ fontSize: '32px', fontWeight: 700, color: SLATE, marginBottom: '0.5rem' }}>{value}</div>
                <div style={{ fontSize: '13px', color: MUTED, lineHeight: 1.6 }}>{caption}</div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '13px', color: MUTED, fontStyle: 'italic' }}>
            Source: Jimenez, M., L'Heureux, J., Kolaya, E. et al. "Synthetic extremophiles via species-specific formulations improve microbial therapeutics." <em>Nature Materials</em> (2024).{' '}
            <a href="https://doi.org/10.1038/s41563-024-01937-6" target="_blank" rel="noopener noreferrer" style={{ color: BLUE, textDecoration: 'underline' }}>
              https://doi.org/10.1038/s41563-024-01937-6
            </a>
          </p>
        </div>
      </section>

      {/* OUR STORY — abbreviated, links to the full About page. */}
      <section id="our-story" className="px-6" style={{ padding: '4rem 1.5rem', backgroundColor: 'white', ...ANCHOR_OFFSET }}>
        <div className="max-w-3xl mx-auto">
          <h2 style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: BLUE, marginBottom: '1rem' }}>Our Story</h2>
          <p style={{ fontSize: '17px', color: MUTED, lineHeight: 1.78, marginBottom: '1.5rem' }}>
            From 2017 to 2024, NASA and DARPA funded research at MIT aimed at keeping bacteria alive for soldiers in the field and astronauts on long missions. The findings were published in <em>Nature Materials</em> in 2024. Seco Bio exists to bring it to the industries that need it now.
          </p>
          <button
            onClick={() => onNavigate && onNavigate('platform-science')}
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: BLUE, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            Learn more <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* FOR PARTNERS — a pointer, not a summary. The Partners page carries
          the detail, and repeating a thinner version of it here only split
          the story across two places. */}
      <section id="for-partners" style={{ padding: '4rem 1.5rem', backgroundColor: BG, ...ANCHOR_OFFSET }}>
        <div className="max-w-4xl mx-auto">
          <h2 style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.24em', textTransform: 'uppercase', color: GREEN_DEEP, marginBottom: '1rem' }}>For Partners</h2>
          <p style={{ fontSize: '17px', color: MUTED, lineHeight: 1.78, marginBottom: '1.75rem', maxWidth: '58ch' }}>
            Brands, manufacturers and ingredient partners bring us a strain to protect.
          </p>
          <button
            onClick={() => onNavigate && onNavigate('partners')}
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: GREEN_DEEP, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            See how partnering works <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* GET IN TOUCH — closes the homepage narrative. */}
      <section id="get-in-touch" className="py-20 px-6 text-center" style={{ backgroundColor: INK, ...ANCHOR_OFFSET }}>
        <h2 className="text-white font-bold mb-8" style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.4rem)', letterSpacing: '-0.03em' }}>
          Get in touch.
        </h2>
        <button
          onClick={onContactClick}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-sm font-semibold"
          style={{ color: BLUE_DEEP, border: 'none', cursor: 'pointer' }}
        >
          <Mail size={17} />
          Get in touch
        </button>
      </section>
    </div>
  );
}
