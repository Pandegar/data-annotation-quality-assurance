import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Search } from 'lucide-react';
import type { ProjectId } from '../data/allProjectsTypes';
import { PROJECT_02_INFO, PROJECT_02_NER_RECORDS } from '../data/project02Ner';
import { PROJECT_03_EVAL_RECORDS, PROJECT_03_INFO } from '../data/project03AiEval';
import { PROJECT_04_INFO, PROJECT_04_QA_RECORDS } from '../data/project04Qa';
import { PROJECT_05_FACT_RECORDS, PROJECT_05_INFO } from '../data/project05FactCheck';
import { PROJECT_06_INDO_RECORDS, PROJECT_06_INFO } from '../data/project06IndoNlp';

interface Projects02To06WorkbenchProps {
  projectId: Exclude<ProjectId, 'p01'>;
  onDownloadExcel: (id: Exclude<ProjectId, 'p01'>) => void;
  onDownloadDocx: (id: Exclude<ProjectId, 'p01'>) => void;
  onDownloadPptx: (id: Exclude<ProjectId, 'p01'>) => void;
  busyKey: string | null;
}

type InnerTab = 'dataset' | 'guidelines' | 'qa_log' | 'report_slides';

export function Projects02To06Workbench({
  projectId,
  onDownloadExcel,
  onDownloadDocx,
  onDownloadPptx,
  busyKey,
}: Projects02To06WorkbenchProps) {
  const [innerTab, setInnerTab] = useState<InnerTab>('dataset');
  const [search, setSearch] = useState('');
  const [secondaryFilter, setSecondaryFilter] = useState('ALL');
  const [slideIndex, setSlideIndex] = useState(0);

  const info = useMemo(() => {
    switch (projectId) {
      case 'p02':
        return PROJECT_02_INFO;
      case 'p03':
        return PROJECT_03_INFO;
      case 'p04':
        return PROJECT_04_INFO;
      case 'p05':
        return PROJECT_05_INFO;
      case 'p06':
        return PROJECT_06_INFO;
    }
  }, [projectId]);

  // Reset filter when switching projects safely inside event logic fallback
  const safeSlideIndex = Math.min(slideIndex, info.slides.length - 1);
  const currentSlide = info.slides[safeSlideIndex];

  const q = search.trim().toLowerCase();

  const filteredNer = useMemo(() => {
    if (projectId !== 'p02') return [];
    return PROJECT_02_NER_RECORDS.filter((r) => {
      if (secondaryFilter !== 'ALL' && r.language !== secondaryFilter) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.rawText.toLowerCase().includes(q) ||
        r.taggedText.toLowerCase().includes(q) ||
        r.sourceDomain.toLowerCase().includes(q)
      );
    });
  }, [projectId, q, secondaryFilter]);

  const filteredEval = useMemo(() => {
    if (projectId !== 'p03') return [];
    return PROJECT_03_EVAL_RECORDS.filter((r) => {
      if (secondaryFilter !== 'ALL' && r.winner !== secondaryFilter) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.prompt.toLowerCase().includes(q) ||
        r.reasoning.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [projectId, q, secondaryFilter]);

  const filteredQa = useMemo(() => {
    if (projectId !== 'p04') return [];
    return PROJECT_04_QA_RECORDS.filter((r) => {
      if (secondaryFilter === 'DEFECTS' && r.defectType === 'None') return false;
      if (secondaryFilter !== 'ALL' && secondaryFilter !== 'DEFECTS' && r.defectType !== secondaryFilter) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.rawText.toLowerCase().includes(q) ||
        r.defectType.toLowerCase().includes(q) ||
        r.correctedLabel.toLowerCase().includes(q)
      );
    });
  }, [projectId, q, secondaryFilter]);

  const filteredFact = useMemo(() => {
    if (projectId !== 'p05') return [];
    return PROJECT_05_FACT_RECORDS.filter((r) => {
      if (secondaryFilter !== 'ALL' && r.verdict !== secondaryFilter) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.claimText.toLowerCase().includes(q) ||
        r.sourceReference.toLowerCase().includes(q) ||
        r.evidenceSummary.toLowerCase().includes(q)
      );
    });
  }, [projectId, q, secondaryFilter]);

  const filteredIndo = useMemo(() => {
    if (projectId !== 'p06') return [];
    return PROJECT_06_INDO_RECORDS.filter((r) => {
      if (secondaryFilter === 'SARCASM' && r.isSarcasm !== 'Yes') return false;
      if (secondaryFilter === 'SPAM' && r.isSpam !== 'Yes') return false;
      if (
        secondaryFilter !== 'ALL' &&
        secondaryFilter !== 'SARCASM' &&
        secondaryFilter !== 'SPAM' &&
        r.register !== secondaryFilter
      )
        return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.rawText.toLowerCase().includes(q) ||
        r.contextualMeaning.toLowerCase().includes(q) ||
        r.emotion.toLowerCase().includes(q)
      );
    });
  }, [projectId, q, secondaryFilter]);

  const filterOptions = useMemo(() => {
    if (projectId === 'p02')
      return [
        { val: 'ALL', label: 'All Languages' },
        { val: 'EN', label: 'English (EN)' },
        { val: 'ID', label: 'Indonesian (ID)' },
      ];
    if (projectId === 'p03')
      return [
        { val: 'ALL', label: 'All Verdicts' },
        { val: 'Response A', label: 'Response A Wins' },
        { val: 'Response B', label: 'Response B Wins' },
        { val: 'Tie', label: 'Tie' },
      ];
    if (projectId === 'p04')
      return [
        { val: 'ALL', label: 'All 100 Rows' },
        { val: 'DEFECTS', label: 'All 25 Defects' },
        { val: 'Missing_Value', label: 'Missing Values' },
        { val: 'Duplicate_Record', label: 'Duplicates' },
        { val: 'Incorrect_Label', label: 'Incorrect Labels' },
        { val: 'Inconsistent_Formatting', label: 'Formatting Drift' },
        { val: 'Ambiguous_Annotation', label: 'Ambiguous' },
      ];
    if (projectId === 'p05')
      return [
        { val: 'ALL', label: 'All Verdicts' },
        { val: 'Supported', label: 'Supported' },
        { val: 'Partially_Supported', label: 'Partially Supported' },
        { val: 'Refuted', label: 'Refuted' },
        { val: 'Unverifiable', label: 'Unverifiable' },
      ];
    return [
      { val: 'ALL', label: 'All 55 Records' },
      { val: 'SARCASM', label: 'Sarcasm Only' },
      { val: 'SPAM', label: 'Spam Only' },
      { val: 'Colloquial_Slang', label: 'Colloquial Slang' },
      { val: 'Code_Switched', label: 'Code-Switched' },
      { val: 'Formal', label: 'Formal' },
    ];
  }, [projectId]);

  const activeCount =
    projectId === 'p02'
      ? filteredNer.length
      : projectId === 'p03'
        ? filteredEval.length
        : projectId === 'p04'
          ? filteredQa.length
          : projectId === 'p05'
            ? filteredFact.length
            : filteredIndo.length;

  return (
    <div className="mt-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">
            Project {info.number} · Completed · {info.recordCount} {info.recordUnit} · {info.languages}
          </p>
          <h3 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
            {info.title}
          </h3>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#475569]">
            {info.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onDownloadExcel(projectId)}
            disabled={busyKey !== null}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{busyKey === `${projectId}-xlsx` ? 'Building...' : '.xlsx Workbook'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDownloadDocx(projectId)}
            disabled={busyKey !== null}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{busyKey === `${projectId}-docx` ? 'Building...' : '.docx Report'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDownloadPptx(projectId)}
            disabled={busyKey !== null}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] disabled:opacity-60 whitespace-nowrap cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{busyKey === `${projectId}-pptx` ? 'Building...' : '.pptx Slides'}</span>
          </button>
        </div>
      </div>

      {/* Inner tabs */}
      <div className="mt-5 flex items-center gap-1 overflow-x-auto border-b border-[#E2E8F0] pb-px">
        {([
          { id: 'dataset', label: `Dataset (${info.recordCount})` },
          { id: 'guidelines', label: 'Guidelines & Rules' },
          { id: 'qa_log', label: `QA Log (${info.qaLog.length})` },
          { id: 'report_slides', label: 'Report & Slides' },
        ] as const).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setInnerTab(t.id)}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              innerTab === t.id
                ? 'border-[#1D4ED8] text-[#1D4ED8]'
                : 'border-transparent text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {innerTab === 'dataset' && (
          <div className="rounded-xl border border-[#E2E8F0] bg-white">
            <div className="flex flex-col gap-3 border-b border-[#E2E8F0] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={`Search Project ${info.number}...`}
                    aria-label={`Search Project ${info.number} records`}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>
                <select
                  value={secondaryFilter}
                  onChange={(e) => setSecondaryFilter(e.target.value)}
                  aria-label="Filter records"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                >
                  {filterOptions.map((opt) => (
                    <option key={opt.val} value={opt.val}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#64748B] whitespace-nowrap">
                {activeCount} of {info.recordCount}
              </span>
            </div>

            <div className="data-scroll max-h-[540px] overflow-auto">
              {projectId === 'p02' && (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">ID</th>
                      <th className="px-4 py-3 whitespace-nowrap">Language</th>
                      <th className="min-w-[300px] px-4 py-3">Tagged Output (Entity Spans)</th>
                      <th className="px-4 py-3 whitespace-nowrap">Entities</th>
                      <th className="min-w-[200px] px-4 py-3">Reasoning</th>
                      <th className="px-4 py-3 whitespace-nowrap">QC Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredNer.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">{r.id}</td>
                        <td className="px-4 py-3 font-mono text-[#475569] whitespace-nowrap">{r.language}</td>
                        <td className="px-4 py-3 leading-relaxed text-[#0F172A] font-mono text-[11.5px]">{r.taggedText}</td>
                        <td className="px-4 py-3 font-mono tabular-nums text-[#0F172A] whitespace-nowrap">{r.entities.length}</td>
                        <td className="px-4 py-3 leading-relaxed text-[#475569]">{r.reasoning}</td>
                        <td className={`px-4 py-3 whitespace-nowrap ${r.qcStatus === 'Corrected_After_QA' ? 'font-medium text-[#92400E]' : 'text-[#166534]'}`}>
                          {r.qcStatus.replace(/_/g, ' ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {projectId === 'p03' && (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">ID</th>
                      <th className="px-4 py-3 whitespace-nowrap">Language</th>
                      <th className="min-w-[220px] px-4 py-3">Prompt</th>
                      <th className="min-w-[220px] px-4 py-3">Response A / B Summary</th>
                      <th className="px-4 py-3 whitespace-nowrap">Avg A : B</th>
                      <th className="px-4 py-3 whitespace-nowrap">Winner</th>
                      <th className="min-w-[200px] px-4 py-3">Reasoning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredEval.map((r) => {
                      const avgA = ((r.factualA + r.relevanceA + r.completenessA + r.clarityA + r.instructionA) / 5).toFixed(1);
                      const avgB = ((r.factualB + r.relevanceB + r.completenessB + r.clarityB + r.instructionB) / 5).toFixed(1);
                      return (
                        <tr key={r.id} className="hover:bg-[#F8FAFC] align-top">
                          <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">{r.id}</td>
                          <td className="px-4 py-3 font-mono text-[#475569] whitespace-nowrap">{r.language}</td>
                          <td className="px-4 py-3 font-medium text-[#0F172A] leading-relaxed">{r.prompt}</td>
                          <td className="px-4 py-3 space-y-1.5 text-[#334155]">
                            <p><span className="font-semibold text-[#0F172A]">A:</span> {r.responseA}</p>
                            <p><span className="font-semibold text-[#0F172A]">B:</span> {r.responseB}</p>
                          </td>
                          <td className="px-4 py-3 font-mono tabular-nums whitespace-nowrap text-[#0F172A]">
                            {avgA} : {avgB}
                          </td>
                          <td className="px-4 py-3 font-semibold text-[#1D4ED8] whitespace-nowrap">{r.winner}</td>
                          <td className="px-4 py-3 leading-relaxed text-[#475569]">{r.reasoning}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}

              {projectId === 'p04' && (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">ID</th>
                      <th className="px-4 py-3 whitespace-nowrap">Language</th>
                      <th className="min-w-[230px] px-4 py-3">Raw Text</th>
                      <th className="px-4 py-3 whitespace-nowrap">Defect Type</th>
                      <th className="px-4 py-3 whitespace-nowrap">Before</th>
                      <th className="px-4 py-3 whitespace-nowrap">After (Cleaned)</th>
                      <th className="px-4 py-3 whitespace-nowrap">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredQa.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">{r.id}</td>
                        <td className="px-4 py-3 font-mono text-[#475569] whitespace-nowrap">{r.language}</td>
                        <td className="px-4 py-3 leading-snug text-[#0F172A]">{r.rawText}</td>
                        <td className={`px-4 py-3 whitespace-nowrap ${r.defectType !== 'None' ? 'font-semibold text-[#92400E]' : 'text-[#64748B]'}`}>
                          {r.defectType.replace(/_/g, ' ')}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#64748B] whitespace-nowrap">
                          {r.originalLabel || '(Blank)'}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#0F172A] whitespace-nowrap">{r.correctedLabel}</td>
                        <td className={`px-4 py-3 whitespace-nowrap ${r.qcStatus === 'Pass_No_Issue' ? 'text-[#166534]' : 'font-medium text-[#1D4ED8]'}`}>
                          {r.qcStatus.replace(/_/g, ' ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {projectId === 'p05' && (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">ID</th>
                      <th className="px-4 py-3 whitespace-nowrap">Language</th>
                      <th className="min-w-[240px] px-4 py-3">Claim</th>
                      <th className="px-4 py-3 whitespace-nowrap">Verdict</th>
                      <th className="px-4 py-3 whitespace-nowrap">Source Reliability</th>
                      <th className="min-w-[240px] px-4 py-3">Evidence &amp; Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredFact.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC] align-top">
                        <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">{r.id}</td>
                        <td className="px-4 py-3 font-mono text-[#475569] whitespace-nowrap">{r.language}</td>
                        <td className="px-4 py-3 font-medium leading-relaxed text-[#0F172A]">{r.claimText}</td>
                        <td
                          className={`px-4 py-3 font-semibold whitespace-nowrap ${
                            r.verdict === 'Supported'
                              ? 'text-[#166534]'
                              : r.verdict === 'Refuted'
                                ? 'text-[#991B1B]'
                                : r.verdict === 'Partially_Supported'
                                  ? 'text-[#92400E]'
                                  : 'text-[#475569]'
                          }`}
                        >
                          {r.verdict.replace(/_/g, ' ')}
                        </td>
                        <td className="px-4 py-3 text-[#334155] whitespace-nowrap">{r.sourceReliability}</td>
                        <td className="px-4 py-3 leading-relaxed text-[#475569]">
                          <p>{r.evidenceSummary}</p>
                          <p className="mt-1 font-mono text-[11px] text-[#64748B]">{r.sourceReference}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {projectId === 'p06' && (
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">ID</th>
                      <th className="px-4 py-3 whitespace-nowrap">Register</th>
                      <th className="min-w-[260px] px-4 py-3">Indonesian Text</th>
                      <th className="px-4 py-3 whitespace-nowrap">Sentiment / Emotion</th>
                      <th className="px-4 py-3 whitespace-nowrap">Sarcasm</th>
                      <th className="px-4 py-3 whitespace-nowrap">Toxicity</th>
                      <th className="px-4 py-3 whitespace-nowrap">Spam</th>
                      <th className="min-w-[200px] px-4 py-3">Contextual Meaning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredIndo.map((r) => (
                      <tr key={r.id} className="hover:bg-[#F8FAFC]">
                        <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">{r.id}</td>
                        <td className="px-4 py-3 text-[#64748B] whitespace-nowrap">{r.register.replace(/_/g, ' ')}</td>
                        <td className="px-4 py-3 leading-snug text-[#0F172A]">{r.rawText}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-[#0F172A]">
                          <span className="font-medium">{r.sentiment}</span> · {r.emotion}
                        </td>
                        <td className={`px-4 py-3 whitespace-nowrap ${r.isSarcasm === 'Yes' ? 'font-semibold text-[#92400E]' : 'text-[#64748B]'}`}>
                          {r.isSarcasm}
                        </td>
                        <td className={`px-4 py-3 whitespace-nowrap ${r.toxicity === 'Abusive' ? 'font-semibold text-[#991B1B]' : r.toxicity === 'Mild_Harsh' ? 'text-[#92400E]' : 'text-[#64748B]'}`}>
                          {r.toxicity.replace(/_/g, ' ')}
                        </td>
                        <td className={`px-4 py-3 whitespace-nowrap ${r.isSpam === 'Yes' ? 'font-semibold text-[#1D4ED8]' : 'text-[#64748B]'}`}>
                          {r.isSpam}
                        </td>
                        <td className="px-4 py-3 leading-relaxed text-[#475569]">{r.contextualMeaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {innerTab === 'guidelines' && (
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            <div className="data-scroll overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                  <tr>
                    <th className="px-4 py-3 whitespace-nowrap">Term / Rule</th>
                    <th className="min-w-[200px] px-4 py-3">Definition</th>
                    <th className="min-w-[220px] px-4 py-3">Decision Rule</th>
                    <th className="min-w-[200px] px-4 py-3">Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {info.guidelines.map((g) => (
                    <tr key={g.term}>
                      <td className="px-4 py-3 font-mono font-medium text-[#0F172A] whitespace-nowrap">{g.term}</td>
                      <td className="px-4 py-3 leading-relaxed text-[#334155]">{g.definition}</td>
                      <td className="px-4 py-3 leading-relaxed text-[#334155]">{g.rule}</td>
                      <td className="px-4 py-3 font-mono text-[11.5px] text-[#475569]">{g.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {innerTab === 'qa_log' && (
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            <div className="data-scroll overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                  <tr>
                    <th className="px-4 py-3 whitespace-nowrap">Error ID</th>
                    <th className="px-4 py-3 whitespace-nowrap">Record</th>
                    <th className="px-4 py-3 whitespace-nowrap">Category</th>
                    <th className="px-4 py-3 whitespace-nowrap">Severity</th>
                    <th className="px-4 py-3 whitespace-nowrap">Before → After</th>
                    <th className="min-w-[240px] px-4 py-3">Resolution Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {info.qaLog.map((q) => (
                    <tr key={q.errorId}>
                      <td className="px-4 py-3 font-mono font-medium text-[#0F172A] whitespace-nowrap">{q.errorId}</td>
                      <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">{q.recordId}</td>
                      <td className="px-4 py-3 text-[#0F172A] whitespace-nowrap">{q.category}</td>
                      <td className={`px-4 py-3 whitespace-nowrap ${q.severity === 'Major' ? 'font-semibold text-[#991B1B]' : q.severity === 'Moderate' ? 'font-semibold text-[#92400E]' : 'text-[#475569]'}`}>
                        {q.severity}
                      </td>
                      <td className="px-4 py-3 font-mono text-[#334155] whitespace-nowrap">
                        {q.beforeValue} → {q.afterValue}
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-[#334155]">{q.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {innerTab === 'report_slides' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
              <p className="text-xs font-medium text-[#1D4ED8]">Microsoft Word Narrative Preview</p>
              <h4 className="mt-1 font-display text-xl font-semibold text-[#0F172A]">
                Project {info.number} Report Summary
              </h4>
              <div className="mt-5 space-y-5">
                {info.reportSections.map((sec) => (
                  <div key={sec.heading} className="border-t border-[#E2E8F0] pt-4 first:border-t-0 first:pt-0">
                    <h5 className="font-display text-sm font-semibold text-[#0F172A]">{sec.heading}</h5>
                    <div className="mt-2 space-y-2 text-sm leading-relaxed text-[#475569]">
                      {sec.body.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#0F172A] p-6 text-white">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span className="font-mono">
                    Slide {String(currentSlide.number).padStart(2, '0')} / {info.slides.length}
                  </span>
                  <span>PowerPoint Preview</span>
                </div>
                <div className="mt-6 min-h-[220px]">
                  <h4 className="font-display text-2xl font-bold leading-tight text-white">
                    {currentSlide.title}
                  </h4>
                  <p className="mt-2 text-sm text-[#93C5FD]">{currentSlide.subtitle}</p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#E2E8F0]">
                    {currentSlide.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                    disabled={safeSlideIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => Math.min(info.slides.length - 1, i + 1))}
                    disabled={safeSlideIndex === info.slides.length - 1}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
