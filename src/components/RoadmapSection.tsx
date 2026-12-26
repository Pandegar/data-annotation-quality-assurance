import { PORTFOLIO_ROADMAP } from '../data/project01Dataset';
import type { ProjectId } from '../data/allProjectsTypes';

interface RoadmapSectionProps {
  onOpenProject: (id: ProjectId) => void;
}

export function RoadmapSection({ onOpenProject }: RoadmapSectionProps) {
  const idMap: Record<string, ProjectId> = {
    '01': 'p01',
    '02': 'p02',
    '03': 'p03',
    '04': 'p04',
    '05': 'p05',
    '06': 'p06',
  };

  return (
    <section id="experience" className="mx-auto max-w-[1280px] px-6 py-16">
      <div>
        <p className="text-xs font-medium text-[#1D4ED8]">
          All Six Projects Completed · 2 Years Experience in Data Annotation &amp; QA
        </p>
        <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
          Complete Portfolio Index
        </h2>
        <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-[#475569]">
          Select any card below to inspect its live dataset, guidelines, QA error log, report, and
          downloadable Microsoft Office files.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_ROADMAP.map((project) => (
          <button
            key={project.number}
            type="button"
            onClick={() => onOpenProject(idMap[project.number])}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 text-left transition-colors hover:border-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-mono text-[#64748B]">Project {project.number}</span>
                <span className="font-semibold text-[#166534]">{project.status}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0F172A]">
                {project.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#64748B]">{project.datasetTarget}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">{project.summary}</p>
            </div>

            <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-xs leading-relaxed text-[#1D4ED8] font-medium">
              Open interactive workspace →
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
