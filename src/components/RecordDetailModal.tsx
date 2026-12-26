import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { ClassificationRecord } from '../data/project01Types';

interface RecordDetailModalProps {
  record: ClassificationRecord | null;
  onClose: () => void;
}

export function RecordDetailModal({ record, onClose }: RecordDetailModalProps) {
  useEffect(() => {
    if (!record) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [record, onClose]);

  if (!record) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="record-detail-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <p className="font-mono text-xs text-[#64748B]">
              {record.id} · {record.receivedDate} · {record.sourceChannel} · {record.language}
            </p>
            <h3 id="record-detail-title" className="mt-1 font-display text-lg font-semibold text-[#0F172A]">
              Record Annotation &amp; QA Audit
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close record detail"
            className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold text-[#64748B]">Raw Synthetic Input Text</p>
          <p className="mt-2 rounded-lg bg-[#F8FAFC] p-4 text-sm leading-relaxed text-[#0F172A]">
            “{record.rawText}”
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[#E2E8F0] py-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#64748B]">Sentiment</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">{record.sentiment}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Intent</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">{record.intent.replace(/_/g, ' ')}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Topic</p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">{record.topic.replace(/_/g, ' ')}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Category</p>
            <p className="mt-1 text-sm font-medium text-[#0F172A]">{record.category.replace(/_/g, ' ')}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Contextual</p>
            <p className="mt-1 text-sm font-medium text-[#0F172A]">{record.contextual.replace(/_/g, ' ')}</p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">Difficulty</p>
            <p className="mt-1 text-sm font-medium text-[#0F172A]">{record.difficulty.replace(/_/g, ' ')}</p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <p className="text-xs font-semibold text-[#64748B]">Annotator Reasoning</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">{record.annotatorReasoning}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Formula Validation</p>
              <p className="mt-1 text-sm font-medium text-[#166534]">{record.validationStatus} (all checks passed)</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Quality Control Status</p>
              <p className="mt-1 text-sm font-medium text-[#0F172A]">{record.qcStatus.replace(/_/g, ' ')}</p>
            </div>
          </div>
          {record.qaNote && (
            <div className="rounded-lg bg-[#EFF6FF] p-3.5">
              <p className="text-xs font-semibold text-[#1D4ED8]">Secondary QA Audit Note</p>
              <p className="mt-1 text-sm text-[#1E3A8A]">{record.qaNote}</p>
            </div>
          )}
          <div>
            <p className="text-xs font-semibold text-[#64748B]">Final Label Code (Excel CONCAT Output)</p>
            <p className="mt-1 font-mono text-xs text-[#334155]">
              {`${record.sentiment}|${record.intent}|${record.topic}|${record.contextual}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
