'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Gill',
    location: 'North London',
    rating: 5,
    text: "The fabulous Fredy and his team created the most magical and original loft space for us back in 2003. He fully involved us in all design decisions and talked us through the entire process every evening. In all the years we have known Fredy and his team we have only ever seen a genuine, caring group of people who take their work very seriously and pride themselves on their high quality work.",
  },
  {
    name: 'Rebecca Richards',
    location: 'London',
    rating: 5,
    text: 'Really excellent experience from start to finish. We had a loft extension built and bathroom remodelled. The management team had some great ideas, and communicated clearly about timelines. The build team were very friendly, efficient, considerate and so hard working. We were amazed at how quickly it all happened. Would highly recommend London Loft Family to friends and family.',
  },
  {
    name: 'Max Sizeland',
    location: 'London',
    rating: 5,
    text: "We could not recommend them enough. Fredy and the team are professional, kind, and attentive. We had a brilliant experience and are incredibly happy with our loft. They have done a terrific job.",
  },
  {
    name: 'Pete Sanna',
    location: 'London',
    rating: 5,
    text: "Fredy and the London Loft Family team were incredible, from the beginning of the quoting process to the final completion of work. The work was completed to an incredible high standard and finish. I felt their quote was fair, and I never felt like they were trying to pile on the costs. They've upheld their warranty and never complained about coming back to patch little snagging issues.",
  },
  {
    name: 'Lorna Misra',
    location: 'London',
    rating: 5,
    text: 'Absolutely delighted with our new loft. The builders were polite, professional and helpful. There was clear communication throughout and all completed to given deadlines. Our neighbours also complemented the builders on how clean and respectful they were!',
  },
  {
    name: 'Jones Family',
    location: 'Berkhamstead HP4',
    rating: 5,
    text: "London Loft Family have an incredibly hard working, highly skilled and highly professional team of tradesmen. The attention to detail, openness to ideas and ability to forecast problems in advance was astonishing. The site each day was left spotless and they were extremely self-sufficient. You couldn't ask for any better.",
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-br from-[#F5F1E8] to-[#EDE6D6] relative overflow-hidden">
      <div className="absolute top-10 right-10 w-72 h-72 border-4 border-[#E8B44A]/10 rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 border-4 border-[#E8B44A]/10 rounded-full" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-1 bg-[#E8B44A] mx-auto rounded-full mb-4" />
          <h2 className="text-4xl md:text-5xl text-[#2C3E2E] mb-6">What Our Customers Say</h2>
          <p className="text-xl text-[#2C3E2E]/70 max-w-3xl mx-auto">
            Don't just take our word for it — hear from families we've helped transform their homes
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#E8B44A]/20" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E8B44A] text-[#E8B44A]" />
                ))}
              </div>

              <p className="text-[#2C3E2E]/80 mb-6 leading-relaxed line-clamp-6">"{testimonial.text}"</p>

              <div className="border-t border-[#E8B44A]/20 pt-4">
                <div className="text-[#2C3E2E]">{testimonial.name}</div>
                <div className="text-sm text-[#2C3E2E]/60">{testimonial.location}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
            <Star className="w-5 h-5 fill-[#E8B44A] text-[#E8B44A]" />
            <span className="text-2xl text-[#2C3E2E]">5.0</span>
            <span className="text-[#2C3E2E]/70">on Google (13+ reviews)</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
