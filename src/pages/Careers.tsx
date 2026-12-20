import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

function Kicker({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`font-kicker text-[11px] uppercase tracking-[0.22em] ${dark ? 'text-paper/60' : 'text-ink/55'}`}>
      <span className="text-signal">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}

interface Role {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
}

const ROLES: Role[] = [
  {
    id: 1,
    title: 'Senior Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    description: 'Join our engineering team to build cutting-edge web applications using React, Node.js, and cloud technologies.',
    requirements: ['5+ years of full-stack development experience', 'Proficiency in React, Node.js, and TypeScript', 'Experience with cloud platforms (AWS/Azure)', 'Strong problem-solving skills'],
  },
  {
    id: 2,
    title: 'AI/ML Engineer',
    department: 'AI Research',
    location: 'Remote',
    type: 'Full-time',
    description: 'Lead the development of AI-powered solutions and machine learning models that drive innovation across our client projects.',
    requirements: ['PhD or Masters in Computer Science/AI', 'Experience with TensorFlow, PyTorch', 'Strong background in machine learning', 'Published research papers preferred'],
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Create beautiful, intuitive user experiences for web and mobile applications that delight users and drive business results.',
    requirements: ['3+ years of UI/UX design experience', 'Proficiency in Figma, Adobe Creative Suite', 'Strong portfolio of web/mobile designs', 'Understanding of design systems'],
  },
  {
    id: 4,
    title: 'DevOps Engineer',
    department: 'Infrastructure',
    location: 'Remote',
    type: 'Full-time',
    description: 'Build and maintain scalable infrastructure, CI/CD pipelines, and deployment systems that power our applications.',
    requirements: ['4+ years of DevOps experience', 'Expertise in Docker, Kubernetes', 'Experience with AWS/Azure/GCP', 'Infrastructure as Code (Terraform)'],
  },
  {
    id: 5,
    title: 'Product Manager',
    department: 'Product',
    location: 'Remote',
    type: 'Full-time',
    description: 'Drive product strategy and roadmap for our client solutions, working closely with engineering and design teams.',
    requirements: ['5+ years of product management experience', 'Technical background preferred', 'Experience with agile methodologies', 'Strong analytical skills'],
  },
  {
    id: 6,
    title: 'Business Development Manager',
    department: 'Sales',
    location: 'Remote',
    type: 'Full-time',
    description: 'Identify and develop new business opportunities, build relationships with potential clients, and drive revenue growth.',
    requirements: ['3+ years of B2B sales experience', 'Technology industry background', 'Strong communication skills', 'Track record of meeting sales targets'],
  },
];

/* How we work — process, not promises. */
const PERKS = [
  {
    n: '01',
    title: 'Remote-first',
    body: 'Every role here is remote. We hire for the work, keep daily overlap across time zones, and judge output — not online status.',
    span: 'md:col-span-3',
    dark: true,
  },
  {
    n: '02',
    title: 'Async-friendly',
    body: 'Written updates, recorded demos and clear tickets. Meetings earn their place; your focused hours are protected by default.',
    span: 'md:col-span-3',
    dark: false,
  },
  {
    n: '03',
    title: 'Modern stack',
    body: 'React, TypeScript, Node.js, cloud-native infrastructure and applied AI — tools chosen because they ship, not because they trend.',
    span: 'md:col-span-2',
    dark: false,
  },
  {
    n: '04',
    title: 'Direct client impact',
    body: 'You will see your work in front of real clients and real users, with feedback that reaches you unfiltered.',
    span: 'md:col-span-2',
    dark: false,
  },
  {
    n: '05',
    title: 'Flexible hours',
    body: 'Keep overlap with the team and clients, and shape the rest of your day around how you actually work best.',
    span: 'md:col-span-2',
    dark: false,
  },
];

