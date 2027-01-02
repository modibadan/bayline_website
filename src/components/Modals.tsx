import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  doc: 'terms' | 'privacy' | null;
  onClose: () => void;
}

export function LegalModal({ doc, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [doc, onClose]);

  if (!doc) return null;

  const isTerms = doc === 'terms';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between gap-4">
          <h2
            id="legal-modal-title"
            className="font-display text-lg font-bold text-gray-900 dark:text-white"
          >
            {isTerms ? 'Terms of Service' : 'Privacy Policy'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto space-y-5 text-sm leading-relaxed">
          {isTerms ? (
            <>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                BayLine South Africa (Pty) Ltd · Polokwane, Johannesburg &amp; Cape Town
              </p>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  1. Bookings &amp; Verification
                </h3>
                <p>
                  BayLine connects riders with verified local drivers operating Hatchback, Sedan, and SUV 6-Seater vehicles. Every trip requires 4-digit PIN verification prior to departure.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  2. Fares &amp; Payments
                </h3>
                <p>
                  Estimated fares are displayed upfront in South African Rand (ZAR). Riders may pay with bank card, Instant EFT, or cash upon completion of the trip.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  3. Safety &amp; Conduct
                </h3>
                <p>
                  Both passengers and drivers agree to follow South African traffic laws and mutual respect guidelines. Misuse of the Emergency Panic Desk may result in account suspension.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  4. Driver Requirements
                </h3>
                <p>
                  Drivers must maintain valid South African Driver’s Licenses, active Professional Driving Permits (PrDP), roadworthy certificates, and current vehicle license disks for all registered Hatchback, Sedan, and SUV 6-Seater vehicles.
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Aligned with the Protection of Personal Information Act (POPIA) · South Africa
              </p>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  1. Information We Process
                </h3>
                <p>
                  We collect only the information needed to match trips safely: name, mobile number, pickup and drop-off coordinates, trip receipts, and — for drivers — identity, PrDP, licensing, and vehicle disk verification records.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  2. Live Location &amp; Trip Sharing
                </h3>
                <p>
                  GPS location is used to dispatch nearby vehicles, calculate accurate routes, support the emergency panic desk, and power live trip sharing links that you choose to send to family or friends. Share links expire automatically when your trip concludes.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  3. Security &amp; Retention
                </h3>
                <p>
                  Driver verification documents are stored with restricted access and encrypted in transit. We do not sell passenger or driver personal information to third-party advertisers.
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-1">
                  4. Your POPIA Rights
                </h3>
                <p>
                  You may request access to, correction of, or deletion of your personal data at any time by contacting our Information Officer at{' '}
                  <a
                    href="mailto:baylinesa.support@gmail.com"
                    className="font-mono text-[#059669] dark:text-[#10B981] hover:underline"
                  >
                    baylinesa.support@gmail.com
                  </a>.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-sm font-semibold text-white cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
