import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import {
  ALLOWED_VALUES,
  EDGE_CASE_RULES,
  PROJECT_01_RECORDS,
  QA_ERROR_LOG,
  TAXONOMY_DEFINITIONS,
} from '../data/project01Dataset';
import {
  EXCEL_SHEET_SPECS,
  PRESENTATION_SLIDES,
  REPORT_SECTIONS,
} from '../data/project01Content';
import type {
  ClassificationRecord,
  DifficultyTier,
  LanguageCode,
  SentimentLabel,
} from '../data/project01Types';

type WorkbenchTab =
  | 'dataset'
  | 'guidelines'
  | 'qa_log'
  | 'summary'
  | 'excel_map'
  | 'report_slides';

interface Project01WorkbenchProps {
  onSelectRecord: (record: ClassificationRecord) => void;
}

const SENTIMENT_TEXT_COLOR: Record<SentimentLabel, string> = {
  Positive: 'text-[#166534] font-semibold',
  Negative: 'text-[#991B1B] font-semibold',
  Neutral: 'text-[#334155] font-medium',
  Mixed: 'text-[#92400E] font-semibold',
};

export function Project01Workbench({ onSelectRecord }: Project01WorkbenchProps) {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('dataset');
  const [viewMode, setViewMode] = useState<'annotated' | 'raw'>('annotated');
  const [searchQuery, setSearchQuery] = useState('');
  const [langFilter, setLangFilter] = useState<'ALL' | LanguageCode>('ALL');
  const [sentimentFilter, setSentimentFilter] = useState<'ALL' | SentimentLabel>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | DifficultyTier>('ALL');
  const [slideIndex, setSlideIndex] = useState(0);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECT_01_RECORDS.filter((r) => {
      if (langFilter !== 'ALL' && r.language !== langFilter) return false;
      if (sentimentFilter !== 'ALL' && r.sentiment !== sentimentFilter) return false;
      if (difficultyFilter !== 'ALL' && r.difficulty !== difficultyFilter) return false;
      if (!q) return true;
      return (
        r.id.toLowerCase().includes(q) ||
        r.rawText.toLowerCase().includes(q) ||
        r.topic.toLowerCase().includes(q) ||
        r.intent.toLowerCase().includes(q) ||
        r.annotatorReasoning.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, langFilter, sentimentFilter, difficultyFilter]);

  const distribution = useMemo(() => {
    const total = PROJECT_01_RECORDS.length;
    const bySentiment = ALLOWED_VALUES.sentiment.map((label) => ({
      label,
      count: PROJECT_01_RECORDS.filter((r) => r.sentiment === label).length,
      en: PROJECT_01_RECORDS.filter((r) => r.sentiment === label && r.language === 'EN').length,
      id: PROJECT_01_RECORDS.filter((r) => r.sentiment === label && r.language === 'ID').length,
    }));
    const byTopic = ALLOWED_VALUES.topic.map((label) => ({
      label: label.replace(/_/g, ' '),
      count: PROJECT_01_RECORDS.filter((r) => r.topic === label).length,
    }));
    const byDifficulty = ALLOWED_VALUES.difficulty.map((label) => ({
      label: label.replace(/_/g, ' '),
      count: PROJECT_01_RECORDS.filter((r) => r.difficulty === label).length,
    }));
    const byIntent = ALLOWED_VALUES.intent
      .map((label) => ({
        label: label.replace(/_/g, ' '),
        count: PROJECT_01_RECORDS.filter((r) => r.intent === label).length,
      }))
      .sort((a, b) => b.count - a.count);
    return { total, bySentiment, byTopic, byDifficulty, byIntent };
  }, []);

  const currentSlide = PRESENTATION_SLIDES[slideIndex];

  const tabs: { id: WorkbenchTab; label: string }[] = [
    { id: 'dataset', label: 'Dataset (60)' },
    { id: 'guidelines', label: 'Guidelines' },
    { id: 'qa_log', label: 'QA Error Log (10)' },
    { id: 'summary', label: 'Summary Dashboard' },
    { id: 'excel_map', label: 'Excel Workbook' },
    { id: 'report_slides', label: 'Report & Slides' },
  ];

  const resetFilters = () => {
    setSearchQuery('');
    setLangFilter('ALL');
    setSentimentFilter('ALL');
    setDifficultyFilter('ALL');
  };

  return (
    <section id="project-01" className="mx-auto max-w-[1280px] px-6 py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">
            Project 01 · Completed Independent Practice Module
          </p>
          <h2 className="balance-text mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
            Bilingual Text Classification (EN / ID)
          </h2>
          <p className="mt-2 max-w-[66ch] text-sm leading-relaxed text-[#475569]">
            Inspect all 60 synthetic records, taxonomy definitions, edge-case tie-breaking rules,
            secondary QA audit revisions, Excel formula architecture, report narrative, and slides.
          </p>
        </div>
        <div className="text-xs text-[#64748B] whitespace-nowrap shrink-0">
          Synthetic dataset · Zero real personal data
        </div>
      </div>

      {/* Primary Interactive Tabs */}
      <div className="mt-6 flex items-center gap-1 overflow-x-auto border-b border-[#E2E8F0] pb-px">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-[#1D4ED8] text-[#1D4ED8]'
                  : 'border-transparent text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'dataset' && (
          <div className="rounded-xl border border-[#E2E8F0] bg-white">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-1 flex-wrap items-center gap-3">
                <div className="relative w-full sm:w-64">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search ID, text, intent..."
                    aria-label="Search dataset records"
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                {/* Language segmented control */}
                <div className="inline-flex rounded-lg bg-[#F1F5F9] p-1">
                  {(['ALL', 'EN', 'ID'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLangFilter(lang)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        langFilter === lang
                          ? 'bg-white text-[#0F172A] shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {lang === 'ALL' ? 'All Languages' : lang}
                    </button>
                  ))}
                </div>

                <select
                  value={sentimentFilter}
                  onChange={(e) => setSentimentFilter(e.target.value as 'ALL' | SentimentLabel)}
                  aria-label="Filter by sentiment"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option value="ALL">All Sentiments</option>
                  {ALLOWED_VALUES.sentiment.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <select
                  value={difficultyFilter}
                  onChange={(e) => setDifficultyFilter(e.target.value as 'ALL' | DifficultyTier)}
                  aria-label="Filter by difficulty"
                  className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
                >
                  <option value="ALL">All Difficulties</option>
                  {ALLOWED_VALUES.difficulty.map((d) => (
                    <option key={d} value={d}>
                      {d.replace(/_/g, ' ')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="inline-flex rounded-lg bg-[#F1F5F9] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('annotated')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === 'annotated'
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Annotated
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('raw')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === 'raw'
                        ? 'bg-white text-[#0F172A] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    Raw Data
                  </button>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#64748B] whitespace-nowrap">
                  {filteredRecords.length} of 60
                </span>
              </div>
            </div>

            {/* Table */}
            <div className="data-scroll max-h-[540px] overflow-auto">
              {filteredRecords.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <p className="text-sm font-medium text-[#0F172A]">No matching records found</p>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Adjust your search term or active language, sentiment, or difficulty filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#475569]">
                    {viewMode === 'raw' ? (
                      <tr>
                        <th className="px-4 py-3 whitespace-nowrap">Record ID</th>
                        <th className="px-4 py-3 whitespace-nowrap">Date</th>
                        <th className="px-4 py-3 whitespace-nowrap">Channel</th>
                        <th className="px-4 py-3 whitespace-nowrap">Language</th>
                        <th className="px-4 py-3">Raw Synthetic Text</th>
                      </tr>
                    ) : (
                      <tr>
                        <th className="px-4 py-3 whitespace-nowrap">ID</th>
                        <th className="px-4 py-3 whitespace-nowrap">Language</th>
                        <th className="min-w-[280px] px-4 py-3">Input Text</th>
                        <th className="px-4 py-3 whitespace-nowrap">Sentiment</th>
                        <th className="px-4 py-3 whitespace-nowrap">Intent</th>
                        <th className="px-4 py-3 whitespace-nowrap">Topic</th>
                        <th className="px-4 py-3 whitespace-nowrap">Contextual</th>
                        <th className="px-4 py-3 whitespace-nowrap">QC Status</th>
                      </tr>
                    )}
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {filteredRecords.map((rec) => (
                      <tr
                        key={rec.id}
                        onClick={() => onSelectRecord(rec)}
                        className="cursor-pointer transition-colors hover:bg-[#F8FAFC]"
                      >
                        {viewMode === 'raw' ? (
                          <>
                            <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#1D4ED8] whitespace-nowrap">
                              {rec.id}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#64748B] whitespace-nowrap">
                              {rec.receivedDate}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#475569] whitespace-nowrap">
                              {rec.sourceChannel}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs font-medium text-[#0F172A] whitespace-nowrap">
                              {rec.language}
                            </td>
                            <td className="px-4 py-3 text-[13px] leading-snug text-[#0F172A]">
                              {rec.rawText}
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#1D4ED8] whitespace-nowrap">
                              {rec.id}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs font-medium text-[#475569] whitespace-nowrap">
                              {rec.language}
                            </td>
                            <td className="px-4 py-3 text-[13px] leading-snug text-[#0F172A]">
                              <div className="line-clamp-2">{rec.rawText}</div>
                            </td>
                            <td className={`px-4 py-3 text-xs whitespace-nowrap ${SENTIMENT_TEXT_COLOR[rec.sentiment]}`}>
                              {rec.sentiment}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#0F172A] whitespace-nowrap">
                              {rec.intent.replace(/_/g, ' ')}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#475569] whitespace-nowrap">
                              {rec.topic.replace(/_/g, ' ')}
                            </td>
                            <td className="px-4 py-3 text-xs text-[#475569] whitespace-nowrap">
                              {rec.contextual.replace(/_/g, ' ')}
                            </td>
                            <td className="px-4 py-3 text-xs whitespace-nowrap">
                              <span
                                className={
                                  rec.qcStatus === 'Corrected_After_QA'
                                    ? 'font-medium text-[#92400E]'
                                    : rec.qcStatus === 'Escalated_Resolved'
                                      ? 'font-medium text-[#1D4ED8]'
                                      : 'text-[#166534]'
                                }
                              >
                                {rec.qcStatus.replace(/_/g, ' ')}
                              </span>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs text-[#64748B]">
              Click any row to inspect full annotator reasoning, difficulty tier, formula validation, and secondary QA notes.
            </div>
          </div>
        )}

        {activeTab === 'guidelines' && (
          <div className="space-y-10">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
              <div className="border-b border-[#E2E8F0] px-6 py-4">
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  Label Taxonomy &amp; Decision Rules
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Single-source-of-truth definitions powering Excel Data Validation dropdown lists and exact-match audit checks.
                </p>
              </div>
              <div className="data-scroll overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                    <tr>
                      <th className="px-4 py-3 whitespace-nowrap">Dimension</th>
                      <th className="px-4 py-3 whitespace-nowrap">Label</th>
                      <th className="min-w-[200px] px-4 py-3">Definition</th>
                      <th className="min-w-[180px] px-4 py-3">Inclusion Rule</th>
                      <th className="min-w-[180px] px-4 py-3">Exclusion Rule</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {TAXONOMY_DEFINITIONS.map((t) => (
                      <tr key={`${t.dimension}-${t.label}`}>
                        <td className="px-4 py-3 text-[#64748B] whitespace-nowrap">{t.dimension}</td>
                        <td className="px-4 py-3 font-mono font-medium text-[#0F172A] whitespace-nowrap">
                          {t.label}
                        </td>
                        <td className="px-4 py-3 leading-relaxed text-[#334155]">{t.definition}</td>
                        <td className="px-4 py-3 leading-relaxed text-[#334155]">{t.inclusionRule}</td>
                        <td className="px-4 py-3 leading-relaxed text-[#334155]">{t.exclusionRule}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                Edge Cases: Correct vs. Incorrect Annotations
              </h3>
              <div className="mt-4 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white">
                {EDGE_CASE_RULES.map((ec) => (
                  <div key={ec.caseId} className="grid grid-cols-1 gap-4 p-6 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <p className="font-mono text-xs text-[#1D4ED8]">{ec.caseId}</p>
                      <h4 className="mt-1 font-display text-base font-semibold text-[#0F172A]">
                        {ec.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#475569]">{ec.rule}</p>
                    </div>
                    <div className="lg:col-span-8">
                      <p className="text-sm italic text-[#0F172A]">“{ec.exampleText}”</p>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg bg-[#F0FDF4] px-3.5 py-2.5 text-xs">
                          <span className="font-semibold text-[#166534]">Correct: </span>
                          <span className="text-[#14532D]">{ec.correctLabel}</span>
                        </div>
                        <div className="rounded-lg bg-[#FEF2F2] px-3.5 py-2.5 text-xs">
                          <span className="font-semibold text-[#991B1B]">Incorrect: </span>
                          <span className="text-[#7F1D1D]">{ec.incorrectLabel}</span>
                        </div>
                      </div>
                      <p className="mt-2 text-xs text-[#64748B]">Rationale: {ec.rationale}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'qa_log' && (
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            <div className="border-b border-[#E2E8F0] px-6 py-4">
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                Quality Assurance &amp; Error Correction Log
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                10 findings caught during secondary self-QA review and automated Excel validation formulas. All resolved cleanly before export.
              </p>
            </div>
            <div className="data-scroll overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-semibold text-[#475569]">
                  <tr>
                    <th className="px-4 py-3 whitespace-nowrap">Error ID</th>
                    <th className="px-4 py-3 whitespace-nowrap">Record</th>
                    <th className="px-4 py-3 whitespace-nowrap">Classification</th>
                    <th className="px-4 py-3 whitespace-nowrap">Severity</th>
                    <th className="px-4 py-3 whitespace-nowrap">Original → Corrected</th>
                    <th className="px-4 py-3 whitespace-nowrap">Detected By</th>
                    <th className="min-w-[240px] px-4 py-3">Resolution Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {QA_ERROR_LOG.map((entry) => (
                    <tr key={entry.errorId}>
                      <td className="px-4 py-3 font-mono font-medium text-[#0F172A] whitespace-nowrap">
                        {entry.errorId}
                      </td>
                      <td className="px-4 py-3 font-mono text-[#1D4ED8] whitespace-nowrap">
                        {entry.recordId}
                      </td>
                      <td className="px-4 py-3 text-[#0F172A] whitespace-nowrap">{entry.errorType}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={
                            entry.severity === 'Major'
                              ? 'font-semibold text-[#991B1B]'
                              : entry.severity === 'Moderate'
                                ? 'font-semibold text-[#92400E]'
                                : 'text-[#475569]'
                          }
                        >
                          {entry.severity}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-[#334155] whitespace-nowrap">
                        {entry.originalValue} → {entry.correctedValue}
                      </td>
                      <td className="px-4 py-3 text-[#64748B] whitespace-nowrap">{entry.detectedBy}</td>
                      <td className="px-4 py-3 leading-relaxed text-[#334155]">{entry.resolutionNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'summary' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] p-5 text-sm leading-relaxed text-[#1E3A8A]">
              <span className="font-semibold">Methodological Transparency: </span>
              All figures below are computed directly from the 60 synthetic records and 10 QA log
              entries. Because this independent practice project uses one annotator with no external
              ground-truth key, accuracy, precision, recall, F1, and inter-annotator agreement (IAA)
              are intentionally omitted rather than fabricated.
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Sentiment Distribution by Language
                </h3>
                <div className="mt-5 space-y-4">
                  {distribution.bySentiment.map((item) => {
                    const pct = (item.count / distribution.total) * 100;
                    return (
                      <div key={item.label}>
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-medium text-[#0F172A]">{item.label}</span>
                          <span className="font-mono tabular-nums text-[#475569]">
                            {item.count} ({pct.toFixed(1)}%) · EN {item.en} / ID {item.id}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                          <div
                            className="h-full rounded-full bg-[#1D4ED8]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Difficulty Tier Breakdown
                </h3>
                <div className="mt-5 space-y-4">
                  {distribution.byDifficulty.map((item) => {
                    const pct = (item.count / distribution.total) * 100;
                    return (
                      <div key={item.label}>
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-medium text-[#0F172A]">{item.label}</span>
                          <span className="font-mono tabular-nums text-[#475569]">
                            {item.count} records ({pct.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                          <div
                            className="h-full rounded-full bg-[#0F172A]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Intent Distribution (Sorted)
                </h3>
                <div className="mt-5 space-y-3">
                  {distribution.byIntent.map((item) => {
                    const pct = (item.count / distribution.total) * 100;
                    return (
                      <div key={item.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-5 text-[#334155] truncate">{item.label}</span>
                        <div className="col-span-5 h-2 overflow-hidden rounded-full bg-[#F1F5F9]">
                          <div
                            className="h-full rounded-full bg-[#1D4ED8]/85"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="col-span-2 text-right font-mono tabular-nums text-[#0F172A]">
                          {item.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Topic Coverage Across Domains
                </h3>
                <div className="mt-5 space-y-3">
                  {distribution.byTopic.map((item) => {
                    const pct = (item.count / distribution.total) * 100;
                    return (
                      <div key={item.label} className="grid grid-cols-12 items-center gap-3 text-xs">
                        <span className="col-span-5 text-[#334155] truncate">{item.label}</span>
                        <div className="col-span-5 h-2 overflow-hidden rounded-full bg-[#F1F5F9]">
                          <div
                            className="h-full rounded-full bg-[#334155]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="col-span-2 text-right font-mono tabular-nums text-[#0F172A]">
                          {item.count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'excel_map' && (
          <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            <div className="border-b border-[#E2E8F0] px-6 py-4">
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                8-Worksheet Excel Architecture
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Matches the downloadable Project_01_Text_Classification_Portfolio.xlsx workbook exactly.
                Uses universally compatible INDEX/MATCH, IF, COUNTIF, COUNTIFS, IFERROR, Data Validation, and Conditional Formatting.
              </p>
            </div>
            <div className="divide-y divide-[#E2E8F0]">
              {EXCEL_SHEET_SPECS.map((sheet) => (
                <div
                  key={sheet.name}
                  className="grid grid-cols-1 items-center gap-3 px-6 py-4 md:grid-cols-12"
                >
                  <div className="md:col-span-3">
                    <span className="font-mono text-xs text-[#64748B]">{sheet.order}. </span>
                    <span className="font-mono text-sm font-medium text-[#1D4ED8]">{sheet.name}</span>
                  </div>
                  <p className="text-sm text-[#334155] md:col-span-5">{sheet.purpose}</p>
                  <p className="text-xs text-[#64748B] md:col-span-4 md:text-right">
                    {sheet.keyFeatures.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'report_slides' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
              <p className="text-xs font-medium text-[#1D4ED8]">Microsoft Word Narrative Preview</p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#0F172A]">
                Project 01 Final Report
              </h3>
              <div className="mt-5 space-y-5">
                {REPORT_SECTIONS.map((sec) => (
                  <div key={sec.heading} className="border-t border-[#E2E8F0] pt-4 first:border-t-0 first:pt-0">
                    <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                      {sec.heading}
                    </h4>
                    <div className="mt-2 space-y-2 text-sm leading-relaxed text-[#475569]">
                      {sec.body.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-24 rounded-xl border border-[#E2E8F0] bg-[#0F172A] p-6 text-white">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span className="font-mono">
                    Slide {String(currentSlide.number).padStart(2, '0')} / {PRESENTATION_SLIDES.length}
                  </span>
                  <span>PowerPoint Preview</span>
                </div>
                <div className="mt-6 min-h-[250px]">
                  <h3 className="font-display text-2xl font-bold leading-tight text-white">
                    {currentSlide.title}
                  </h3>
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
                    disabled={slideIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10 disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((i) => Math.min(PRESENTATION_SLIDES.length - 1, i + 1))
                    }
                    disabled={slideIndex === PRESENTATION_SLIDES.length - 1}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10 disabled:opacity-40 cursor-pointer"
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
    </section>
  );
}
