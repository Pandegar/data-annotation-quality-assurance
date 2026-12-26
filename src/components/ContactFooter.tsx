import { Mail, ExternalLink } from 'lucide-react';

export function ContactFooter() {
  return (
    <footer id="contact" className="border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-[1280px] px-6 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
              Pandegar Auda
            </h2>
            <p className="mt-1 text-sm font-medium text-[#1D4ED8]">
              AI Data Annotation &amp; Quality Assurance · 2 Years Experience
            </p>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#475569]">
              Available for remote opportunities in AI Data Annotation, Text Classification, NER, AI
              Response Evaluation, Search Quality Evaluation, Data QA, and Indonesian Language Data
              Operations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Email</p>
              <a
                href="mailto:pandegarauda@yahoo.com"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] underline-offset-4 hover:text-[#1E40AF] hover:underline break-all"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>pandegarauda@yahoo.com</span>
              </a>
            </div>
            <div>
              <p className="text-xs font-medium text-[#64748B]">LinkedIn</p>
              <a
                href="https://www.linkedin.com/in/pandegar-auda-474a75365"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] underline-offset-4 hover:text-[#1E40AF] hover:underline"
              >
                <span>pandegar-auda-474a75365</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <div>
              <p className="text-xs font-medium text-[#64748B]">Working Languages</p>
              <p className="mt-1.5 text-sm font-medium text-[#0F172A]">Indonesian · English</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>
            Annotation Portfolio · Pandegar Auda · 6 Completed Independent Practice Projects (Synthetic Data Only)
          </p>
          <p>Tools: Microsoft Excel · Microsoft Word · Microsoft PowerPoint</p>
        </div>
      </div>
    </footer>
  );
}
