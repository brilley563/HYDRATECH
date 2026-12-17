import { PageMeta } from '@/components/common/PageMeta';
import { OpeningBenchSection } from '@/components/OpeningBenchSection';
import { ServicesSection } from '@/components/ServicesSection';
import { SelectedWorkSection } from '@/components/SelectedWorkSection';
import { ApproachSection } from '@/components/generated/ApproachSection';
import { ContactBand } from '@/components/generated/ContactBand';
import { InsightsTeaser } from '@/components/generated/InsightsTeaser';
import { StatementBand } from '@/components/generated/StatementBand';
import { useArticles, useProjects } from '@/hooks/useContent';

export default function Home() {
  const projects = useProjects();
  const articles = useArticles();

  return (
    <>
      <PageMeta
        title="HYDRATECH | Software, web and design studio"
        description="HYDRATECH builds websites, software, mobile apps, API integrations, cloud databases and print systems. Inner tech masterminds."
      />
      <OpeningBenchSection />
      <StatementBand />
      <ServicesSection />
      <SelectedWorkSection projects={projects} />
      <ApproachSection />
      <InsightsTeaser articles={articles} />
      <ContactBand />
    </>
  );
}