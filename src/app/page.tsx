import Link from 'next/link';
import { Sidebar } from '@/components/profile/Sidebar';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { RecentActivity } from '@/components/profile/RecentActivity';
import { Section } from '@/components/profile/Section';
import { ExperienceList } from '@/components/profile/ExperienceList';
import { BuildingNow } from '@/components/profile/BuildingNow';
import { ProjectsPreview } from '@/components/profile/ProjectsPreview';
import { GithubHeatmap } from '@/components/profile/GithubHeatmap';
import { HomeFooter } from '@/components/profile/HomeFooter';
import { portfolioData } from '@/data';

const { results, services } = portfolioData.personal;

/**
 * Home shell: a fixed left sidebar as its own floating card, then a
 * narrow 640px reading column centered in the remaining viewport.
 * Sections run top to bottom, led by outcomes: hero → Recent activity → Results →
 * What I do → Experience → Projects → Currently building → GitHub.
 * The full Stack and Tools lists live on their own pages.
 */
export default function Home() {
  return (
    <main className="relative min-h-screen bg-page">
      <Sidebar />

      <div className="mx-auto w-full max-w-[640px] px-6 pb-10 pt-[84px] lg:pl-6 lg:pr-6 lg:pt-10">
        <ProfileHeader />

        <Section id="recent" label="Recent activity">
          <RecentActivity />
        </Section>

        <Section id="results" label="Results">
          <div className="divide-y divide-border">
            {results.map((r) => (
              <div key={r.label} className="flex items-baseline gap-5 py-4">
                <p className="w-[104px] shrink-0 text-[22px] font-medium leading-tight text-primary">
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
              className="text-[14px] font-medium text-muted hover:text-primary"
            >
              View all
            </Link>
          }
        >
          <div className="divide-y divide-border">
            {services.slice(0, 4).map((s) => (
              <div key={s.name} className="py-4">
                <p className="text-[15.5px] font-medium text-primary">{s.name}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-secondary">{s.description}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" label="Experience">
          <ExperienceList limit={2} />
          <div className="mt-6">
            <Link
              href="/experience"
              className="text-[14px] font-medium text-muted hover:text-primary"
            >
              View all →
            </Link>
          </div>
        </Section>

        <Section id="projects" label="Projects">
          <ProjectsPreview />
        </Section>

        <Section id="building" label="Currently building">
          <BuildingNow />
        </Section>

        <GithubHeatmap />

        <HomeFooter />
      </div>
    </main>
  );
}
