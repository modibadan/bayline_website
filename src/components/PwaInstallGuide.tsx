import { MoreVertical, PlusSquare, Smartphone } from 'lucide-react';
import { PASSENGER_APP_URL } from '../data/baylineData';

export function PwaInstallGuide() {
  return (
    <section
      id="install-android"
      className="py-20 lg:py-24 bg-gray-50 dark:bg-[#0D1321] border-b border-gray-200 dark:border-gray-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold text-[#059669] dark:text-[#10B981] mb-2">
            Install on Android
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            Add BayLine to your home screen in seconds.
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
            No app store download or large storage required. Install BayLine directly from Chrome on any Android phone for one-tap booking and fast mobile performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          <div className="flex flex-col rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#111827] border-b border-gray-200 dark:border-gray-700 flex items-center justify-center h-44">
              <div className="w-full max-w-[230px] rounded-xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="px-3 py-2.5 flex items-center justify-between gap-2 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex-1 h-6 rounded-full bg-gray-100 dark:bg-[#111827] px-2.5 flex items-center text-[10px] font-mono text-gray-600 dark:text-gray-300 truncate">
                    bayline-passenger.web.app
                  </div>
                  <span className="h-7 w-7 rounded-full bg-[#10B981]/15 text-[#059669] dark:text-[#10B981] flex items-center justify-center shrink-0">
                    <MoreVertical className="h-4 w-4" />
                  </span>
                </div>
                <div className="px-3 py-4 text-center">
                  <p className="font-display text-sm font-extrabold text-[#10B981]">BayLine</p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                    Tap the 3-dot Chrome menu
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 flex-1">
              <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#10B981]">
                01
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mt-1.5">
                Open Chrome &amp; tap the menu icon.
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                Visit{' '}
                <a
                  href={PASSENGER_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#059669] dark:text-[#10B981] hover:underline"
                >
                  bayline-passenger.web.app
                </a>{' '}
                in Google Chrome on your Android phone and tap the three vertical dots in the top-right corner.
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#111827] border-b border-gray-200 dark:border-gray-700 flex items-center justify-center h-44">
              <div className="w-full max-w-[230px] rounded-xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700 shadow-sm p-2 space-y-1">
                <div className="px-3 py-1.5 text-[11px] text-gray-400">New tab</div>
                <div className="px-3 py-1.5 text-[11px] text-gray-400">Share link</div>
                <div className="px-3 py-2 rounded-lg bg-[#10B981]/12 border border-[#10B981]/40 flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#10B981]">
                  <PlusSquare className="h-4 w-4 shrink-0" />
                  <span className="truncate">Add to Home screen</span>
                </div>
                <div className="px-3 py-1.5 text-[11px] text-gray-400">Desktop site</div>
              </div>
            </div>
            <div className="p-6 flex-1">
              <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#10B981]">
                02
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mt-1.5">
                Tap “Add to Home screen”.
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                Scroll down the menu, select <strong className="font-semibold text-gray-800 dark:text-gray-200">Add to Home screen</strong> (or Install app), then confirm when Chrome prompts you.
              </p>
            </div>
          </div>

          <div className="flex flex-col rounded-2xl bg-white dark:bg-[#1F2937] border border-gray-200 dark:border-gray-700/80 overflow-hidden">
            <div className="p-6 bg-gray-100/80 dark:bg-[#111827] border-b border-gray-200 dark:border-gray-700 flex items-center justify-center h-44">
              <div className="w-full max-w-[230px] rounded-xl bg-[#111827] border border-gray-700 shadow-sm p-4 text-center">
                <div className="grid grid-cols-3 gap-3 justify-items-center">
                  <div className="flex flex-col items-center gap-1 opacity-40">
                    <span className="h-10 w-10 rounded-xl bg-gray-700" />
                    <span className="text-[10px] text-gray-400">Phone</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="h-10 w-10 rounded-xl bg-[#10B981] text-white font-display font-extrabold text-sm flex items-center justify-center shadow-md shadow-emerald-950">
                      B
                    </span>
                    <span className="text-[10px] font-semibold text-white">BayLine</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 opacity-40">
                    <span className="h-10 w-10 rounded-xl bg-gray-700" />
                    <span className="text-[10px] text-gray-400">Maps</span>
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-gray-800 inline-flex items-center gap-1.5 text-[11px] text-gray-300">
                  <Smartphone className="h-3.5 w-3.5 text-[#10B981]" />
                  Launches full-screen
                </div>
              </div>
            </div>
            <div className="p-6 flex-1">
              <span className="font-mono text-sm font-semibold text-[#059669] dark:text-[#10B981]">
                03
              </span>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mt-1.5">
                Launch instantly anytime.
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
                Tap the green BayLine icon on your Android home screen to compare Hatchback, Sedan, and SUV 6-Seater fares and track trips in full screen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
