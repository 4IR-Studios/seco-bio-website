import React from 'react';
import { Check, Mail } from 'lucide-react';
import { Eyebrow, PageTopBand, BLUE, GREEN, SLATE, MUTED, INK } from './ui';

const BORDER = '#E4E8F2';
const BG = '#F7F8FA';
const TRACK_EMPTY = '#E7EAF0';

// The three gates a strain passes through before a partner can take it to market.
const STAGES = ['Scope feasibility', 'Lab PoC', 'Commercial tech transfer'];

// Through scope and lab PoC — a partner can take these to tech transfer now.
const READY = [
  { strain: 'L. plantarum Lp-115', market: 'Human + animal probiotics', stage: 3, category: 'CPG supplements' },
  { strain: 'L. rhamnosus GG', market: 'Human probiotics', stage: 3, category: 'Under agreement', signed: true },
  { strain: 'S. boulardii', market: 'Human + animal probiotics', stage: 3, category: 'OTC digestive + animal feed' },
  { strain: 'L. crispatus', market: 'Human probiotics', stage: 3, category: "CPG women's health" },
  { strain: 'B. infantis', market: 'Human probiotics', stage: 3, category: 'Infant nutrition' },
  { strain: 'E. coli Nissle 1917', market: 'Human probiotics + Rx', stage: 3, category: 'Nutraceutical brands + pharma co-development' },
  { strain: 'Ensifer meliloti', market: 'Agriculture', stage: 3, category: 'Ag seed treatment, pre-coated' }
];

// Still in development, named by the category a partner would sell into.
const OPPORTUNITY = [
  { strain: 'Akkermansia muciniphila', market: 'Human probiotics', stage: 2, category: 'Metabolic health supplements' },
  { strain: 'L. acidophilus La-14', market: 'Human probiotics', stage: 1, category: 'CPG digestive blends' },
  { strain: 'B. lactis Bl-04', market: 'Human + animal probiotics', stage: 1, category: 'CPG blends + pet care' },
  { strain: 'B. longum 35624', market: 'Human probiotics', stage: 1, category: 'OTC digestive health' },
  { strain: 'Anaerostipes caccae', market: 'Human probiotics', stage: 1, category: 'Practitioner & clinical nutrition' }
];

// Three segments, filled up to the stage the strain has reached.
const SEG_W = 84;

