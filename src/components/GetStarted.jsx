import { useState } from 'react'
import { Terminal, Copy, Check, ChevronRight } from 'lucide-react'

export default function GetStarted() {
  const [copied, setCopied] = useState({})

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
    setCopied({ ...copied, [id]: true })
    setTimeout(() => setCopied({ ...copied, [id]: false }), 2000)
  }

  const commands = {
    step1: 'npm install --save-dev autodocsync',
    step2: 'ollama --version',
    step3: 'ollama pull mistral',
    step4: 'npx autodocsync generate . -o ./docs',
  }

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar Navigation */}
          <aside className="hidden lg:block lg:col-span-2">
            <div className="sticky top-24 space-y-4">
              <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                Getting Started
              </p>
              <ul className="space-y-3">
                {[
                  { id: 'installation', label: 'Installation' },
                  { id: 'next-steps', label: 'Next Steps' },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors flex items-center gap-2 group"
                    >
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-7">
            {/* Hero Section */}
            <div className="mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4">
                Get Started with AutoDoc
              </h2>
              <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Automatically generate comprehensive API documentation from your OpenAPI specifications. Get up and running in just a few minutes.
              </p>
            </div>

            {/* Installation Section */}
            <section id="installation" className="mb-12 scroll-mt-24">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">
                Installation
              </h3>

              {/* Step 1 */}
              <div className="mb-12">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">1</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                      Install via NPM
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                      Inside your Express project root, install AutoDocSync as a development dependency.
                    </p>

                    {/* Code Block */}
                    <div className="bg-zinc-900 dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 dark:border-zinc-700">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700 dark:border-zinc-600 bg-zinc-800 dark:bg-zinc-700">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Terminal className="w-4 h-4" />
                          <span className="text-xs font-medium">bash</span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(commands.step1, 'step1')}
                          className="p-1 hover:bg-zinc-700 dark:hover:bg-zinc-600 rounded transition-colors"
                          title="Copy command"
                        >
                          {copied.step1 ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-zinc-400 hover:text-zinc-200" />
                          )}
                        </button>
                      </div>
                      <div className="p-4 font-mono text-sm text-lime-400 dark:text-lime-300 overflow-x-auto">
                        <span className="text-zinc-400">$ </span>
                        {commands.step1}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="mb-12">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">2</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                      Install Ollama
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                      AutoDocSync uses a locally running Ollama instance to generate AI-powered descriptions.
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                      Download and install Ollama from the official site: <a href="https://ollama.com" target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 hover:underline">https://ollama.com</a>
                    </p>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                      Once installed, verify it is running:
                    </p>

                    {/* Code Block */}
                    <div className="bg-zinc-900 dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 dark:border-zinc-700">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700 dark:border-zinc-600 bg-zinc-800 dark:bg-zinc-700">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Terminal className="w-4 h-4" />
                          <span className="text-xs font-medium">bash</span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(commands.step2, 'step2')}
                          className="p-1 hover:bg-zinc-700 dark:hover:bg-zinc-600 rounded transition-colors"
                          title="Copy command"
                        >
                          {copied.step2 ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-zinc-400 hover:text-zinc-200" />
                          )}
                        </button>
                      </div>
                      <div className="p-4 font-mono text-sm text-lime-400 dark:text-lime-300 overflow-x-auto">
                        <span className="text-zinc-400">$ </span>
                        {commands.step2}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="mb-12">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">3</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                      Pull the Mistral Model
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                      AutoDocSync uses the Mistral model for description generation. Pull it with:
                    </p>

                    {/* Code Block */}
                    <div className="bg-zinc-900 dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 dark:border-zinc-700">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700 dark:border-zinc-600 bg-zinc-800 dark:bg-zinc-700">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Terminal className="w-4 h-4" />
                          <span className="text-xs font-medium">bash</span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(commands.step3, 'step3')}
                          className="p-1 hover:bg-zinc-700 dark:hover:bg-zinc-600 rounded transition-colors"
                          title="Copy command"
                        >
                          {copied.step3 ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-zinc-400 hover:text-zinc-200" />
                          )}
                        </button>
                      </div>
                      <div className="p-4 font-mono text-sm text-lime-400 dark:text-lime-300 overflow-x-auto">
                        <span className="text-zinc-400">$ </span>
                        {commands.step3}
                      </div>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-4">
                      This is a one-time download. Once pulled, the model is cached locally and reused across all future runs.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="mb-12">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center">
                    <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">4</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                      Generate Your Documentation
                    </h4>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4">
                      With everything set up, run this command from your Express project root:
                    </p>

                    <div className="bg-zinc-900 dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 dark:border-zinc-700">
                      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-700 dark:border-zinc-600 bg-zinc-800 dark:bg-zinc-700">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Terminal className="w-4 h-4" />
                          <span className="text-xs font-medium">bash</span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(commands.step4, 'step4')}
                          className="p-1 hover:bg-zinc-700 dark:hover:bg-zinc-600 rounded transition-colors"
                          title="Copy command"
                        >
                          {copied.step4 ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4 text-zinc-400 hover:text-zinc-200" />
                          )}
                        </button>
                      </div>
                      <div className="p-4 font-mono text-sm text-lime-400 dark:text-lime-300 overflow-x-auto">
                        <span className="text-zinc-400">$ </span>
                        {commands.step4}
                      </div>
                    </div>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-4">
                      This scans your project and writes a production-ready openapi.json file to the ./docs directory.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Next Steps */}
            <section id="next-steps" className="mt-16 pt-12 border-t border-zinc-200 dark:border-zinc-800 scroll-mt-24">
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
                What's Next?
              </h3>
              <div className="grid gap-4">
                <a
                  href="#"
                  className="group block p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all"
                >
                  <h4 className="font-semibold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 mb-2 flex items-center gap-2">
                    Read the Documentation
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Learn about configuration options and advanced features.
                  </p>
                </a>
                <a
                  href="#"
                  className="group block p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all"
                >
                  <h4 className="font-semibold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 mb-2 flex items-center gap-2">
                    API Reference
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Explore the complete API documentation and commands.
                  </p>
                </a>
                <a
                  href="#"
                  className="group block p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-all"
                >
                  <h4 className="font-semibold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 mb-2 flex items-center gap-2">
                    View Examples
                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Check out real-world examples and use cases.
                  </p>
                </a>
              </div>
            </section>
          </div>

          {/* Right Sidebar - On This Page */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-4">
              <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                On This Page
              </p>
              <ul className="space-y-3 border-l border-zinc-200 dark:border-zinc-800">
                {[
                  { href: '#installation', label: 'Installation' },
                  { href: '#next-steps', label: 'What\'s Next?' },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(item.href.slice(1))
                      }}
                      className={`text-sm text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 block transition-colors relative ${
                        item.indent ? 'pl-4' : 'pl-3'
                      } py-1 -ml-3 border-l border-transparent hover:border-indigo-600 dark:hover:border-indigo-400`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Quick Links */}
              <div className="pt-8 mt-8 border-t border-zinc-200 dark:border-zinc-800">
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-4">
                  Resources
                </p>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="https://github.com/VibeStack/AutoDocSync"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors flex items-center gap-2"
                    >
                      GitHub Repository
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors flex items-center gap-2"
                    >
                      Chat on Discord
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Mobile TOC */}
      <div className="lg:hidden fixed bottom-6 right-6">
        <button className="w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg flex items-center justify-center transition-colors">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  )
}
