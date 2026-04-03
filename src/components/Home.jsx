import { ArrowRight, Zap, Lock, Layers, Code, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()

  const copyCommand = () => {
    navigator.clipboard.writeText('npm install docsync-openapi --save-dev')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-48">
        {/* Background gradient */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 dark:bg-purple-900/20 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-zinc-900 via-indigo-600 to-purple-600 dark:from-white dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Sync Your OpenAPI Docs
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-8">
            Automatically generate comprehensive, production-ready API documentation from your OpenAPI specifications in seconds.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={() => navigate('/get-started')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="https://github.com/VibeStack/AutoDocSync"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-lg transition-colors"
            >
              <Code className="w-4 h-4" />
              View on GitHub
            </a>
          </div>

          {/* Command Block */}
          <div className="inline-block bg-zinc-900 dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 dark:border-zinc-700 shadow-2xl">
            <div className="px-4 py-3 border-b border-zinc-700 dark:border-zinc-600 bg-zinc-800 dark:bg-zinc-700 flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-400">bash</span>
              <button
                onClick={copyCommand}
                className="p-1 hover:bg-zinc-700 rounded transition-colors"
                title="Copy command"
              >
                <svg className="w-4 h-4 text-zinc-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 2a1 1 0 000 2h.01a1 1 0 000-2H8z" />
                  <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 11-2 0V4H4v12a1 1 0 112 0V4z" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-4 font-mono text-sm text-lime-400 dark:text-lime-300">
              <span className="text-zinc-500">$ </span>
              npm install --save-dev autodocsync
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              Redefining API Documentation
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Doc Sync makes documentation generation enjoyable again
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Generate comprehensive API docs in seconds, not hours'
              },
              {
                icon: Lock,
                title: 'TypeScript + JavaScript',
                description: 'Works seamlessly with both TypeScript and JavaScript projects'
              },
              {
                icon: Layers,
                title: 'OpenAPI Powered',
                description: 'Built on the industry-standard OpenAPI specification'
              },
              {
                icon: ChevronRight,
                title: 'Secure Local LLM',
                description: 'Generate descriptions with a local model so your code stays inside your project environment'
              }
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div key={idx} className="p-6 sm:p-8 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg dark:hover:shadow-indigo-900/20 transition-all">
                  <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-900 dark:to-purple-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Start generating docs today
          </h2>
          <p className="text-lg text-indigo-100 mb-8 max-w-2xl mx-auto">
            Get a development environment that can finally keep pace with the speed of your mind. Doc Sync makes API documentation a breeze.
          </p>
          <button
            onClick={() => navigate('/get-started')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white hover:bg-zinc-100 text-indigo-600 font-semibold rounded-lg transition-colors"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Doc Sync</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Guide</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Plugins</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Team</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Releases</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="https://github.com/VibeStack/AutoDocSync" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Twitter</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">License</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
            <p>© 2024 Doc Sync. All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <a href="https://github.com/VibeStack/AutoDocSync" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">GitHub</a>
              <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Discord</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