// The stage names sit above the bars so the track reads as the process,
// not as three anonymous blocks.
function StageLegend() {
  return (
    <div className="flex gap-1.5">
      {STAGES.map((label) => (
        <span
          key={label}
          style={{
            width: SEG_W,
            fontSize: 9.5,
            fontWeight: 700,
            lineHeight: 1.3,
            letterSpacing: '0.07em',
            textTransform: 'uppercase',
            color: MUTED
          }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

function StageTrack({ stage, tone }) {
  return (
    <div className="flex gap-1.5" aria-label={`Reached ${STAGES[stage - 1]}`}>
      {STAGES.map((label, i) => (
        <div
          key={label}
          title={label}
          style={{
            height: 7,
            width: SEG_W,
            borderRadius: 999,
            backgroundColor: i < stage ? tone : TRACK_EMPTY,
            opacity: i < stage - 1 ? 0.4 : 1
          }}
        />
      ))}
    </div>
  );
}

function CategoryCell({ row }) {
  if (!row.signed) {
    return <span style={{ color: SLATE, fontSize: 14 }}>{row.category}</span>;
  }
  // The partner is masked deliberately — the deal is public, the counterparty isn't.
  return (
    <span
      className="inline-flex items-center gap-2"
      style={{ backgroundColor: '#EAF7EF', color: GREEN, borderRadius: 999, padding: '5px 13px', fontSize: 13, fontWeight: 700 }}
    >
      <Check size={14} strokeWidth={3} />
      Signed &amp; executing · {row.category}
    </span>
  );
}

function GroupBand({ label, count, tone }) {
  return (
    <div
      style={{ backgroundColor: tone, color: 'white', padding: '9px 16px', fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}
    >
      {label} · {count}
    </div>
  );
}

export default function PipelinePage({ onContactClick }) {
  const groups = [
    { label: 'Ready for tech transfer', rows: READY, tone: GREEN },
    { label: 'In development', rows: OPPORTUNITY, tone: BLUE }
  ];

  return (
    <div>
      <PageTopBand image="/images/stills/formats.jpg" />

      {/* Where we focus — moved here from About, since the markets we serve and
          the strains in flight belong on the same page. */}
      <section className="pt-16 pb-16 md:pb-28 px-6" style={{ backgroundColor: BG }}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-16">
            <Eyebrow>Where we focus</Eyebrow>
            <h1
              className="font-bold"
              style={{ color: SLATE, fontSize: 'clamp(1.8rem, 3.2vw, 2.7rem)', lineHeight: 1.1, letterSpacing: '-0.025em' }}
            >
              Five industry verticals. <span style={{ color: BLUE, fontStyle: 'italic' }}>One core technology.</span>
            </h1>
            <p className="mt-5" style={{ color: MUTED, fontSize: '17px', lineHeight: 1.75, maxWidth: '62ch' }}>
              The same formulation science that keeps cells alive in a supplement keeps them alive
              in infant nutrition, animal feed, a pharmaceutical and a seed coating. Each new
              market is a formulation, not a new science program — which is what makes this a
              platform rather than a product.
            </p>
          </div>

          <div
            className="text-xs font-bold uppercase mb-6 pb-2"
            style={{ color: BLUE, letterSpacing: '0.16em', borderBottom: `1px solid ${BORDER}` }}
          >
            Core focus
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { title: 'Human Probiotics', body: 'Supplements and live bioproducts', img: '/images/family.jpg' },
              { title: 'Early Life', body: 'Infant & maternal health', img: '/images/earlylife.jpg' },
              { title: 'Animal Probiotics', body: 'Pet & livestock health', img: '/images/pets-feeding.jpg' },
              { title: 'Pharmaceuticals & Medical Devices', body: 'Live biotherapeutics and device coatings', img: '/images/scientist.jpg' },
              { title: 'Agriculture', body: 'Seed treatment and soil inoculants', img: '/images/agriculture-crops.jpg' }
            ].map(({ title, body, img }) => (
              <div key={title} className="rounded-xl overflow-hidden text-center" style={{ backgroundColor: 'white', borderTop: `3px solid ${BLUE}` }}>
                <div style={{ aspectRatio: '4 / 3', overflow: 'hidden' }}>
                  <img src={img} alt={title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h4 className="font-bold mb-2" style={{ color: SLATE, fontSize: '16px' }}>{title}</h4>
                  <p style={{ color: MUTED, fontSize: '13px' }}>{body}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="text-xs font-bold uppercase mb-6 pb-2"
            style={{ color: MUTED, letterSpacing: '0.16em', borderBottom: `1px solid ${BORDER}` }}
          >
            Prospective expansion
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: 'Industrial', img: '/images/industrial-green.jpg' },
              { title: 'Space Exploration', img: '/images/space-1.jpg' }
            ].map(({ title, img }) => (
              <div key={title} className="rounded-lg overflow-hidden text-center" style={{ backgroundColor: 'white', border: `1px solid ${BORDER}` }}>
                <div style={{ aspectRatio: '1', overflow: 'hidden' }}>
                  <img src={img} alt={title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-4">
                  <h4 style={{ color: SLATE, fontSize: '13px' }}>{title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-16 md:py-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-10">
            <Eyebrow>Pipeline</Eyebrow>
            <h2
              className="font-bold"
              style={{ color: SLATE, fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', lineHeight: 1.15, letterSpacing: '-0.02em' }}
            >
              Twelve strains, and the category each one opens.
            </h2>
            <p className="mt-5" style={{ color: MUTED, fontSize: '16px', lineHeight: 1.7 }}>
              Every strain moves through the same three gates: scope feasibility, lab proof of
              concept, then commercial tech transfer to a partner.
            </p>
          </div>

          {/* Desktop: one table. Mobile: the same rows stacked, below. */}
          <div className="hidden md:block rounded-xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
            <table className="w-full" style={{ borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: BG }}>
                  {['Strain', 'Market', 'Stage', 'Commercial category'].map((h) => (
                    <th
                      key={h}
                      className="text-left align-bottom"
                      style={{ padding: '14px 16px', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: MUTED, borderBottom: `1px solid ${BORDER}` }}
                    >
                      {h === 'Stage' ? <StageLegend /> : h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {groups.map(({ label, rows, tone }) => (
                  <React.Fragment key={label}>
                    <tr>
                      <td colSpan={4} style={{ padding: 0 }}>
                        <GroupBand label={label} count={rows.length} tone={tone} />
                      </td>
                    </tr>
                    {rows.map((row) => (
                      <tr key={row.strain} style={{ borderBottom: `1px solid ${BORDER}` }}>
                        <td style={{ padding: '14px 16px', fontSize: 15, fontWeight: 700, color: SLATE }}>{row.strain}</td>
                        <td style={{ padding: '14px 16px', fontSize: 14, color: MUTED }}>{row.market}</td>
                        <td style={{ padding: '14px 16px' }}><StageTrack stage={row.stage} tone={tone} /></td>
                        <td style={{ padding: '14px 16px' }}><CategoryCell row={row} /></td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-8">
            {groups.map(({ label, rows, tone }) => (
              <div key={label} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
                <GroupBand label={label} count={rows.length} tone={tone} />
                {/* Legend once per group, as in the desktop column header —
                    repeating it on all twelve cards buried the strains. */}
                <div className="px-4 pt-4 pb-1 overflow-x-auto">
                  <StageLegend />
                </div>
                {rows.map((row) => (
                  <div key={row.strain} className="px-4 py-4" style={{ borderBottom: `1px solid ${BORDER}` }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: SLATE }}>{row.strain}</div>
                    <div className="mb-3" style={{ fontSize: 13, color: MUTED }}>{row.market}</div>
                    <div className="overflow-x-auto"><StageTrack stage={row.stage} tone={tone} /></div>
                    <div className="mt-3"><CategoryCell row={row} /></div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <p className="mt-5" style={{ fontSize: 13, color: MUTED, lineHeight: 1.6 }}>
            Partner names are withheld where an agreement is in place.
          </p>

          {/* Customization — the point of the page for anyone whose strain isn't listed. */}
          <div
            className="mt-12 rounded-2xl p-8 md:p-10"
            style={{ backgroundColor: '#EEF1FD', borderLeft: `4px solid ${BLUE}` }}
          >
            <h3 className="font-bold mb-3" style={{ color: SLATE, fontSize: 19 }}>
              Not seeing your strain? We can customize any strain of interest.
            </h3>
            <p style={{ color: MUTED, fontSize: 16, lineHeight: 1.75 }}>
              The pipeline above is where our own work sits today, not the limit of what the
              platform handles. We can develop a formulation around any strain a partner brings,
              and <strong style={{ color: SLATE }}>anaerobic strains are our specialty</strong>.
              Tell us the strain and the format you need it in, and we will scope it.
            </p>
          </div>
        </div>
      </section>

      {/* Closing — same band as the Partners page, so the two routes into a
          conversation look and behave alike. */}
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
          onClick={() => onContactClick('Partnership', 'Interested in a strain in the pipeline.')}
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
