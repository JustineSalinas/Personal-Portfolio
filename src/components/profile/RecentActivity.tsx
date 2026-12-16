import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data';
import { ProductShowcase } from './ProductShowcase';

/**
 * What happened lately, newest first. Each entry is a card: the photo at full
 * width, then the event, a short pull quote and the story. Product screenshots
 * use the empty right margin on wide screens (1440px and up), stacked and
 * level with the card; on narrower screens they move into the card behind a
 * switcher. The only motion is a gentle photo zoom and hover lift, switched
 * off for reduced-motion users.
 */
export const RecentActivity = () => (
  <div className="space-y-6">
    {portfolioData.recentActivity.map((item) => (
      <article
        key={item.title}
        className="group relative rounded-2xl border border-border bg-background transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-border-strong hover:shadow-lg hover:shadow-black/[0.06] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div className="relative overflow-hidden rounded-t-2xl bg-surface">
          <Image
            src={item.image}
            alt={item.imageAlt}
            width={2048}
            height={1366}
            sizes="(min-width: 640px) 640px, 100vw"
            className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <time
            dateTime={item.isoDate}
            className="absolute left-3 top-3 inline-flex h-8 items-center rounded-full bg-primary px-3.5 text-[13.5px] font-medium text-background shadow-md"
          >
            {item.date}
          </time>
        </div>

        {item.screenshots && (
          <>
            {/* Narrower screens have no margin to use, so the screens sit in the card. */}
            <div className="min-[1440px]:hidden">
              <ProductShowcase
                shots={item.screenshots}
                url={item.demo}
                urlLabel={item.demo?.replace(/^https?:\/\//, '')}
              />
            </div>

            {/* Wide screens: the empty right margin, level with the card. */}
            <aside
              aria-label="Product screenshots"
              className="absolute left-full top-0 ml-6 hidden w-[min(460px,calc(50vw-340px))] space-y-5 min-[1440px]:block"
            >
              {item.screenshots.map((shot) => (
                <figure key={shot.src}>
                  <figcaption className="mb-2 flex items-center justify-between text-[13px] font-medium text-muted">
                    {shot.label}
                    {item.demo && shot === item.screenshots?.[0] && (
                      <a
                        href={item.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-6 items-center gap-1 text-primary hover:text-muted"
                      >
                        Try the beta
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </figcaption>
                  <div className="overflow-hidden rounded-xl border border-border-strong bg-background shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      sizes="460px"
                      className="h-auto w-full"
                    />
                  </div>
                </figure>
              ))}
            </aside>
          </>
        )}

        <div className="px-5 pb-5 pt-5">
          <h3 className="text-[18px] font-medium leading-snug text-primary">{item.title}</h3>

          <blockquote className="mt-3 border-l-2 border-border-strong pl-3.5 text-[15.5px] italic leading-relaxed text-primary">
            {item.quote}
          </blockquote>

          <p className="mt-3 text-[15px] leading-relaxed text-secondary">{item.body}</p>

          <div className="mt-4 flex items-center justify-between gap-4">
            <Link
              href={item.href}
              className="inline-flex items-center gap-1 text-[14px] font-medium text-primary hover:text-muted"
            >
              {item.linkLabel}
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
            {item.credit && <p className="text-[12px] text-muted-2">{item.credit}</p>}
          </div>
        </div>
      </article>
    ))}
  </div>
);
