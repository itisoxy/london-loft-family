'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Home, ArrowUpCircle, Palette, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: ArrowUpCircle,
    title: 'Loft Conversions',
    description:
      "Transform your underutilised attic space into a functional and stylish area that meets your family's needs. Whether you desire an additional bedroom, a home office, or a playroom for the kids, we have you covered.",
    features: [
      'L-Shaped Dormer Conversions',
      'Mansard Loft Conversions',
      'Hip to Gable Conversions',
      'Velux Loft Conversions',
    ],
  },
  {
    icon: Home,
    title: 'House Extensions',
    description:
      "We understand the importance of seamless integration with your home's existing architecture. Our team works closely with you to design and construct extensions that blend perfectly with the overall aesthetic.",
    features: [
      'Side Return Extensions',
      'Rear Extensions',
      'Wrap-Around Extensions',
      'Two-Storey Extensions',
    ],
  },
  {
    icon: Palette,
    title: 'Home Renovations',
    description:
      'Our home renovation services breathe new life into your existing spaces. From kitchen and bathroom upgrades to complete interior remodelling, we bring fresh ideas and innovative designs to every project.',
    features: [
      'Kitchen Remodeling',
      'Bathroom Upgrades',
      'Interior Design',
      'Complete Refurbishments',
    ],
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-[#F5F1E8] to-[#EDE6D6] relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-64 h-64 border-4 border-[#E8B44A]/10 rounded-full" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 border-4 border-[#E8B44A]/10 rounded-full" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-1 bg-[#E8B44A] mx-auto rounded-full mb-4" />
          <h2 className="text-4xl md:text-5xl text-[#2C3E2E] mb-6">What We Do</h2>
          <p className="text-xl text-[#2C3E2E]/70 max-w-3xl mx-auto">
            Our core values are collaboration, trust and focus. We enjoy our work, the process and most importantly the
            end result.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-shadow group relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#E8B44A]/5 rounded-full group-hover:scale-150 transition-transform duration-500" />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-full bg-[#E8B44A]/20 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-[#E8B44A]" />
                  </div>

                  <h3 className="text-2xl text-[#2C3E2E] mb-4">{service.title}</h3>

                  <p className="text-[#2C3E2E]/70 mb-6 leading-relaxed">{service.description}</p>

                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-[#2C3E2E]/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#E8B44A]" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button className="text-[#E8B44A] hover:text-[#d9a438] flex items-center gap-2 group/btn">
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
