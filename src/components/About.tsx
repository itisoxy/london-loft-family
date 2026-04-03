'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Heart, Hammer, Users } from 'lucide-react'

const highlights = [
  {
    Icon: Heart,
    title: 'Family-Owned Excellence',
    description: '20+ years of experience creating homes where families thrive',
  },
  {
    Icon: Hammer,
    title: 'No Subcontractors',
    description: 'Full control with our home-grown teams',
  },
  {
    Icon: Users,
    title: 'Client-Focused Approach',
    description: 'Open communication every step of the way',
  },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-20 left-0 w-64 h-64 rounded-full bg-[#E8B44A]/5" />
      <div className="absolute bottom-20 right-0 w-96 h-96 rounded-full bg-[#E8B44A]/5" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-1 bg-[#E8B44A] mx-auto rounded-full mb-4" />
          <h2 className="text-4xl md:text-5xl text-[#2C3E2E] mb-6">Welcome to London Loft Family</h2>
          <p className="text-xl text-[#2C3E2E]/70 max-w-3xl mx-auto">
            At London Loft Family, we are passionate about creating exceptional living spaces that enhance family life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-lg text-[#2C3E2E]/80 mb-6 leading-relaxed">
              With over 20 years of experience in the building industry, we specialise in loft conversions, house
              renovations, and extensions. Our family-owned company is driven by a passion for creating spaces where
              families can thrive and build better relationships.
            </p>
            <p className="text-lg text-[#2C3E2E]/80 mb-6 leading-relaxed">
              We understand that your home is more than just a physical structure; it's a sanctuary where cherished
              memories are made. That's why we care deeply about how you live and are committed to providing a seamless
              and stress-free experience.
            </p>
            <p className="text-lg text-[#2C3E2E]/80 leading-relaxed">
              Our teams are home grown and nurtured by us, so we work together most efficiently and to the highest
              standards of workmanship, ensuring a smooth experience for you and your family.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-[#E8B44A]/20 rounded-full transform translate-x-8 translate-y-8" />
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 border-4 border-[#E8B44A]/20">
              <div className="space-y-6">
                {highlights.map(({ Icon, title, description }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#E8B44A]/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#E8B44A]" />
                    </div>
                    <div>
                      <h3 className="text-xl text-[#2C3E2E] mb-2">{title}</h3>
                      <p className="text-[#2C3E2E]/70">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
