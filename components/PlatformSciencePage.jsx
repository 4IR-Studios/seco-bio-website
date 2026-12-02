import React from 'react';
import { Mail } from 'lucide-react';
import { CountUp, Eyebrow, PageTopBand } from './ui';

const BLUE = '#3B60E4';
const GREEN = '#1E8E5A';
const SLATE = '#3D4654';
const MUTED = '#6B7280';
const INK = '#2E4259';
const BG = '#FAFBFD';

// Dark, bold section backgrounds — 85-90% opacity of the site's darker brand colors,
// used to break up the all-white page with alternating color blocks.
const DARK_GREEN_BG = 'rgba(13, 68, 41, 0.88)';   // matches the footer's dark green gradient stop
const DARK_INK_BG = 'rgba(46, 66, 89, 0.9)';      // matches INK, deepened for a bold block
const LIGHT_GREEN_ACCENT = '#7FE3A8';             // eyebrow/accent tint legible on DARK_GREEN_BG

// Light tints used for the in-page comparison/stat cards
const BLUE_BG_LIGHT = '#EEF1FD';
const GREEN_BG_LIGHT = '#EAF7EF';
const GRAY_BG_LIGHT = '#F3F4F6';
const PINK = '#D1226B';
const PINK_BG = '#FDECF2';

