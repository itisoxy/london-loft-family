'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { Phone, Mail, MapPin, Send } from 'lucide-react'

type FormData = {
  name: string
  email: string
  phone: string
  postcode: string
  service: string
  message: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    postcode: '',
    service: 'loft-conversion',
    message: '',
  })
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Something went wrong')
      }

      setStatus('success')
      setFormData({ name: '', email: '', phone: '', postcode: '', service: 'loft-conversion', message: '' })
    } catch (err) {
      setStatus('error')
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white border-2 border-transparent focus:border-[#E8B44A] outline-none transition-colors'

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8B44A]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E8B44A]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-1 bg-[#E8B44A] mx-auto rounded-full mb-4" />
          <h2 className="text-4xl md:text-5xl text-[#2C3E2E] mb-6">Get Your Free Quote</h2>
          <p className="text-xl text-[#2C3E2E]/70 max-w-3xl mx-auto">
            Ready to transform your home? Contact us today for a free consultation and quote
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-[#2C3E2E] to-[#3d5240] rounded-3xl p-8 md:p-12 text-white h-full relative overflow-hidden">
              <div className="absolute top-10 right-10 w-32 h-32 border-4 border-[#E8B44A]/20 rounded-full" />
              <div className="absolute bottom-10 left-10 w-24 h-24 border-4 border-[#E8B44A]/20 rounded-full" />

              <div className="relative z-10">
                <h3 className="text-3xl mb-6">Let's Build Your Dream Together</h3>
                <p className="text-white/80 mb-8 leading-relaxed">
                  With over 20 years of experience and a 10-year guarantee on all work, we're confident we can help
                  bring your vision to life.
                </p>

                <div className="space-y-6">
                  {[
                    {
                      Icon: Phone,
                      label: 'Call Us',
                      content: (
                        <>
                          <a href="tel:02037528521" className="text-lg hover:text-[#E8B44A] transition-colors block">
                            020 3752 8521
                          </a>
                          <a
                            href="https://wa.me/447821224589"
                            className="text-lg hover:text-[#E8B44A] transition-colors block"
                          >
                            078212 24589 (WhatsApp)
                          </a>
                        </>
                      ),
                    },
                    {
                      Icon: Mail,
                      label: 'Email Us',
                      content: (
                        <a
                          href="mailto:info@londonloftfamily.co.uk"
                          className="text-lg hover:text-[#E8B44A] transition-colors break-all"
                        >
                          info@londonloftfamily.co.uk
                        </a>
                      ),
                    },
                    {
                      Icon: MapPin,
                      label: 'Visit Us',
                      content: (
                        <div className="text-lg">
                          1 Whaley Road
                          <br />
                          Potters Bar, EN6 2RA
                        </div>
                      ),
                    },
                  ].map(({ Icon, label, content }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#E8B44A]/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#E8B44A]" />
                      </div>
                      <div>
                        <div className="text-sm text-white/60 mb-1">{label}</div>
                        {content}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/20">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-3xl text-[#E8B44A] mb-1">10</div>
                      <div className="text-sm text-white/70">Year Guarantee</div>
                    </div>
                    <div>
                      <div className="text-3xl text-[#E8B44A] mb-1">20+</div>
                      <div className="text-sm text-white/70">Years Experience</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="bg-[#F5F1E8] rounded-3xl p-8 md:p-12">
              {status === 'success' ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#E8B44A]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-[#E8B44A]" />
                  </div>
                  <h3 className="text-2xl text-[#2C3E2E] mb-2">Message Sent!</h3>
                  <p className="text-[#2C3E2E]/70">
                    Thank you for your enquiry. We'll be in touch soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 text-[#E8B44A] hover:text-[#d9a438] transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="grid gap-6">
                  <div>
                    <label htmlFor="name" className="block text-[#2C3E2E] mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-[#2C3E2E] mb-2">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-[#2C3E2E] mb-2">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="postcode" className="block text-[#2C3E2E] mb-2">Postcode *</label>
                    <input
                      type="text"
                      id="postcode"
                      name="postcode"
                      required
                      value={formData.postcode}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-[#2C3E2E] mb-2">Service Required *</label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="loft-conversion">Loft Conversion</option>
                      <option value="extension">House Extension</option>
                      <option value="renovation">Home Renovation</option>
                      <option value="all">All Services</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[#2C3E2E] mb-2">Tell us about your project</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-600 text-sm">{errorMessage}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="bg-[#E8B44A] text-[#2C3E2E] px-8 py-4 rounded-full hover:bg-[#d9a438] transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {status === 'loading' ? 'Sending…' : 'Send Message'}
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
