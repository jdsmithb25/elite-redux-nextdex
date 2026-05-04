import { RefreshCw, Download, Upload, CheckCircle2, Terminal, Smartphone, AlertCircle } from "lucide-react";

export function UpdateInstructions() {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <RefreshCw className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Update Game Data</h1>
            <p className="text-blue-100 mt-1 text-sm sm:text-base">How to update when a new Elite Redux version is released</p>
          </div>
        </div>
      </div>

      {/* Current Version */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-400 p-4 rounded-lg">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-blue-900 dark:text-blue-300">Current Version</h3>
            <p className="text-blue-800 dark:text-blue-200 text-sm mt-1">
              This Pokédex is configured with <strong>Elite Redux v2.65 beta</strong> data
            </p>
          </div>
        </div>
      </div>

      {/* Quick Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg border-2 border-green-500">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">📋 Quick Summary</h2>
        <div className="space-y-2 text-sm sm:text-base">
          <div className="flex items-start gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">1.</span>
            <span className="text-gray-700 dark:text-gray-300">Run <code className="bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded">pnpm run load-data</code> locally</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">2.</span>
            <span className="text-gray-700 dark:text-gray-300">Commit changes with Git</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">3.</span>
            <span className="text-gray-700 dark:text-gray-300">Push to GitHub</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">4.</span>
            <span className="text-gray-700 dark:text-gray-300">Vercel auto-deploys (wait 2-3 min)</span>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-green-600 dark:text-green-400 font-bold">5.</span>
            <span className="text-gray-700 dark:text-gray-300">Reload app on your phone</span>
          </div>
        </div>
      </div>

      {/* Step 1: Update Data Locally */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <Download className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Step 1: Update Data Locally</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Download latest Elite Redux data</p>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
          <p className="text-gray-700 dark:text-gray-300"># Open terminal in project folder</p>
          <p className="text-blue-600 dark:text-blue-400">cd /path/to/elite-redux-nextdex</p>

          <p className="text-gray-700 dark:text-gray-300 mt-4"># Download and extract latest data</p>
          <p className="text-green-600 dark:text-green-400">pnpm run load-data</p>

          <p className="text-gray-700 dark:text-gray-300 mt-4"># This will download from:</p>
          <p className="text-purple-600 dark:text-purple-400 break-all"># https://github.com/ForwardFeed/ER-nextdex</p>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mt-4">
          <p className="text-sm text-blue-900 dark:text-blue-300">
            <strong>What gets updated:</strong> Pokémon, Abilities, Moves, Trainers
          </p>
        </div>
      </div>

      {/* Step 2: Commit Changes */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <Terminal className="w-6 h-6 text-purple-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Step 2: Commit Changes</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Save changes with Git</p>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
          <p className="text-gray-700 dark:text-gray-300"># Check what changed</p>
          <p className="text-blue-600 dark:text-blue-400">git status</p>

          <p className="text-gray-700 dark:text-gray-300 mt-4"># Add all changes</p>
          <p className="text-green-600 dark:text-green-400">git add .</p>

          <p className="text-gray-700 dark:text-gray-300 mt-4"># Create commit</p>
          <p className="text-purple-600 dark:text-purple-400">git commit -m "Update to Elite Redux vX.XX"</p>
        </div>
      </div>

      {/* Step 3: Push to GitHub */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <Upload className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Step 3: Push to GitHub</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Upload changes to GitHub</p>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
          <p className="text-gray-700 dark:text-gray-300"># Push to GitHub</p>
          <p className="text-blue-600 dark:text-blue-400">git push origin main</p>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-3 rounded mt-4">
          <p className="text-sm text-amber-900 dark:text-amber-300">
            <strong>Note:</strong> You'll need your GitHub personal access token (starts with <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">ghp_</code>)
          </p>
        </div>
      </div>

      {/* Step 4: Automatic Deploy */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg border-2 border-blue-500">
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Step 4: Vercel Auto-Deploy ✨</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Happens automatically - no action needed!</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🔍</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Vercel detects the push</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Automatically when you push to GitHub</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚙️</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Starts building</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Runs npm install and npm run build</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">⏳</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Wait 2-3 minutes</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">You can watch progress at vercel.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Deploy complete!</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Your app is live with new data</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg mt-4">
          <p className="text-sm text-blue-900 dark:text-blue-300">
            <strong>Monitor progress:</strong> https://vercel.com → Your Project → Deployments
          </p>
        </div>
      </div>

      {/* Step 5: Update on Mobile */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <Smartphone className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Step 5: Update on Mobile</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Get the new data on your phone</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-l-4 border-green-500 pl-4 space-y-2">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">1️⃣ Open your app</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Tap the Elite Redux NextDex icon on your home screen
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">2️⃣ Close completely</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Swipe up from recent apps to force close
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">3️⃣ Open in Chrome</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Go to: https://elite-redux-nextdex.vercel.app
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">4️⃣ Pull down to reload</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Swipe down to refresh the page
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">5️⃣ Update prompt appears</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Tap "Update" or "Reload" when prompted
              </p>
            </div>
          </div>

          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
            <h3 className="font-bold text-green-900 dark:text-green-300 mb-1 text-sm">Automatic updates (after 24-48 hours)</h3>
            <p className="text-xs text-green-800 dark:text-green-200">
              The PWA automatically checks for updates periodically. The steps above force an immediate update.
            </p>
          </div>
        </div>
      </div>

      {/* Change to Specific Version */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <AlertCircle className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Advanced: Specific Version</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Use a specific Elite Redux version instead of latest</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="border-l-4 border-orange-500 pl-4 space-y-2">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">1. Edit download script</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-mono break-all">
                scripts/download-and-extract-all.cjs
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">2. Change DATA_URL line</p>
              <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded text-xs font-mono mt-1 overflow-x-auto">
                <p className="text-gray-700 dark:text-gray-300">const DATA_URL = 'https://...';</p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">3. Available versions:</p>
              <ul className="text-xs space-y-1 mt-1 ml-4">
                <li className="text-gray-700 dark:text-gray-300"><code className="bg-gray-100 dark:bg-gray-900 px-1 rounded">gameDataV2.65beta.json</code> - v2.65 beta (current)</li>
                <li className="text-gray-700 dark:text-gray-300"><code className="bg-gray-100 dark:bg-gray-900 px-1 rounded">gameDataV2.5.json</code> - v2.5</li>
                <li className="text-gray-700 dark:text-gray-300"><code className="bg-gray-100 dark:bg-gray-900 px-1 rounded">gameDataV2.2.json</code> - v2.2</li>
                <li className="text-gray-700 dark:text-gray-300"><code className="bg-gray-100 dark:bg-gray-900 px-1 rounded">gameDataVLatest.json</code> - Latest stable</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">4. Run load-data</p>
              <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded text-xs font-mono mt-1">
                <p className="text-green-600 dark:text-green-400">pnpm run load-data</p>
              </div>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">5. Commit and push</p>
              <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded text-xs font-mono mt-1 space-y-1">
                <p className="text-blue-600 dark:text-blue-400">git add .</p>
                <p className="text-purple-600 dark:text-purple-400">git commit -m "Update to v2.X"</p>
                <p className="text-green-600 dark:text-green-400">git push origin main</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 sm:p-6 border-2 border-purple-400">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">❓ Common Questions</h2>

        <div className="space-y-3">
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">How long does Vercel take to deploy?</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Usually 2-3 minutes after you push to GitHub</p>
          </div>

          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">Do I need to do anything in Vercel manually?</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">No, it detects changes automatically</p>
          </div>

          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">Will users see the update immediately?</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Next time they open/reload the app (or automatically within 24-48hrs)</p>
          </div>

          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">What if the deploy fails?</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">The old version keeps working. Check deployment logs on Vercel</p>
          </div>

          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">Can I test before pushing?</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Yes! Run the dev server locally with <code className="bg-purple-100 dark:bg-purple-900 px-1 rounded">npm run dev</code></p>
          </div>
        </div>
      </div>
    </div>
  );
}
