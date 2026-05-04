import { Smartphone, Download, Info, ExternalLink, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";

export function ApkInstructions() {
  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">Download as APK</h1>
            <p className="text-blue-100 mt-1 text-sm sm:text-base">Install ER Next Dex on your Android device</p>
          </div>
        </div>
      </div>

      {/* Important Alert */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-yellow-900 dark:text-yellow-300">Important</h3>
            <p className="text-yellow-800 dark:text-yellow-200 text-sm mt-1">
              This app works completely offline once installed. No internet connection required to browse Pokémon, abilities, or moves.
            </p>
          </div>
        </div>
      </div>

      {/* Deployed Version Alert */}
      <div className="bg-green-50 dark:bg-green-900/20 border-l-4 border-green-400 p-4 rounded-lg">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-green-900 dark:text-green-300">✅ Already Deployed!</h3>
            <p className="text-green-800 dark:text-green-200 text-sm mt-1">
              This project is deployed to Vercel at: <code className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded font-mono text-xs">https://elite-redux-nextdex.vercel.app</code>
            </p>
            <p className="text-green-800 dark:text-green-200 text-sm mt-2">
              Just open that URL in Chrome on your Android device and install as PWA (Method 1 below)!
            </p>
          </div>
        </div>
      </div>

      {/* Method 1: PWA (Recommended) */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg border-2 border-green-500">
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Method 1: PWA (Recommended) ✨</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Easiest and fastest way to install the app</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-green-900 dark:text-green-300 mb-2">Advantages:</h3>
            <ul className="list-disc list-inside space-y-1 text-green-800 dark:text-green-200 text-sm">
              <li>Instant installation from browser</li>
              <li>Automatic updates</li>
              <li>No external files to download</li>
              <li>Works 100% offline after first load</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 dark:text-white">Installation steps:</h3>

            <div className="border-l-4 border-blue-500 pl-4 space-y-2">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">1️⃣ Open this app in Chrome (Android)</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Visit the app URL in Chrome browser on your Android device
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 dark:text-white">2️⃣ Tap the menu (⋮) in the top right corner</p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 dark:text-white">3️⃣ Select "Install app" or "Add to Home screen"</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  An automatic banner may also appear at the bottom
                </p>
              </div>

              <div>
                <p className="font-semibold text-gray-900 dark:text-white">4️⃣ Confirm installation</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  The app will appear on your home screen like any other application
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Method 2: Capacitor */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <Info className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Method 2: APK with Capacitor</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">For developers who want to create a native APK</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">Requirements:</h3>
            <ul className="list-disc list-inside space-y-1 text-blue-800 dark:text-blue-200 text-sm">
              <li>Node.js installed (v16+)</li>
              <li>Android Studio installed</li>
              <li>JDK 11+ configured</li>
              <li>Basic command line knowledge</li>
            </ul>
          </div>

          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
            <p className="text-gray-700 dark:text-gray-300"># 1. Install Capacitor</p>
            <p className="text-blue-600 dark:text-blue-400">npm install @capacitor/core @capacitor/cli @capacitor/android</p>

            <p className="text-gray-700 dark:text-gray-300 mt-4"># 2. Initialize Capacitor</p>
            <p className="text-blue-600 dark:text-blue-400">npx cap init</p>

            <p className="text-gray-700 dark:text-gray-300 mt-4"># 3. Build the web app</p>
            <p className="text-blue-600 dark:text-blue-400">npm run build</p>

            <p className="text-gray-700 dark:text-gray-300 mt-4"># 4. Add Android platform</p>
            <p className="text-blue-600 dark:text-blue-400">npx cap add android</p>

            <p className="text-gray-700 dark:text-gray-300 mt-4"># 5. Sync files</p>
            <p className="text-blue-600 dark:text-blue-400">npx cap sync</p>

            <p className="text-gray-700 dark:text-gray-300 mt-4"># 6. Open in Android Studio</p>
            <p className="text-blue-600 dark:text-blue-400">npx cap open android</p>

            <p className="text-gray-700 dark:text-gray-300 mt-4"># 7. In Android Studio:</p>
            <p className="text-green-600 dark:text-green-400"># Build → Build Bundle(s) / APK(s) → Build APK(s)</p>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 rounded">
            <p className="font-semibold text-amber-900 dark:text-amber-300">📝 Note:</p>
            <p className="text-amber-800 dark:text-amber-200 text-sm mt-1 break-all">
              Generated APK will be at: <code className="bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded text-xs">android/app/build/outputs/apk/debug/app-debug.apk</code>
            </p>
          </div>
        </div>
      </div>

      {/* Method 3: PWA Builder */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <div className="flex items-start gap-3 mb-4">
          <Download className="w-6 h-6 text-purple-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Method 3: PWA Builder</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">Online tool to convert PWA to APK</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border-l-4 border-purple-500 pl-4 space-y-2">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">1️⃣ Visit PWA Builder</p>
              <a
                href="https://www.pwabuilder.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm mt-1 break-all"
              >
                https://www.pwabuilder.com/ <ExternalLink className="w-4 h-4 flex-shrink-0" />
              </a>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">2️⃣ Enter your app URL</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                The URL where your ER Next Dex is hosted (must be HTTPS)
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">3️⃣ Analyze your app</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                PWA Builder will verify that your app meets the requirements
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 dark:text-white">4️⃣ Download the Android package</p>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                Generate a signed APK ready to install or publish
              </p>
            </div>
          </div>

          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-purple-900 dark:text-purple-300 mb-2">Advantages:</h3>
            <ul className="list-disc list-inside space-y-1 text-purple-800 dark:text-purple-200 text-sm">
              <li>No need to install Android Studio</li>
              <li>Automated and guided process</li>
              <li>Generates signed APK</li>
              <li>Includes automatic optimizations</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Update Game Data */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg border-2 border-orange-500">
        <div className="flex items-start gap-3 mb-4">
          <RefreshCw className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">🔄 Update Game Data</h2>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm sm:text-base">How to update the Pokédex when a new Elite Redux version is released</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-orange-900 dark:text-orange-300 mb-2">📅 Current version:</h3>
            <p className="text-orange-800 dark:text-orange-200 text-sm">
              This Pokédex is configured with <strong>Elite Redux v2.65 beta</strong> data
            </p>
          </div>

          {/* Desktop Update */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 dark:text-white">🖥️ From PC/Laptop:</h3>

            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
              <p className="text-gray-700 dark:text-gray-300"># 1. Open terminal in project folder</p>

              <p className="text-gray-700 dark:text-gray-300 mt-4"># 2. Run data load command</p>
              <p className="text-blue-600 dark:text-blue-400">pnpm run load-data</p>

              <p className="text-gray-700 dark:text-gray-300 mt-4"># 3. Wait for data download</p>
              <p className="text-green-600 dark:text-green-400"># ✅ This will automatically download the latest version from:</p>
              <p className="text-green-600 dark:text-green-400 break-all"># https://github.com/ForwardFeed/ER-nextdex</p>

              <p className="text-gray-700 dark:text-gray-300 mt-4"># 4. Reload the page in your browser</p>
              <p className="text-purple-600 dark:text-purple-400"># New data will load automatically</p>
            </div>
          </div>

          {/* Mobile Update */}
          <div className="space-y-3">
            <h3 className="font-bold text-gray-900 dark:text-white">📱 From Mobile (Android):</h3>

            <div className="border-l-4 border-green-500 pl-4 space-y-2">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Method A: PWA Auto-Update (Recommended)</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  If you installed via PWA (Method 1), the app updates automatically when you open it with internet connection. Just reload the page!
                </p>
              </div>

              <div className="mt-3">
                <p className="font-semibold text-gray-900 dark:text-white">Method B: Re-install APK</p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300 mt-1 ml-2">
                  <li>Wait for app developer to release updated APK</li>
                  <li>Download new APK file to your phone</li>
                  <li>Tap the APK file to install (will update existing app)</li>
                  <li>Open the app to see new data</li>
                </ol>
              </div>

              <div className="mt-3">
                <p className="font-semibold text-gray-900 dark:text-white">Method C: Use Termux (Advanced)</p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300 mt-1 ml-2">
                  <li>Install Termux from F-Droid</li>
                  <li>Install Node.js: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-xs">pkg install nodejs</code></li>
                  <li>Clone your project or navigate to it</li>
                  <li>Run: <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded text-xs">pnpm run load-data</code></li>
                  <li>Rebuild APK or reload PWA</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">ℹ️ What data gets updated?</h3>
            <ul className="list-disc list-inside space-y-1 text-blue-800 dark:text-blue-200 text-sm">
              <li><strong>Pokémon:</strong> New species, forms, mega evolutions, updated stats</li>
              <li><strong>Abilities:</strong> New abilities and innates, updated descriptions</li>
              <li><strong>Moves:</strong> New moves, power/accuracy/effect changes</li>
              <li><strong>Trainers:</strong> Updated teams, new trainers</li>
            </ul>
          </div>

          <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-4 rounded">
            <p className="font-semibold text-amber-900 dark:text-amber-300">⚙️ Change game version:</p>
            <p className="text-amber-800 dark:text-amber-200 text-sm mt-2">
              To use a specific Elite Redux version, edit the file:
            </p>
            <p className="font-mono text-xs bg-amber-100 dark:bg-amber-900 px-2 py-1 rounded mt-2 text-amber-900 dark:text-amber-200 break-all">
              scripts/download-and-extract-all.cjs
            </p>
            <p className="text-amber-800 dark:text-amber-200 text-sm mt-2">
              Change the <code className="bg-amber-100 dark:bg-amber-900 px-1 rounded">DATA_URL</code> line to:
            </p>
            <ul className="list-disc list-inside space-y-1 text-amber-800 dark:text-amber-200 text-xs mt-2 ml-4">
              <li><code>gameDataV2.65beta.json</code> - Beta 2.65 (current)</li>
              <li><code>gameDataV2.5.json</code> - Version 2.5</li>
              <li><code>gameDataV2.2.json</code> - Version 2.2</li>
              <li><code>gameDataVLatest.json</code> - Latest stable</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Offline Functionality */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 sm:p-6 shadow-lg">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">🔌 Offline Functionality</h2>

        <div className="space-y-4">
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-green-900 dark:text-green-300 mb-2">✅ This app is ready to work offline:</h3>
            <ul className="list-disc list-inside space-y-1 text-green-800 dark:text-green-200 text-sm">
              <li>All Pokémon, abilities, moves, and trainer data embedded</li>
              <li>Sprites download once and cache automatically</li>
              <li>Service Worker configured for smart caching</li>
              <li>Search and filters work without connection</li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">💡 First time:</h3>
            <p className="text-blue-800 dark:text-blue-200 text-sm">
              The first time you open the app you need internet to download Pokémon sprites.
              After that, everything works 100% offline.
            </p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-4 sm:p-6 border-2 border-green-400">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">🎯 Recommendations</h2>

        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">For personal use</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Use <strong>Method 1 (PWA)</strong> - Instant and auto-updates
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">To share with friends</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Use <strong>Method 3 (PWA Builder)</strong> - Generate shareable APK
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">To publish on Play Store</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Use <strong>Method 2 (Capacitor)</strong> - Native APK with all features
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Useful Links */}
      <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">🔗 Useful Links</h2>

        <div className="space-y-2">
          <a
            href="https://capacitorjs.com/docs/getting-started"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline text-sm break-all"
          >
            <ExternalLink className="w-4 h-4 flex-shrink-0" />
            Capacitor Documentation
          </a>

          <a
            href="https://www.pwabuilder.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline text-sm break-all"
          >
            <ExternalLink className="w-4 h-4 flex-shrink-0" />
            PWA Builder
          </a>

          <a
            href="https://web.dev/progressive-web-apps/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline text-sm break-all"
          >
            <ExternalLink className="w-4 h-4 flex-shrink-0" />
            Progressive Web Apps Guide
          </a>

          <a
            href="https://github.com/ForwardFeed/ER-nextdex"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline text-sm break-all"
          >
            <ExternalLink className="w-4 h-4 flex-shrink-0" />
            Elite Redux ER-nextdex Repository
          </a>
        </div>
      </div>
    </div>
  );
}
