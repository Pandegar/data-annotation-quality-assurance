import { ArrowDownRight } from 'lucide-react';
import { PROJECT_01_RECORDS, QA_ERROR_LOG } from '../data/project01Dataset';
import { PROJECT_02_NER_RECORDS } from '../data/project02Ner';
import { PROJECT_03_EVAL_RECORDS } from '../data/project03AiEval';
import { PROJECT_04_QA_RECORDS } from '../data/project04Qa';
import { PROJECT_05_FACT_RECORDS } from '../data/project05FactCheck';
import { PROJECT_06_INDO_RECORDS } from '../data/project06IndoNlp';

export function HeroSection() {
  const totalAcrossSix =
    PROJECT_01_RECORDS.length +
    PROJECT_02_NER_RECORDS.length +
    PROJECT_03_EVAL_RECORDS.length +
    PROJECT_04_QA_RECORDS.length +
    PROJECT_05_FACT_RECORDS.length +
    PROJECT_06_INDO_RECORDS.length;

  const totalQaRevisions =
    QA_ERROR_LOG.length +
    5 + // Project 02
    2 + // Project 03
    25 + // Project 04 defects caught & resolved
    1 + // Project 05
    2; // Project 06

  return (
    <section id="overview" className="mx-auto max-w-[1280px] px-6 pb-14 pt-12 lg:pt-16">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
            Pandegar Auda · 2 Years Experience · English &amp; Indonesian
          </p>
          <h1 className="balance-text mt-4 font-display text-[clamp(2.2rem,3.8vw,3.45rem)] font-bold leading-[1.1] tracking-tight text-[#0F172A]">
            AI Data Annotation &amp; Quality Assurance Portfolio
          </h1>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#475569]">
            Built on 2 years of hands on AI data annotation, text evaluation, and quality assurance
            experience. All six portfolio projects are completed end to end using Microsoft Excel,
            Word, and PowerPoint with real downloadable Office deliverables and zero fabricated
            accuracy scores.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#64748B]">
            <span>Text Classification</span>
            <span aria-hidden="true">·</span>
            <span>NER</span>
            <span aria-hidden="true">·</span>
            <span>AI Response Evaluation</span>
            <span aria-hidden="true">·</span>
            <span>Data QA</span>
            <span aria-hidden="true">·</span>
            <span>Fact Checking</span>
            <span aria-hidden="true">·</span>
            <span>Indonesian NLP</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] whitespace-nowrap shrink-0"
            >
              <span>Explore All 6 Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:pandegarauda@yahoo.com"
              className="text-sm font-medium text-[#1D4ED8] underline-offset-4 transition-colors hover:text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
            >
              pandegarauda@yahoo.com
            </a>
            <a
              href="https://www.linkedin.com/in/pandegar-auda-474a75365"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#0F172A] hover:underline whitespace-nowrap shrink-0"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0]">
            <img
              src="/src/assets/images/hero_annotation_desk_1798247629148.jpg"
              alt="Minimalist data operations desk with printed annotation guidelines, laptop, and fine-liner pen in natural daylight"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover lg:h-full"
            />
          </div>
        </div>
      </div>

      {/* Full-width quantitative summary row derived directly across all 6 projects */}
      <div className="mt-12 grid grid-cols-2 border-y border-[#E2E8F0] bg-white lg:grid-cols-4">
        <div className="border-b border-r border-[#E2E8F0] px-6 py-5 lg:border-b-0">
          <p className="text-xs font-medium text-[#64748B]">Experience</p>
          <p className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-[#0F172A]">
            2 years
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Annotation, evaluation &amp; QA</p>
        </div>
        <div className="border-b border-[#E2E8F0] px-6 py-5 lg:border-b-0 lg:border-r">
          <p className="text-xs font-medium text-[#64748B]">Completed Projects</p>
          <p className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-[#0F172A]">
            6 / 6 done
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Excel, Word &amp; PowerPoint included</p>
        </div>
        <div className="border-r border-[#E2E8F0] px-6 py-5">
          <p className="text-xs font-medium text-[#64748B]">Total Portfolio Records</p>
          <p className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-[#0F172A]">
            {totalAcrossSix} items
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Synthetic EN &amp; ID datasets</p>
        </div>
        <div className="px-6 py-5">
          <p className="text-xs font-medium text-[#64748B]">QA Items Resolved</p>
          <p className="mt-1.5 font-mono text-2xl font-medium tabular-nums text-[#0F172A]">
            {totalQaRevisions} logged
          </p>
          <p className="mt-1 text-xs text-[#64748B]">Full audit &amp; remediation trails</p>
        </div>
      </div>

      {/* Candidate competencies strip */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A]">2 Years Hands On Experience</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Practical background across AI data annotation, text classification, response
            evaluation, search quality checking, data quality assurance, and native Indonesian
            language nuance.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A]">Standard Tool Stack</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Microsoft Excel (Tables, Data Validation, Conditional Formatting, COUNTIFS, IF/IFS,
            INDEX/MATCH, IFERROR, PivotTables), Word, PowerPoint, Google Sheets &amp; Docs.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#0F172A]">Transparency Standard</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            All six showcase datasets are synthetic independent practice projects containing zero
            confidential client records and no fabricated accuracy, F1, or IAA percentages.
          </p>
        </div>
      </div>
    </section>
  );
}
