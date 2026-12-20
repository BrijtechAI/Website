import React from 'react';
import { COMPANY } from '../../data/company';

/**
 * Founder, testimonials, client logos and directory links.
 * Renders nothing until Akshat fills src/data/company.ts with real
 * details, so no placeholder proof ever reaches the site.
 */
const CompanyProof: React.FC = () => {
  const { founder, testimonials, clientLogos, directories } = COMPANY;
  if (!founder && testimonials.length === 0 && clientLogos.length === 0 && directories.length === 0) {
    return null;
  }
  return (
    <section className="bg-paper px-5 py-16 md:px-10 md:py-24" aria-label="About the team and client proof">
      <div className="mx-auto max-w-[1440px]">
        {founder && (
          <div className="grid items-start gap-8 border border-ink p-7 md:grid-cols-12 md:p-10">
            {founder.photoUrl && (
              <img src={founder.photoUrl} alt={founder.name} className="w-40 border border-ink md:col-span-3" loading="lazy" />
            )}
            <div className="md:col-span-9">
              <p className="font-kicker text-[11px] uppercase tracking-[0.2em] text-signal">Founder</p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{founder.name}</h2>
              <p className="mt-1 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink/60">{founder.title}</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-ink/70">{founder.bio}</p>
              {founder.linkedinUrl && (
                <a href={founder.linkedinUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block font-kicker text-[12px] uppercase tracking-[0.14em] text-signal hover:underline">
                  LinkedIn profile
                </a>
              )}
            </div>
          </div>
        )}
        {clientLogos.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-10 border-y border-ink/15 py-8">
            {clientLogos.map((c) =>
              c.url ? (
                <a key={c.name} href={c.url} target="_blank" rel="noreferrer" aria-label={c.name}>
                  <img src={c.logoUrl} alt={c.name} className="h-9 w-auto" loading="lazy" />
                </a>
              ) : (
                <img key={c.name} src={c.logoUrl} alt={c.name} className="h-9 w-auto" loading="lazy" />
              ),
            )}
          </div>
        )}
        {testimonials.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name + t.company} className="border border-ink p-7">
                <blockquote className="font-serif text-xl italic leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-5 font-kicker text-[12px] uppercase tracking-[0.14em] text-ink/60">
                  {t.name}, {t.role}, {t.company}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {directories.length > 0 && (
          <p className="mt-10 flex flex-wrap gap-5 font-kicker text-[12px] uppercase tracking-[0.14em]">
            {directories.map((d) => (
              <a key={d.label} href={d.url} target="_blank" rel="noreferrer" className="text-signal hover:underline">
                {d.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </section>
  );
};

export default CompanyProof;
