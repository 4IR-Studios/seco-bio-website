import React from 'react';
import { ArrowRight, Check, Mail } from 'lucide-react';
import {
  PageTopBand, Eyebrow,
  SLATE, MUTED, GREEN, GREEN_DEEP, INK
} from './ui';

export default function PartnersPage({ onContactClick }) {
  const connectBusiness = () => onContactClick('Partnership', 'Interested in exploring licensing opportunities.');

  return (
    <div>
      <PageTopBand image="/images/photo/wellness.jpg" position="center 6%" />

      {/* Opening — with the capital track gone the page speaks to one
          audience, so the positioning leads instead of sitting behind a
          chooser. */}
      <section className="pt-16 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <Eyebrow color={GREEN_DEEP} className="mb-3">For brands &amp; manufacturers</Eyebrow>
          <h1
            className="font-bold mb-6"
            style={{ color: SLATE, fontSize: 'clamp(1.7rem, 3vw, 2.5rem)', lineHeight: 1.12, letterSpacing: '-0.025em', maxWidth: '26ch' }}
          >
            Seco customizes dry-form living products <span style={{ color: GREEN, fontStyle: 'italic' }}>for higher viability and less overage.</span>
          </h1>
          <p className="mb-7" style={{ color: MUTED, fontSize: '17px', lineHeight: 1.75, maxWidth: '62ch' }}>
            Supplements, infant nutrition, animal feed, pharmaceuticals, agriculture — one
            formulation platform behind all five. We develop a customized microbial formulation
            around your strain, license it to you, and transfer it to commercial manufacturing.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <div
              className="text-sm font-semibold px-4 py-3 rounded-md"
              style={{ backgroundColor: '#F2FAF6', color: SLATE, borderLeft: `3px solid ${GREEN}` }}
            >
              Licensed by Strain · Field · Formula
            </div>
            <button
              onClick={connectBusiness}
              className="inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: GREEN_DEEP, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              Connect With Us to Explore Opportunities <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* The bordered band carries the positioning statement plus the two entry
          points a program can start from; the card pair below it splits what the
          partner supplies from what Seco hands back. */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">

          <div style={{ borderTop: '1px solid #E4E8F2', borderBottom: '1px solid #E4E8F2', padding: '2.5rem 0', textAlign: 'center', marginBottom: 40 }}>
            <p
              className="font-bold mx-auto mb-10"
              style={{ color: SLATE, fontSize: 'clamp(1.3rem, 2.4vw, 1.8rem)', lineHeight: 1.3, maxWidth: '32ch' }}
            >
              Seco develops customized formulations and transfers them to production lines.
            </p>

            <Eyebrow color={GREEN_DEEP} className="mb-6">Where a program starts</Eyebrow>
            <div className="grid md:grid-cols-2 gap-6 text-left">
              {[
                {
                  label: 'Products already in production',
                  body: 'Seco develops a customized microbial formulation around the strain already in the product, and transfers it to the production line already running it.'
                },
                {
                  label: 'Strains not yet in market',
                  body: 'Seco develops a customized microbial formulation for a strain with no line yet, and transfers it into commercial manufacturing.'
                }
              ].map(({ label, body }) => (
                <div key={label} className="rounded-xl p-6" style={{ backgroundColor: '#F7F8FA', border: '1px solid #E4E8F2' }}>
                  <Eyebrow color={GREEN_DEEP} className="mb-3">{label}</Eyebrow>
                  <p style={{ color: MUTED, fontSize: '15px', lineHeight: 1.7 }}>{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-10" style={{ border: '1px solid #E4E8F2' }}>
              <Eyebrow color={GREEN_DEEP} className="mb-6">What a program needs</Eyebrow>
              <ul className="space-y-4">
                {[
                  'Strain identity and supplier',
                  'Dose form — tablet, capsule, sachet, stick pack',
                  'Target label claim and shelf life',
                  'Target markets',
                  'Annual volume and production constraints'
                ].map((t) => (
                  <li key={t} className="flex gap-3" style={{ color: MUTED, fontSize: '15px', lineHeight: 1.6 }}>
                    <span style={{ color: MUTED, flexShrink: 0 }}>›</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-10" style={{ backgroundColor: '#E1F4EE' }}>
              <Eyebrow color={GREEN_DEEP} className="mb-6">Program deliverables</Eyebrow>
              <ul className="space-y-4">
                {[
                  'A protective formulation',
                  'A tech transfer package for the production line',
                  'Stability data under defined storage and distribution conditions',
                  "License to Seco's formulation IP for commercial use in the defined markets"
                ].map((t) => (
                  <li key={t} className="flex gap-3" style={{ color: SLATE, fontSize: '16px', lineHeight: 1.6 }}>
                    <Check size={17} style={{ color: GREEN_DEEP, flexShrink: 0, marginTop: 3 }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section
        className="py-28 px-6 text-center"
        style={{ backgroundColor: INK }}
      >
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
          onClick={connectBusiness}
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