export default function PlatformSciencePage({ onContactClick }) {
  return (
    <div>
      <PageTopBand image="/images/lab-blue.jpg" />

      {/* Opening headline — leads the page with the science's provenance.
          Moved here from About, which no longer carries the origin story. */}
      <section className="pt-16 pb-4 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h1 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.25rem)', fontWeight: 700, color: SLATE, lineHeight: 1.25 }}>
            Eight years of <span style={{ color: BLUE, fontStyle: 'italic' }}>DARPA and NASA funded research.</span>
          </h1>
          <p className="mt-4" style={{ fontSize: '18px', color: MUTED, lineHeight: 1.6 }}>
            Built to keep bacteria alive where nothing else could.
          </p>
        </div>
      </section>

      {/* Origin */}
      <section className="pt-8 pb-12 md:pt-12 md:pb-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div
            className="rounded-2xl overflow-hidden"
            style={{ aspectRatio: '4 / 3', background: 'linear-gradient(135deg, #171B33 0%, #2E4259 100%)' }}
          >
            <img
              src="/images/space-1.jpg"
              alt="Research funded for long-duration space and defense missions"
              className="w-full h-full object-cover" loading="lazy"
            />
          </div>
          <div>
            <Eyebrow>Where this came from</Eyebrow>
            <p className="mb-6" style={{ color: MUTED, fontSize: '17px', lineHeight: 1.75 }}>
              From 2017 to 2024, NASA and DARPA funded research at MIT aimed at keeping bacteria
              alive for soldiers in the field and astronauts on long missions. The findings were
              published in <em>Nature Materials</em> in 2024.
            </p>
            <p className="mb-8" style={{ color: MUTED, fontSize: '17px', lineHeight: 1.75 }}>
              Seco Bio exists to bring it to the industries that need it now.
            </p>

            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid #E4E8F2' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: MUTED, marginBottom: '0.85rem' }}>
                Backed &amp; Published By
              </div>
              <div className="grid grid-cols-2 justify-items-center md:flex md:flex-wrap md:justify-items-none md:justify-start md:items-center gap-2.5">
                {['NASA', 'DARPA', 'MIT', 'Nature Materials'].map((name) => (
                  <div
                    key={name}
                    className="w-full text-center md:w-auto md:text-left"
                    style={{
                      backgroundColor: '#EEF2FE',
                      borderRadius: '999px',
                      padding: '8px 18px',
                      fontSize: '14px',
                      fontWeight: 700,
                      color: BLUE
                    }}
                  >
                    {name}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '13px', color: MUTED, marginTop: '1rem', lineHeight: 1.6 }}>
                Read the peer-reviewed study in{' '}
                <a
                  href="https://doi.org/10.1038/s41563-024-01937-6"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: BLUE, textDecoration: 'underline' }}
                >
                  <em>Nature Materials</em> →
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PLATFORM */}
      <section style={{ padding: '4rem 1.5rem', backgroundColor: BG }}>
        <div className="max-w-3xl mx-auto">
          <h2 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.25rem)', fontWeight: 700, color: SLATE, marginBottom: '1.5rem', lineHeight: 1.2 }}>This is published science, not a marketing pitch.</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, flexShrink: 0 }}>✓</div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: SLATE, marginBottom: '0.25rem' }}><CountUp end={10000} suffix="×" /></div>
                <div style={{ fontSize: '14px', color: MUTED }}>more surviving cells than an uncoated commercial strain</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, flexShrink: 0 }}>✓</div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: SLATE, marginBottom: '0.25rem' }}><CountUp end={6} suffix=" months" /></div>
                <div style={{ fontSize: '14px', color: MUTED }}>in an accelerated shelf stability test at elevated temperatures indicating stability beyond 1 year at room temperature without overages</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', backgroundColor: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, flexShrink: 0 }}>✓</div>
              <div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: SLATE, marginBottom: '0.25rem' }}><CountUp end={2080} /></div>
                <div style={{ fontSize: '14px', color: MUTED }}>formulations tested to find what works</div>
              </div>
            </div>
          </div>

          {/* Overage callout — the commercial takeaway from the viability-retention
              result, worded to hedge correctly: "may reduce," not a claim that
              overage has already been demonstrated as reduced. */}
          <div style={{ backgroundColor: BLUE_BG_LIGHT, borderRadius: '12px', borderLeft: `4px solid ${BLUE}`, padding: '1.5rem', marginBottom: '2rem' }}>
            <h4 style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: BLUE, marginBottom: '0.5rem' }}>Potential to reduce formulation overage</h4>
            <p style={{ fontSize: '14px', color: SLATE, lineHeight: 1.7 }}>Greater viability retention may reduce the initial CFU overage required to meet target viability specifications over shelf life.</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a href="https://www.nature.com/articles/s41563-024-01937-6" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', backgroundColor: BLUE, color: 'white', padding: '12px 24px', borderRadius: '24px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>
              Read the research in Nature Materials →
            </a>
            <a href="/papers/Nature-Materials-Seco.pdf" download style={{ display: 'inline-block', backgroundColor: 'white', color: BLUE, border: `2px solid ${BLUE}`, padding: '10px 24px', borderRadius: '24px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>
              Download the paper (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* 3. THE PROBLEM */}
      <section style={{ padding: '4rem 1.5rem', backgroundColor: 'white' }}>
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontSize: 'clamp(1.7rem, 5vw, 2.25rem)', fontWeight: 700, color: SLATE, marginBottom: '1rem', lineHeight: 1.2, textAlign: 'center' }}>Today's probiotic <span style={{ color: GREEN, fontStyle: 'italic' }}>consumer products represent</span> a tiny fraction of what actually lives in a healthy gut.</h2>
          <p style={{ fontSize: '16px', color: MUTED, lineHeight: 1.8, marginBottom: '2.5rem', fontStyle: 'italic', textAlign: 'center', maxWidth: '60ch', marginLeft: 'auto', marginRight: 'auto' }}>The bacteria linked to long-term gut health go far beyond the handful of strains that survive today's manufacturing process.</p>

          {/* Bubble comparison — sized proportionally, not just stated as numbers.
              Direction is a deterministic column-on-mobile/row-on-desktop
              switch (not flex-wrap auto-detection) so the arrow's orientation
              always matches the actual flow instead of staying horizontal
              even when the circles have stacked vertically. */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8" style={{ padding: '1rem 0 2.5rem' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 'clamp(56px, 18vw, 76px)', height: 'clamp(56px, 18vw, 76px)', borderRadius: '50%', backgroundColor: GRAY_BG_LIGHT, border: `2px solid ${MUTED}`, margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 'clamp(11px, 2.6vw, 13px)', fontWeight: 700, color: MUTED }}>~10–20</span>
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: MUTED }}>Strains on the<br />shelf today</div>
            </div>
            <div style={{ fontSize: '24px', color: MUTED }}>
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 'clamp(150px, 55vw, 240px)', height: 'clamp(150px, 55vw, 240px)', borderRadius: '50%', backgroundColor: GREEN_BG_LIGHT, border: `3px solid ${GREEN}`, margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 'clamp(30px, 9vw, 42px)', fontWeight: 700, color: SLATE }}><CountUp end={1000} prefix="~" /></span>
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: GREEN }}>Species inside a<br />healthy gut</div>
            </div>
          </div>

          {/* The punchline — the actual point of the section, sized to match */}
          <div style={{ backgroundColor: INK, color: 'white', borderRadius: '16px', padding: '2.5rem 2rem', textAlign: 'center' }}>
            <div style={{ fontSize: 'clamp(40px, 7vw, 56px)', fontWeight: 800, color: LIGHT_GREEN_ACCENT, lineHeight: 1 }}>
              <CountUp end={50} prefix="~" suffix="×" />
            </div>
            <div style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', margin: '0.5rem 0 1.25rem' }}>Gap at the species level alone</div>
            <p style={{ fontSize: 'clamp(19px, 2.6vw, 26px)', fontWeight: 700, lineHeight: 1.35, maxWidth: '24ch', margin: '0 auto' }}>
              Seco's technology unlocks the delivery of bacterial species not available to consumers today.
            </p>
          </div>
        </div>
      </section>

      {/* Closing — the same band as Partners and Pipeline, so every page ends
          in the same place. */}
      <section className="py-28 px-6 text-center" style={{ backgroundColor: INK }}>
        <span
          aria-hidden="true"
          style={{
            display: 'block',
            width: 46,
            height: 3,
            borderRadius: 2,
            backgroundColor: GREEN,
            margin: '0 auto 34px'
          }}
        />
        <h2
          className="text-white font-bold mb-10"
          style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.8rem)', letterSpacing: '-0.03em' }}
        >
          Let's start the conversation.
        </h2>
        <button
          onClick={() => onContactClick('Partnership', 'Interested in the platform and the science.')}
          className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-sm font-semibold"
          style={{ color: INK }}
        >
          <Mail size={17} />
          Get in touch
        </button>
      </section>
    </div>
  );
}
