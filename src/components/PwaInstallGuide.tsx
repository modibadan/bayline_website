import { ArrowRight, Globe, MoreVertical, Smartphone } from 'lucide-react';
import { PASSENGER_APP_URL } from '../data/baylineData';

export function PwaInstallGuide() {
  return (
    <section
      id="install-android"
      className="py-20 lg:py-24 bg-gray-50 dark:bg-[#0D1321] border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
              Install on Android
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Add BayLine to your home screen — no app store needed.
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
              Save mobile data and phone storage. BayLine works directly from Chrome as a fast, lightweight Progressive Web App on any Android phone.
            </p>
          </div>
          <a
            href={PASSENGER_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-5 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            Open in Chrome
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div className="h-10 w-10 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                <Globe className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                01
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
              Open BayLine in Chrome
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed flex-1">
              Visit <span className="font-mono text-gray-900 dark:text-white">bayline-passenger.web.app</span> directly in Google Chrome on your Android phone.
            </p>
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/70">
              <a
                href={PASSENGER_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-medium text-[#059669] dark:text-[#10B981] hover:underline"
              >
                bayline-passenger.web.app
              </a>
            </div>
          </article>

          <article className="rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div className="h-10 w-10 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                <MoreVertical className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                02
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
              Tap Chrome Menu (⋮)
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed flex-1">
              Tap the three dots at the top-right corner of Chrome and select <span className="font-semibold text-gray-900 dark:text-white">“Add to Home screen”</span> or <span className="font-semibold text-gray-900 dark:text-white">“Install app”</span>.
            </p>
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/70 font-mono text-xs text-gray-500 dark:text-gray-400">
              ⋮ → Add to Home screen
            </div>
          </article>

          <article className="rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 p-6 flex flex-col">
            <div className="flex items-center justify-between mb-5">
              <div className="h-10 w-10 rounded-lg bg-[#10B981]/12 text-[#059669] dark:text-[#10B981] flex items-center justify-center">
                <Smartphone className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                03
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
              Launch from Home Screen
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 leading-relaxed flex-1">
              Confirm <span className="font-semibold text-gray-900 dark:text-white">“Install”</span> and open BayLine in one tap anytime — full-screen with automatic updates.
            </p>
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/70 font-mono text-xs text-gray-500 dark:text-gray-400">
              Lightweight · Always updated
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
