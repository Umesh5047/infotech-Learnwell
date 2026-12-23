import { useEffect } from 'react';
import { X, Printer, Copy, Award } from 'lucide-react';
import { CertificateRecord } from '../types';
import { useApp } from '../context/AppContext';

interface CertificateModalProps {
  certificate: CertificateRecord;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const { notify } = useApp();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(certificate.credentialCode);
      notify('Credential ID copied to clipboard.', 'info');
    } catch {
      notify(`Credential ID: ${certificate.credentialCode}`, 'info');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50 print:hidden">
          <h2 id="certificate-dialog-title" className="text-sm font-semibold text-slate-900">
            Certificate of Completion
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyId}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              Copy ID
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-700 text-xs font-medium text-white hover:bg-blue-800 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Diploma Canvas */}
        <div id="printable-certificate" className="p-8 sm:p-12 bg-white">
          <div className="border border-slate-300 p-8 sm:p-12 relative text-center">
            <div className="absolute inset-2 border border-slate-200 pointer-events-none" />

            <div className="relative flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center mb-5">
                <Award className="w-6 h-6" aria-hidden="true" />
              </div>

              <p className="font-display text-sm font-bold tracking-widest uppercase text-slate-500 mb-1">
                Learnwell Education
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-6">
                Certificate of Completion
              </h3>

              <p className="text-sm text-slate-600 mb-2">This certifies that</p>
              <p className="font-display text-2xl sm:text-4xl font-bold text-blue-700 mb-3">
                {certificate.studentName}
              </p>
              <p className="text-sm text-slate-600 max-w-lg mb-5">
                has successfully completed all required coursework and passed the final assessment for
              </p>

              <p className="font-display text-xl sm:text-2xl font-semibold text-slate-900 max-w-xl mb-3">
                {certificate.courseTitle}
              </p>

              <p className="text-xs text-slate-500 font-mono tabular-nums mb-10">
                Assessment Score: {certificate.score}% · Duration: {certificate.durationLabel}
              </p>

              <div className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-200 text-center">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{certificate.instructorName}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Course Instructor</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{certificate.issuedAt}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Date Issued</p>
                </div>
                <div>
                  <p className="text-xs font-mono tabular-nums font-semibold text-slate-900 pt-0.5">
                    {certificate.credentialCode}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Credential ID</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
