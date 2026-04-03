'use client'

import { motion } from 'motion/react'
import { ArrowRight, Award, Users, Shield } from 'lucide-react'

export function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F5F1E8] to-[#EDE6D6] pt-24">
      {/* Decorative circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { size: 'w-96 h-96', pos: 'top-20 right-10', opacity: 0.1, delay: 0 },
          { size: 'w-64 h-64', pos: 'top-40 right-32', opacity: 0.08, delay: 0.2 },
          { size: 'w-80 h-80', pos: 'bottom-20 left-10', opacity: 0.06, delay: 0.4 },
          { size: 'w-52 h-52', pos: 'bottom-40 left-32', opacity: 0.05, delay: 0.6 },
        ].map((circle, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: circle.opacity }}
            transition={{ duration: 1.2 + i * 0.2, delay: circle.delay, ease: 'easeOut' }}
            className={`absolute ${circle.pos} ${circle.size} rounded-full border-4 border-[#E8B44A]`}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl text-[#2C3E2E] mb-6 leading-tight">
              Building Dreams<br />
              <span className="text-[#E8B44A]">Together</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-[#2C3E2E]/80 mb-12 max-w-2xl mx-auto"
          >
            Transform your home with expert loft conversions, extensions, and renovations. Family-owned excellence since 2003.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-[#E8B44A] text-[#2C3E2E] px-8 py-4 rounded-full hover:bg-[#d9a438] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="bg-transparent border-2 border-[#2C3E2E] text-[#2C3E2E] px-8 py-4 rounded-full hover:bg-[#2C3E2E] hover:text-white transition-all hover:scale-105"
            >
              Our Services
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
          >
            {[
              { Icon: Shield, value: '10 Years', label: 'Guarantee' },
              { Icon: Award, value: '5 Stars', label: 'Google Rating' },
              { Icon: Users, value: '40%', label: 'From Referrals' },
            ].map(({ Icon, value, label }) => (
              <div key={label} className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg">
                <Icon className="w-10 h-10 text-[#E8B44A] mx-auto mb-3" />
                <div className="text-3xl text-[#2C3E2E] mb-1">{value}</div>
                <div className="text-sm text-[#2C3E2E]/70">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-[#E8B44A] rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-[#E8B44A] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
