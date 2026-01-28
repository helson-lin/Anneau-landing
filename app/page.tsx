'use client'

import Image from 'next/image'
import { ArrowDownTrayIcon, CommandLineIcon, RectangleStackIcon, PaintBrushIcon, SpeakerWaveIcon, CursorArrowRaysIcon, ShieldCheckIcon, GlobeAltIcon } from '@heroicons/react/24/outline'
import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })
  const [mouseClicked, setMouseClicked] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { scrollYProgress } = useScroll()
  
  // Parallax effects for the mouse image
  const mouseY = useTransform(scrollYProgress, [0, 1], [0, -150])
  const mouseScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1])

  useEffect(() => {
    setMounted(true)

    // Force video autoplay when mounted
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log('Autoplay prevented:', error)
        // Try playing on user interaction
        const playOnInteraction = () => {
          videoRef.current?.play()
          document.removeEventListener('click', playOnInteraction)
          document.removeEventListener('scroll', playOnInteraction)
        }
        document.addEventListener('click', playOnInteraction)
        document.addEventListener('scroll', playOnInteraction)
      })
    }

    // Intersection Observer for video autoplay when in view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.play().catch(() => {
              // Autoplay blocked, video will play on interaction
            })
          }
        })
      },
      { threshold: 0.5 }
    )

    if (videoRef.current) {
      observer.observe(videoRef.current)
    }

    // Listen for middle mouse button clicks
    const handleMiddleClick = (e: MouseEvent) => {
      // Middle button is button 1 (left=0, middle=1, right=2)
      if (e.button === 1) {
        e.preventDefault()
        setTooltipPosition({ x: e.clientX, y: e.clientY })
        setShowTooltip(true)
        setMouseClicked(true)
        
        // Hide tooltip after 3 seconds
        setTimeout(() => {
          setShowTooltip(false)
        }, 3000)

        // Reset mouse click animation after 300ms
        setTimeout(() => {
          setMouseClicked(false)
        }, 300)
      }
    }

    // Also listen for auxclick event (better for middle/right clicks)
    const handleAuxClick = (e: MouseEvent) => {
      if (e.button === 1) {
        e.preventDefault()
        setTooltipPosition({ x: e.clientX, y: e.clientY })
        setShowTooltip(true)
        setMouseClicked(true)
        
        setTimeout(() => {
          setShowTooltip(false)
        }, 3000)

        setTimeout(() => {
          setMouseClicked(false)
        }, 300)
      }
    }

    // Prevent default middle click behavior (like auto-scroll)
    const preventMiddleClickScroll = (e: MouseEvent) => {
      if (e.button === 1) {
        e.preventDefault()
        return false
      }
    }

    document.addEventListener('mousedown', handleMiddleClick)
    document.addEventListener('auxclick', handleAuxClick)
    document.addEventListener('mousedown', preventMiddleClickScroll)

    return () => {
      document.removeEventListener('mousedown', handleMiddleClick)
      document.removeEventListener('auxclick', handleAuxClick)
      document.removeEventListener('mousedown', preventMiddleClickScroll)
      if (videoRef.current) {
        observer.unobserve(videoRef.current)
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Middle Click Tooltip */}
      {showTooltip && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          style={{
            position: 'fixed',
            left: tooltipPosition.x,
            top: tooltipPosition.y,
            transform: 'translate(-50%, -120%)',
            zIndex: 9999,
          }}
          className="pointer-events-none"
        >
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <CommandLineIcon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg">Quick Switch Active!</h4>
            </div>
            <p className="text-sm text-blue-100 max-w-xs">
              Press <kbd className="px-2 py-1 bg-white/20 rounded text-white font-mono text-xs">⌘~</kbd> to instantly access your running apps with Anneau
            </p>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-purple-600 rotate-45" />
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-glow animation-delay-1000" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="text-center space-y-8">
            {/* App Icon - removed float animation */}
            <div className={`flex justify-center transition-all duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
              <div className="relative w-32 h-32 lg:w-40 lg:h-40">
                <Image
                  src="/anneau-icon.png"
                  alt="Anneau Icon"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>

            {/* Title with fade in and shine effect */}
            <div className={`space-y-4 transition-all duration-1000 ${mounted ? 'animate-fade-in animation-delay-200' : 'opacity-0'}`}>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight">
                <span className="animate-text-shine">
                  Anneau
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-600 max-w-3xl mx-auto font-light">
                A powerful, gesture-centric application switcher and quick launcher for macOS
              </p>
            </div>

            {/* CTA Buttons with staggered animation */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 transition-all duration-1000 ${mounted ? 'animate-fade-in animation-delay-400' : 'opacity-0'}`}>
              <a
                href="https://github.com/helson-lin/Anneau/releases"
                className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 hover:scale-105 transition-all duration-200"
              >
                <ArrowDownTrayIcon className="w-5 h-5" />
                Download for macOS
                <span className="text-xs bg-white/20 px-2 py-1 rounded-full animate-pulse">Free</span>
              </a>
              <a
                href="https://github.com/helson-lin/Anneau"
                className="inline-flex items-center gap-2 text-slate-700 hover:text-blue-600 font-medium transition-all duration-200 hover:gap-3"
              >
                <span>View on GitHub</span>
                <svg className="w-5 h-5 transition-transform group-hover:rotate-12" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
            </div>

            {/* Requirements with fade in */}
            <p className={`text-sm text-slate-500 pt-4 transition-all duration-1000 ${mounted ? 'animate-fade-in animation-delay-600' : 'opacity-0'}`}>
              Requires macOS 11.0 (Big Sur) or later
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className={`text-center mb-16 transition-all duration-1000 ${mounted ? 'animate-fade-in animation-delay-1000' : 'opacity-0'}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need for lightning-fast app switching and management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Feature Cards with staggered animations */}
          {[
            {
              icon: <RectangleStackIcon className="w-6 h-6 text-white" />,
              title: 'Quick Switching',
              description: 'Press ⌘~ to instantly access your running apps. Navigate with Tab, arrows, or mouse.',
              gradient: 'from-blue-500 to-blue-600',
              delay: '200'
            },
            {
              icon: <CommandLineIcon className="w-6 h-6 text-white" />,
              title: 'Custom Shortcuts',
              description: 'Define custom shortcuts for frequently used apps and actions. Total control at your fingertips.',
              gradient: 'from-purple-500 to-purple-600',
              delay: '400'
            },
            {
              icon: <PaintBrushIcon className="w-6 h-6 text-white" />,
              title: 'Customizable UI',
              description: 'Choose from different card sizes and appearance options to match your workflow.',
              gradient: 'from-pink-500 to-pink-600',
              delay: '600'
            },
            {
              icon: <SpeakerWaveIcon className="w-6 h-6 text-white" />,
              title: 'Sound Effects',
              description: 'Optional audio feedback with multiple sound types: Pop, Tink, Glass, Hero, and Funk.',
              gradient: 'from-amber-500 to-amber-600',
              delay: '800'
            },
            {
              icon: <CursorArrowRaysIcon className="w-6 h-6 text-white" />,
              title: 'Mouse Mode',
              description: 'Enable mouse-based navigation with reverse knob control for a different interaction style.',
              gradient: 'from-green-500 to-green-600',
              delay: '1000'
            },
            {
              icon: <ShieldCheckIcon className="w-6 h-6 text-white" />,
              title: 'Privacy First',
              description: 'All data stays on your device. No tracking, no cloud sync, complete privacy.',
              gradient: 'from-cyan-500 to-cyan-600',
              delay: '1200'
            },
            {
              icon: <GlobeAltIcon className="w-6 h-6 text-white" />,
              title: 'Multi-Language',
              description: 'Supports 11 languages: English, Chinese, Japanese, Korean, French, German, Russian, and more.',
              gradient: 'from-indigo-500 to-indigo-600',
              delay: '1400'
            },
            {
              icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
              title: 'Native & Fast',
              description: 'Built with SwiftUI and AppKit for native macOS performance. Lightning-fast app switching.',
              gradient: 'from-orange-500 to-orange-600',
              delay: '1600'
            }
          ].map((feature, index) => (
            <div
              key={index}
              className={`group relative bg-white rounded-2xl p-8 shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-${feature.gradient.split('-')[1]}-500/10 hover:-translate-y-1 transition-all duration-300 border border-slate-100 ${mounted ? `animate-fade-in animation-delay-${feature.delay}` : 'opacity-0'}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Download Section */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className={`relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/25 transition-all duration-1000 hover:shadow-blue-500/40 ${mounted ? 'animate-fade-in-scale animation-delay-1000' : 'opacity-0'}`}>
          {/* Animated decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 animate-pulse-glow" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 animate-pulse-glow animation-delay-1000" />

          <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-in">
              Ready to supercharge your workflow?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto animate-fade-in animation-delay-200">
              Download Anneau now and experience the fastest way to switch apps on macOS
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in animation-delay-400">
              <a
                href="https://github.com/helson-lin/Anneau/releases"
                className="group inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl  transition-all duration-200"
              >
                <ArrowDownTrayIcon className="w-5 h-5" />
                Download Now
              </a>
              <a
                href="https://github.com/helson-lin/Anneau#installation"
                className="inline-flex items-center gap-2 text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition-all duration-200"
              >
                Installation Guide
              </a>
            </div>

            <p className="text-sm text-blue-200 mt-8 animate-fade-in animation-delay-600">
              Free and open source under GPL-3.0 License
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t border-slate-200 bg-white/50 backdrop-blur-sm transition-all duration-1000 ${mounted ? 'animate-fade-in animation-delay-1200' : 'opacity-0'}`}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Anneau</h3>
              <p className="text-sm text-slate-600">
                A powerful app switcher for macOS. Made with ❤️ by{' '}
                <a href="https://github.com/helson-lin" className="text-blue-600 hover:underline transition-all hover:text-blue-700">
                  Helson Lin
                </a>
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a href="https://github.com/helson-lin/Anneau" className="hover:text-blue-600 transition-colors inline-block hover:translate-x-1 transition-transform">
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a href="https://github.com/helson-lin/Anneau/releases" className="hover:text-blue-600 transition-colors inline-block hover:translate-x-1 transition-transform">
                    Releases
                  </a>
                </li>
                <li>
                  <a href="https://github.com/helson-lin/Anneau#usage" className="hover:text-blue-600 transition-colors inline-block hover:translate-x-1 transition-transform">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a href="https://github.com/helson-lin/Anneau/issues" className="hover:text-blue-600 transition-colors inline-block hover:translate-x-1 transition-transform">
                    Report Issues
                  </a>
                </li>
                <li>
                  <a href="https://github.com/helson-lin/Anneau/discussions" className="hover:text-blue-600 transition-colors inline-block hover:translate-x-1 transition-transform">
                    Discussions
                  </a>
                </li>
                <li>
                  <a href="https://github.com/helson-lin/Anneau#contributing" className="hover:text-blue-600 transition-colors inline-block hover:translate-x-1 transition-transform">
                    Contributing
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
            <p className="mt-2">
              © {new Date().getFullYear()} Anneau. Open source under GPL-3.0 License.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
