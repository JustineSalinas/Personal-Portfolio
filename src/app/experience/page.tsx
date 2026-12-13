import type { Metadata } from 'next';
import { portfolioData } from '@/data';
import { SubPageShell } from '@/components/profile/SubPageShell';
import { ExperienceList } from '@/components/profile/ExperienceList';
import { EducationList } from '@/components/profile/EducationList';

export const metadata: Metadata = {
  title: 'Experience',
  description: `Professional experience and education of ${portfolioData.personal.name}.`,
};

export default function ExperiencePage() {
  return (
    <SubPageShell title="Experience" intro="Where I have worked and what I delivered.">
      <ExperienceList showLogos />

      <h2 className="mb-4 mt-14 text-[14px] font-medium text-muted">Education</h2>
      <EducationList />
    </SubPageShell>
  );
}
