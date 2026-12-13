import Link from 'next/link';
import { Sidebar } from '@/components/profile/Sidebar';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { RecentActivity } from '@/components/profile/RecentActivity';
import { Section } from '@/components/profile/Section';
import { ExperienceTable } from '@/components/profile/ExperienceTable';
import { StackChips } from '@/components/profile/StackChips';
import { BuildingNow } from '@/components/profile/BuildingNow';
import { GithubHeatmap } from '@/components/profile/GithubHeatmap';
import { HomeFooter } from '@/components/profile/HomeFooter';
import { portfolioData } from '@/data';

const { results, services } = portfolioData.personal;

/**
 * Home shell: a fixed left sidebar as its own floating card, then a
 * narrow 640px reading column centered in the remaining viewport.
 * Sections run top to bottom, led by outcomes: hero → Recent activity → Results →
 * What I do → Experience → Stack → Projects → Currently building → GitHub.
 * Experience and Stack are short summaries; the full lists live on their own pages.
 */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="relative min-h-screen bg-page outline-none">
      <Sidebar />

      <div className="mx-auto w-full max-w-[640px] px-6 pb-10 pt-[84px] lg:pl-6 lg:pr-6 lg:pt-10">
        <ProfileHeader />

        <Section id="recent" label="Recent activity">
          <RecentActivity />
        </Section>

        <Section id="results" label="Results">
          <div className="divide-y divide-border">
            {results.map((r) => (
              <div key={r.label} className="hover-row flex items-baseline gap-5 py-4">
                <p className="row-shift w-[104px] shrink-0 text-[22px] font-medium leading-tight text-primary">
                  {r.value}
                </p>
                <div className="min-w-0">
                  <p className="text-[15px] font-medium text-primary">{r.label}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-secondary">{r.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="services"
          label="How I help"
          action={
            <Link
              href="/services"
              className="inline-flex min-h-6 items-center text-[14px] font-medium text-muted hover:text-primary"
            >
              View all
            </Link>
          }
        >
          <div className="divide-y divide-border">
            {services.slice(0, 4).map((s) => (
              <div key={s.name} className="hover-row py-4">
                <p className="row-shift text-[15.5px] font-medium text-primary">{s.name}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-secondary">{s.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="experience"
          label="Experience"
          action={
            <Link
              href="/experience"
              className="inline-flex min-h-6 items-center text-[14px] font-medium text-muted hover:text-primary"
            >
              Full history →
            </Link>
          }
        >
          <ExperienceTable />
        </Section>

        <Section
          id="stack"
          label="Stack"
          action={
            <Link href="/stack" className="inline-flex min-h-6 items-center text-[14px] font-medium text-muted hover:text-primary">
              View all →
            </Link>
          }
        >
          <StackChips />
        </Section>

        <Section
          id="building"
          label="Currently building"
          action={
            <Link href="/projects" className="inline-flex min-h-6 items-center text-[14px] font-medium text-muted hover:text-primary">
              All projects →
            </Link>
          }
        >
          <BuildingNow />
        </Section>

        <GithubHeatmap />

        <HomeFooter />
      </div>
    </main>
  );
}