const Careers: React.FC = () => {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<number | null>(ROLES[0].id);

  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <div className="overflow-x-clip bg-paper text-ink">
      {/* Editorial hero */}
      <section className="grain relative overflow-hidden border-b border-ink/15">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <Kicker n="/ Careers">Open roles — {ROLES.length}</Kicker>
            <p className="hidden font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55 md:block">
              Remote-first · Working worldwide
            </p>
          </div>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
            className="mt-10 max-w-6xl break-words font-display text-[13vw] font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
          >
            Build things people{' '}
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">actually</span>{' '}
            use
          </motion.h1>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
            className="mt-12 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-2"
          >
            <p className="max-w-xl text-lg leading-relaxed text-ink/70 md:text-xl">
              We are a remote-first AI and software studio working with clients across time
              zones worldwide. These are the roles we are hiring for now.
            </p>
            <p className="max-w-xl text-base leading-relaxed text-ink/60 md:justify-self-end">
              No cover-letter theatre: send your resume and a link to work you are proud of.
              We read every application and reply to the ones that fit.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How we work / perks bento */}
      <section className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Kicker n="/ 01">How we work</Kicker>
            <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight md:text-6xl">
              The{' '}
              <span className="font-serif font-normal normal-case italic tracking-normal text-signal">deal,</span>{' '}
              plainly
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/60">
            Innovation first, collaborative by default, always learning — and serious about
            work-life balance. Here is what that looks like in practice.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-6">
          {PERKS.map((p, i) => (
            <motion.article
              key={p.n}
              {...rise(i * 0.06)}
              className={`${p.span} ${p.dark ? 'grain grain-dark relative overflow-hidden bg-ink text-paper' : 'bg-paper'} p-7 md:p-10`}
            >
              <p className="relative font-kicker text-sm text-signal">/{p.n}</p>
              <h3 className="relative mt-14 font-display text-2xl font-bold uppercase leading-tight tracking-tight md:mt-20 md:text-3xl">
                {p.title}
              </h3>
              <p className={`relative mt-4 max-w-md text-[15px] leading-relaxed ${p.dark ? 'text-paper/70' : 'text-ink/65'}`}>
                {p.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Open roles accordion */}
      <section className="border-t border-ink/15">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <Kicker n="/ 02">Open positions</Kicker>
          <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight md:text-6xl">
            Pick your{' '}
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">lane</span>
          </h2>

          <div className="mt-12 border-t border-ink/15">
            {ROLES.map((role, i) => {
              const open = openId === role.id;
              const panelId = `role-panel-${role.id}`;
              const buttonId = `role-button-${role.id}`;
              return (
                <motion.div key={role.id} {...rise(Math.min(i, 3) * 0.05)} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? null : role.id)}
                      className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 py-6 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:grid-cols-[64px_minmax(0,1fr)_auto_auto_40px] md:gap-8 md:py-8"
                    >
                      <span className="font-kicker text-sm text-signal">/{String(i + 1).padStart(2, '0')}</span>
                      <span className="min-w-0">
                        <span className="block break-words font-display text-xl font-bold uppercase leading-tight tracking-tight transition-colors group-hover:text-signal sm:text-2xl md:text-4xl">
                          {role.title}
                        </span>
                        <span className="mt-2 block font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55 md:hidden">
                          {role.department} · {role.location} · {role.type}
                        </span>
                      </span>
                      <span className="hidden font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55 md:block">
                        {role.department}
                      </span>
                      <span className="hidden font-kicker text-[11px] uppercase tracking-[0.16em] text-ink/55 md:block">
                        {role.location} · {role.type}
                      </span>
                      <span
                        aria-hidden
                        className={`flex h-10 w-10 items-center justify-center border transition-colors ${open ? 'border-signal bg-signal text-ink' : 'border-ink/25 text-ink group-hover:border-ink'}`}
                      >
                        <Plus className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0.15 : 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-10 pb-10 md:grid-cols-[64px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
                          <span aria-hidden className="hidden md:block" />
                          <div className="min-w-0">
                            <p className="max-w-xl text-base leading-relaxed text-ink/70">{role.description}</p>
                            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-ink/15 pt-5 font-kicker text-[11px] uppercase tracking-[0.16em]">
                              <div>
                                <dt className="text-ink/50">Department</dt>
                                <dd className="mt-1 break-words text-ink">{role.department}</dd>
                              </div>
                              <div>
                                <dt className="text-ink/50">Location</dt>
                                <dd className="mt-1 text-ink">{role.location}</dd>
                              </div>
                              <div>
                                <dt className="text-ink/50">Type</dt>
                                <dd className="mt-1 text-ink">{role.type}</dd>
                              </div>
                            </dl>
                            <a
                              href={`mailto:support@brijtech.in?subject=${encodeURIComponent('Application: ' + role.title)}`}
                              className="group mt-8 inline-flex items-center gap-2 bg-signal px-6 py-3.5 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                            >
                              Apply for this role
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                            </a>
                          </div>
                          <div className="min-w-0">
                            <p className="font-kicker text-[11px] uppercase tracking-[0.18em] text-ink/55">
                              <span className="text-signal">/</span>&nbsp;&nbsp;What we look for
                            </p>
                            <ul className="mt-5 space-y-3">
                              {role.requirements.map((req) => (
                                <li key={req} className="relative pl-6 text-[15px] leading-relaxed text-ink/70 before:absolute before:left-0 before:top-[0.6em] before:h-[5px] before:w-[5px] before:bg-signal">
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="grain grain-dark relative overflow-hidden bg-ink text-paper">
        <div className="relative mx-auto w-full max-w-[1440px] px-5 py-20 md:px-10 md:py-32">
          <Kicker n="/ 03" dark>Open application</Kicker>
          <motion.h2
            {...rise()}
            className="mt-8 max-w-5xl break-words font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight sm:text-6xl md:text-7xl"
          >
            Don&apos;t see your{' '}
            <span className="font-serif font-normal normal-case italic tracking-normal text-signal">role</span>{' '}
            yet?
          </motion.h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/70">
            We are always interested in talented people who want to build with us. Send your
            resume and let&apos;s explore where you might fit.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:support@brijtech.in?subject=${encodeURIComponent('Resume — BrijTech')}`}
              className="group inline-flex items-center gap-2 bg-signal px-7 py-4 font-kicker text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              Send your resume
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 border border-paper/40 px-7 py-4 font-kicker text-[13px] uppercase tracking-[0.12em] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              More about us
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <p className="mt-10 font-kicker text-[11px] uppercase tracking-[0.16em] text-paper/50">
            Remote-first · Async-friendly · Working worldwide
          </p>
        </div>
      </section>
    </div>
  );
};

export default Careers;
