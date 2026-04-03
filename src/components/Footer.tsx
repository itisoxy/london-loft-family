'use client'

import Image from 'next/image'
import { Facebook, Instagram, Youtube } from 'lucide-react'

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'testimonials', label: 'Testimonials' },
]

const serviceList = [
  'Loft Conversions',
  'House Extensions',
  'Home Renovations',
  'Kitchen Remodeling',
  'Bathroom Upgrades',
]

const social = [
  { href: 'https://facebook.com', Icon: Facebook, label: 'Facebook' },
  { href: 'https://instagram.com', Icon: Instagram, label: 'Instagram' },
  { href: 'https://youtube.com', Icon: Youtube, label: 'YouTube' },
]

export function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#2C3E2E] text-white py-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 border-4 border-[#E8B44A]/10 rounded-full" />
      <div className="absolute bottom-0 left-0 w-48 h-48 border-4 border-[#E8B44A]/10 rounded-full" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Image src="/logo.png" alt="London Loft Family" width={80} height={64} className="h-16 w-auto mb-4" />
            <p className="text-white/70 mb-4 max-w-md">
              Building dreams together since 2003. Specialising in loft conversions, extensions, and renovations across
              London.
            </p>
            <div className="flex gap-4">
              {social.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#E8B44A] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg mb-4 text-[#E8B44A]">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className="text-white/70 hover:text-[#E8B44A] transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg mb-4 text-[#E8B44A]">Services</h3>
            <ul className="space-y-2 text-white/70">
              {serviceList.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <div>
              <p>© 2024 London Loft Family Ltd. All rights reserved.</p>
              <p className="mt-1">Registered in England. Registration Number 14788910</p>
              <p>1 Whaley Road, Potters Bar, EN6 2RA</p>
            </div>
            <div className="flex gap-6">
              {['Privacy Policy', 'Cookie Policy', 'Terms of Use'].map((link) => (
                <a key={link} href="#" className="hover:text-[#E8B44A] transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
