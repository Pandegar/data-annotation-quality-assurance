import { Download } from 'lucide-react';

interface HeaderProps {
  onDownloadExcel: () => void;
  downloading: boolean;
}

export function Header({ onDownloadExcel, downloading }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-[#F6F7F9]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#overview"
          className="font-display text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0"
        >
          Annotation Portfolio
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#475569] md:flex">
          <a href="#overview" className="transition-colors hover:text-[#0F172A] whitespace-nowrap shrink-0">
            Overview
          </a>
          <a href="#projects" className="transition-colors hover:text-[#0F172A] whitespace-nowrap shrink-0">
            All 6 Projects
          </a>
          <a href="#deliverables" className="transition-colors hover:text-[#0F172A] whitespace-nowrap shrink-0">
            Deliverables
          </a>
          <a href="#experience" className="transition-colors hover:text-[#0F172A] whitespace-nowrap shrink-0">
            Summary
          </a>
          <a href="#contact" className="transition-colors hover:text-[#0F172A] whitespace-nowrap shrink-0">
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={onDownloadExcel}
          disabled={downloading}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{downloading ? 'Preparing...' : 'Download Excel'}</span>
        </button>
      </div>
    </header>
  );
}
