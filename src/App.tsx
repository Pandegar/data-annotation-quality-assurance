import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Project01Workbench } from './components/Project01Workbench';
import { Projects02To06Workbench } from './components/Projects02To06Workbench';
import { DeliverablesSection } from './components/DeliverablesSection';
import { RoadmapSection } from './components/RoadmapSection';
import { ContactFooter } from './components/ContactFooter';
import { RecordDetailModal } from './components/RecordDetailModal';
import { exportProject01Excel } from './exporters/excelExporter';
import {
  exportProject01GuidelinesDocx,
  exportProject01ReportDocx,
} from './exporters/wordExporter';
import { exportProject01Pptx } from './exporters/pptxExporter';
import {
  exportProjectDocx,
  exportProjectExcel,
  exportProjectPptx,
  getProjectInfo,
} from './exporters/genericProjectExporter';
import type { ClassificationRecord } from './data/project01Types';
import type { ProjectId } from './data/allProjectsTypes';

const PROJECT_TABS: { id: ProjectId; label: string; count: string }[] = [
  { id: 'p01', label: '01. Text Classification', count: '60' },
  { id: 'p02', label: '02. NER', count: '32' },
  { id: 'p03', label: '03. AI Evaluation', count: '16' },
  { id: 'p04', label: '04. Data QA', count: '100' },
  { id: 'p05', label: '05. Fact Checking', count: '16' },
  { id: 'p06', label: '06. Indonesian NLP', count: '55' },
];

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectId>('p01');
  const [selectedRecord, setSelectedRecord] = useState<ClassificationRecord | null>(null);
  const [activeDownload, setActiveDownload] = useState<string | null>(null);
  const [lastDownloaded, setLastDownloaded] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const runExport = async (key: string, label: string, fn: () => Promise<void>) => {
    setActiveDownload(key);
    setDownloadError(null);
    try {
      await fn();
      setLastDownloaded(label);
    } catch (err) {
      setDownloadError(
        `Could not generate ${label}. Please retry. (${err instanceof Error ? err.message : 'Unknown error'})`
      );
    } finally {
      setActiveDownload(null);
    }
  };

  const handleOpenProject = (id: ProjectId) => {
    setActiveProject(id);
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHeaderExcel = () => {
    if (activeProject === 'p01') {
      void runExport('excel', 'Project_01_Text_Classification_Portfolio.xlsx', exportProject01Excel);
    } else {
      const info = getProjectInfo(activeProject);
      void runExport(`${activeProject}-xlsx`, `${info.filePrefix}.xlsx`, () => exportProjectExcel(activeProject));
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#0F172A]">
      <Header
        onDownloadExcel={handleHeaderExcel}
        downloading={activeDownload === 'excel' || (activeDownload?.endsWith('-xlsx') ?? false)}
      />

      <main>
        {downloadError && (
          <div role="alert" className="mx-auto mt-4 max-w-[1280px] px-6">
            <div className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs text-[#991B1B]">
              {downloadError}
            </div>
          </div>
        )}

        <HeroSection />

        {/* Unified Project Switcher for ALL 6 Completed Projects */}
        <section id="projects" className="mx-auto max-w-[1280px] px-6 pt-10">
          <div className="border-b border-[#E2E8F0] pb-4">
            <p className="text-xs font-medium text-[#1D4ED8]">
              Interactive Portfolio Workspaces · Switch Between All 6 Completed Projects
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROJECT_TABS.map((tab) => {
                const isActive = activeProject === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveProject(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0F172A] text-white'
                        : 'border border-[#CBD5E1] bg-white text-[#334155] hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className={`ml-1.5 font-mono ${isActive ? 'text-[#93C5FD]' : 'text-[#64748B]'}`}>
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeProject === 'p01' ? (
            <div className="-mx-6">
              <Project01Workbench onSelectRecord={setSelectedRecord} />
            </div>
          ) : (
            <div className="pb-14">
              <Projects02To06Workbench
                key={activeProject}
                projectId={activeProject}
                onDownloadExcel={(id) => {
                  const info = getProjectInfo(id);
                  void runExport(`${id}-xlsx`, `${info.filePrefix}.xlsx`, () => exportProjectExcel(id));
                }}
                onDownloadDocx={(id) => {
                  const info = getProjectInfo(id);
                  void runExport(`${id}-docx`, `${info.filePrefix}_Guidelines_Report.docx`, () => exportProjectDocx(id));
                }}
                onDownloadPptx={(id) => {
                  const info = getProjectInfo(id);
                  void runExport(`${id}-pptx`, `${info.filePrefix}_Presentation.pptx`, () => exportProjectPptx(id));
                }}
                busyKey={activeDownload}
              />
            </div>
          )}
        </section>

        <DeliverablesSection
          onDownloadP01Excel={() =>
            void runExport('excel', 'Project_01_Text_Classification_Portfolio.xlsx', exportProject01Excel)
          }
          onDownloadP01Guidelines={() =>
            void runExport('guidelines', 'Project_01_Annotation_Guidelines.docx', exportProject01GuidelinesDocx)
          }
          onDownloadP01Report={() =>
            void runExport('report', 'Project_01_Project_Report.docx', exportProject01ReportDocx)
          }
          onDownloadP01Pptx={() =>
            void runExport('pptx', 'Project_01_Presentation.pptx', exportProject01Pptx)
          }
          onDownloadOtherExcel={(id) => {
            const info = getProjectInfo(id);
            void runExport(`${id}-xlsx`, `${info.filePrefix}.xlsx`, () => exportProjectExcel(id));
          }}
          onDownloadOtherDocx={(id) => {
            const info = getProjectInfo(id);
            void runExport(`${id}-docx`, `${info.filePrefix}_Guidelines_Report.docx`, () => exportProjectDocx(id));
          }}
          onDownloadOtherPptx={(id) => {
            const info = getProjectInfo(id);
            void runExport(`${id}-pptx`, `${info.filePrefix}_Presentation.pptx`, () => exportProjectPptx(id));
          }}
          activeDownload={activeDownload}
          lastDownloaded={lastDownloaded}
        />

        <RoadmapSection onOpenProject={handleOpenProject} />
      </main>

      <ContactFooter />

      <RecordDetailModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />
    </div>
  );
}
