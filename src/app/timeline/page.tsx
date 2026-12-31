import FABTop from "@/app/ui/FABTop";
import { timelineData } from './ui/TimelineData';
import dynamic from 'next/dynamic';
import PageHeader from "@/app/ui/PageHeader";

// Dynamically import SeasonSection with loading state
const SeasonSection = dynamic(() => import('./ui/SeasonSection'), {
  loading: () => <div className="min-h-screen flex items-center justify-center">Loading...</div>,
  ssr: true // Keep SSR for SEO
});

export default function TimelinePage() {
  const seasons = Object.entries(timelineData);

  return (
    <div className="flex flex-col">
      <PageHeader
        eyebrow="Since 2020"
        title="Grimwald SMP Timeline"
        image="/timeline/S21Background.png"
        description={<p>Here&apos;s a large look at the history of the Grimwald SMP.</p>}
      >
        <nav className="mt-4 flex max-w-2xl flex-wrap justify-center gap-2" aria-label="Season navigation">
          {seasons.map(([seasonKey], index) => (
            <a
              key={seasonKey}
              href={`#${seasonKey}`}
              className="rounded-field border border-line-strong bg-base-200/80 px-3 py-1.5 font-mono text-sm text-base-content/75 backdrop-blur transition-colors hover:border-primary/60 hover:bg-primary hover:text-primary-content"
            >
              S{index + 1}
            </a>
          ))}
        </nav>
      </PageHeader>

      {seasons.map(([seasonKey, seasonData], seasonIndex) => (
        <SeasonSection
          key={seasonKey}
          seasonKey={seasonKey}
          seasonData={seasonData}
          seasonIndex={seasonIndex}
        />
      ))}

      <FABTop />
    </div>
  );
}