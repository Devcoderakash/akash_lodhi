import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, X } from 'lucide-react';
import type { CertificationItem } from '../data/portfolio';
import { withBase } from '../lib/base';
import { CertificationMark } from './CertificationArt';

interface CertificationModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificationModal({ certificate, onClose }: CertificationModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certificate) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const root = dialogRef.current;
      if (!root) return;

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 p-3 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            aria-describedby="certificate-modal-description"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[92vh] w-full max-w-[620px] overflow-y-auto overscroll-contain rounded-t-[24px] border border-border bg-background shadow-[0_32px_80px_-32px_rgba(0,0,0,0.4)] sm:rounded-[24px]"
          >
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {certificate.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-accent-text">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={1.8} />
                    {certificate.certificateImageUrl ? 'Verified certificate' : 'Verified credential'}
                  </span>
                </div>

                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate details"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {certificate.certificateImageUrl ? (
                <div className="mt-6 overflow-hidden rounded-[16px] border border-border bg-muted-surface">
                  <img
                    src={withBase(certificate.certificateImageUrl)}
                    alt={`${certificate.title} certificate`}
                    className="max-h-[420px] w-full object-contain bg-white"
                  />
                </div>
              ) : null}

              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                {!certificate.certificateImageUrl ? (
                  <CertificationMark certificate={certificate} size="modal" />
                ) : null}
                <div className="min-w-0">
                  <p className="label">{certificate.issuer}</p>
                  <h2
                    id="certificate-modal-title"
                    className="mt-2 text-balance text-[clamp(1.35rem,3vw,1.75rem)] font-medium leading-tight tracking-[-0.03em]"
                  >
                    {certificate.title}
                  </h2>
                </div>
              </div>

              <p
                id="certificate-modal-description"
                className="mt-6 text-[15px] leading-relaxed text-muted"
              >
                {certificate.description}
              </p>

              <div className="mt-6">
                <p className="label">Skills covered</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-muted-surface px-3 py-1.5 text-[11px] font-medium leading-none text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-border bg-border">
                <div className="bg-background p-4">
                  <p className="label">Issued by</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{certificate.issuer}</p>
                </div>
                <div className="bg-background p-4">
                  <p className="label">Issued</p>
                  <p className="mt-2 text-sm font-medium text-foreground">{certificate.issuedAt}</p>
                </div>
              </div>

              {certificate.credentialId ? (
                <p className="mt-4 font-mono text-[11px] text-muted">
                  Certificate ID: {certificate.credentialId}
                </p>
              ) : null}

              {(certificate.credentialUrl || certificate.certificateImageUrl) ? (
                <div className="mt-7 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {certificate.credentialUrl ? (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary w-full sm:w-auto"
                    >
                      Verify credential
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : certificate.certificateImageUrl ? (
                    <a
                      href={withBase(certificate.certificateImageUrl)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary w-full sm:w-auto"
                    >
                      Open full certificate
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  <p className="font-mono text-[10px] leading-relaxed tracking-[0.04em] text-muted">
                    {certificate.credentialUrl
                      ? 'Opens the official badge on Credly.'
                      : 'Opens the full certificate image in a new tab.'}
                  </p>
                </div>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
