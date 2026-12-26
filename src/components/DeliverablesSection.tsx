import { Download, FileSpreadsheet, FileText, Presentation } from 'lucide-react';
import type { ProjectId } from '../data/allProjectsTypes';

interface DeliverablesSectionProps {
  onDownloadP01Excel: () => void;
  onDownloadP01Guidelines: () => void;
  onDownloadP01Report: () => void;
  onDownloadP01Pptx: () => void;
  onDownloadOtherExcel: (id: Exclude<ProjectId, 'p01'>) => void;
  onDownloadOtherDocx: (id: Exclude<ProjectId, 'p01'>) => void;
  onDownloadOtherPptx: (id: Exclude<ProjectId, 'p01'>) => void;
  activeDownload: string | null;
  lastDownloaded: string | null;
}

export function DeliverablesSection({
  onDownloadP01Excel,
  onDownloadP01Guidelines,
  onDownloadP01Report,
  onDownloadP01Pptx,
  onDownloadOtherExcel,
  onDownloadOtherDocx,
  onDownloadOtherPptx,
  activeDownload,
  lastDownloaded,
}: DeliverablesSectionProps) {
  const packages: {
    id: ProjectId;
    title: string;
    meta: string;
    onXlsx: () => void;
    onDocx: () => void;
    onPptx: () => void;
    extraDoc?: { label: string; onClick: () => void; busyKey: string };
  }[] = [
    {
      id: 'p01',
      title: 'Project 01: Text Classification',
      meta: '60 bilingual records · 8 Excel tabs · 10 QA revisions',
      onXlsx: onDownloadP01Excel,
      onDocx: onDownloadP01Report,
      onPptx: onDownloadP01Pptx,
      extraDoc: { label: 'SOP .docx', onClick: onDownloadP01Guidelines, busyKey: 'guidelines' },
    },
    {
      id: 'p02',
      title: 'Project 02: Named Entity Recognition',
      meta: '32 bilingual sentences · 8 Excel tabs · 5 QA fixes',
      onXlsx: () => onDownloadOtherExcel('p02'),
      onDocx: () => onDownloadOtherDocx('p02'),
      onPptx: () => onDownloadOtherPptx('p02'),
    },
    {
      id: 'p03',
      title: 'Project 03: AI Response Evaluation',
      meta: '16 response pairs · 5-metric rubric · 2 calibrations',
      onXlsx: () => onDownloadOtherExcel('p03'),
      onDocx: () => onDownloadOtherDocx('p03'),
      onPptx: () => onDownloadOtherPptx('p03'),
    },
    {
      id: 'p04',
      title: 'Project 04: Data Quality Assurance',
      meta: '100 audited rows · 25 defects resolved',
      onXlsx: () => onDownloadOtherExcel('p04'),
      onDocx: () => onDownloadOtherDocx('p04'),
      onPptx: () => onDownloadOtherPptx('p04'),
    },
    {
      id: 'p05',
      title: 'Project 05: AI Fact Checking',
      meta: '16 bilingual claims · Source reliability ratings',
      onXlsx: () => onDownloadOtherExcel('p05'),
      onDocx: () => onDownloadOtherDocx('p05'),
      onPptx: () => onDownloadOtherPptx('p05'),
    },
    {
      id: 'p06',
      title: 'Project 06: Indonesian Language Annotation',
      meta: '55 ID records · Slang, sarcasm, toxicity & spam',
      onXlsx: () => onDownloadOtherExcel('p06'),
      onDocx: () => onDownloadOtherDocx('p06'),
      onPptx: () => onDownloadOtherPptx('p06'),
    },
  ];

  return (
    <section id="deliverables" className="border-y border-[#E2E8F0] bg-white py-16">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">Complete Export Library · Projects 01 to 06</p>
            <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
              Downloadable Microsoft Office Deliverables
            </h2>
            <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[#475569]">
              Every project ships with genuine Excel workbooks (`.xlsx`), Word guidelines/reports
              (`.docx`), and PowerPoint decks (`.pptx`) generated directly in your browser.
            </p>
          </div>
          {lastDownloaded && (
            <p className="text-xs font-medium text-[#166534]">Downloaded: {lastDownloaded}</p>
          )}
        </div>

        <div className="mt-10 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between gap-4 px-6 py-5 lg:flex-row lg:items-center"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  {pkg.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#64748B]">{pkg.meta}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={pkg.onXlsx}
                  disabled={activeDownload !== null}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Excel .xlsx</span>
                </button>
                {pkg.extraDoc && (
                  <button
                    type="button"
                    onClick={pkg.extraDoc.onClick}
                    disabled={activeDownload !== null}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{pkg.extraDoc.label}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={pkg.onDocx}
                  disabled={activeDownload !== null}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Report .docx</span>
                </button>
                <button
                  type="button"
                  onClick={pkg.onPptx}
                  disabled={activeDownload !== null}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                >
                  <Presentation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Slides .pptx</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Visual editorial rest pair */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0]">
            <img
              src="/src/assets/images/editorial_taxonomy_still_1798247629674.jpg"
              alt="Overhead flat-lay of aligned archival index cards and folders with a cobalt tab representing structured label taxonomy"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0]">
            <img
              src="/src/assets/images/editorial_qa_review_1798247629166.jpg"
              alt="Close-up of printed quality assurance review sheets, brushed steel ruler, and dark pen"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
