'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { hackathons } from '@/lib/hackathons';
import { AwardPill, OngoingPill, isPodium } from './AwardPill';

const pad2 = (n: number) => String(n).padStart(2, '0');

const roleCount = new Set(
  hackathons.flatMap((h) => ('roles' in h && h.roles ? h.roles : []))
).size;

const podiumCount = hackathons.filter(
  (h) => 'award' in h && typeof h.award === 'string' && isPodium(h.award)
).length;

/**
 * A vertical journey, newest at the top. A line fills as the page scrolls, each
 * stop pops in as it arrives, and on hover the card lifts, an accent bar draws
 * down its edge, the node rings out, and the role chips rise in sequence.
 * Everything is CSS-driven except the scroll fill and the entrance, and both
 * are switched off for reduced-motion users.
 *
 * Order comes from `hackathons`, which already sorts ongoing and newest first.
 */
export const HackathonTimeline = () => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  return (
    <div>
      <dl className="mb-7 grid grid-cols-3 gap-3">
        {[
          { value: pad2(hackathons.length), label: 'Hackathons' },
          { value: pad2(podiumCount), label: 'Podium finishes' },
          { value: pad2(roleCount), label: 'Roles held' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-surface/40 px-3.5 py-3 transition-colors duration-300 hover:border-border-strong hover:bg-surface"
          >
            <dd className="text-[22px] font-medium leading-none text-primary">{stat.value}</dd>
            <dt className="mt-1.5 text-[12.5px] text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <div ref={ref} className="relative">
        {/* Rail, then the fill that draws down it as you scroll. */}
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-[11px] top-3 w-px bg-border-strong"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : fill }}
          className="absolute bottom-3 left-[10px] top-3 w-[3px] origin-top rounded-full bg-gradient-to-b from-primary via-primary/70 to-primary/20"
        />

        <ol aria-label="Hackathon timeline" className="space-y-5">
          {hackathons.map((project, i) => {
            const ongoing = 'ongoing' in project && project.ongoing === true;
            const badge = 'badge' in project ? project.badge : undefined;
            const placement = 'placement' in project ? project.placement : undefined;
            const award = 'award' in project ? project.award : undefined;
            const roles = 'roles' in project ? project.roles : undefined;
            const when = 'dates' in project && project.dates ? project.dates : project.year;
            const podium = typeof award === 'string' && isPodium(award);

            const accent = podium ? 'bg-amber-500' : ongoing ? 'bg-emerald-500' : 'bg-primary';
            const nodeRing = podium
              ? 'border-amber-500/60'
              : ongoing
                ? 'border-emerald-500/60'
                : 'border-primary/50';

            return (
              <motion.li
                key={project.title}
                className="group/card relative pl-10"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Node: pops in with the card, rings outward on hover. */}
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-[19px] flex h-[23px] w-[23px] items-center justify-center"
                  initial={reduce ? false : { scale: 0.3 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -60px 0px' }}
                  transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.1 }}
                >
                  <span
                    className={`absolute inset-0 rounded-full border ${nodeRing} bg-background transition-transform duration-300 ease-out group-hover/card:scale-125`}
                  />
                  <span
                    className={`relative h-[9px] w-[9px] rounded-full ${accent} transition-transform duration-300 group-hover/card:scale-125 ${
                      ongoing ? 'animate-pulse motion-reduce:animate-none' : ''
                    }`}
                  />
                </motion.span>

                <div className="relative overflow-hidden rounded-xl border border-border bg-background px-4 py-3.5 transition-all duration-300 ease-out group-hover/card:-translate-y-0.5 group-hover/card:border-border-strong group-hover/card:bg-surface/50 group-hover/card:shadow-lg group-hover/card:shadow-black/[0.06] motion-reduce:transition-none motion-reduce:group-hover/card:translate-y-0">
                  {/* Accent bar draws down the left edge. */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 ${accent} transition-transform duration-300 ease-out group-hover/card:scale-y-100 motion-reduce:transition-none`}
                  />

                  {/* Stop number: quiet until hovered. */}
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 top-3 select-none text-[13px] font-medium tabular-nums text-muted-2 transition-all duration-300 group-hover/card:-translate-x-0.5 group-hover/card:text-primary motion-reduce:transition-none"
                  >
                    {pad2(hackathons.length - i)}
                  </span>

                  <p className="pr-8 text-[12.5px] font-medium uppercase tracking-wide text-muted">
                    {when}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 pr-8 text-[17px] font-medium leading-snug text-primary">
                    {project.title}
                    {ongoing && <OngoingPill />}
                    {award && <AwardPill label={award} />}
                  </p>
                  {badge && (
                    <p className="mt-0.5 text-[12.5px] uppercase tracking-wide text-muted-2">
                      {badge}
                    </p>
                  )}

                  {placement && (
                    <p className="mt-2.5 flex items-center gap-2 text-[14.5px] font-medium text-secondary">
                      <Trophy
                        size={15}
                        strokeWidth={1.75}
                        className={`shrink-0 transition-transform duration-300 ease-out group-hover/card:-rotate-12 group-hover/card:scale-125 motion-reduce:transition-none ${
                          podium ? 'text-amber-500' : 'text-muted'
                        }`}
                      />
                      {placement}
                    </p>
                  )}

                  {roles && roles.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[11.5px] font-medium uppercase tracking-wider text-muted-2">
                        My roles
                      </p>
                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                        {roles.map((role, r) => (
                          <li
                            key={role}
                            style={{ transitionDelay: `${r * 45}ms` }}
                            className="rounded-full border border-border bg-surface/60 px-2.5 py-1 text-[13px] font-medium text-secondary transition-all duration-300 ease-out group-hover/card:-translate-y-0.5 group-hover/card:border-border-strong group-hover/card:bg-background group-hover/card:text-primary motion-reduce:transition-none motion-reduce:group-hover/card:translate-y-0"
                          >
                            {role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};
