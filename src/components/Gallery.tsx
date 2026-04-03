'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'motion/react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image'

const projects = [
  {
    title: 'Modern Loft Bedroom',
    location: 'North London',
    image: 'https://images.unsplash.com/photo-1715163795448-bcd54440d865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Contemporary Home Office',
    location: 'Walthamstow',
    image: 'https://images.unsplash.com/photo-1633789638543-401909599051?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Bright Kitchen Extension',
    location: 'Islington',
    image: 'https://images.unsplash.com/photo-1706459493387-470d29f6373b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Luxury Bathroom Renovation',
    location: 'Hampstead',
    image: 'https://images.unsplash.com/photo-1758448018619-4cbe2250b9ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Elegant Living Room',
    location: 'Chelsea',
    image: 'https://images.unsplash.com/photo-1638885930125-85350348d266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Victorian House Extension',
    location: 'Clapham',
    image: 'https://images.unsplash.com/photo-1666986201194-f4aab26df21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Modern Staircase Design',
    location: 'Kensington',
    image: 'https://images.unsplash.com/photo-1759774310270-da7eb867790a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Family Dining Space',
    location: 'Richmond',
    image: 'https://images.unsplash.com/photo-1668365011612-c7f87a1173fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
  {
    title: 'Bright Skylight Installation',
    location: 'Wandsworth',
    image: 'https://images.unsplash.com/photo-1681143994206-d4c39e62b4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
  },
]

function PrevArrow({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-[#2C3E2E] hover:text-[#E8B44A] transition-colors"
      aria-label="Previous"
    >
      <ChevronLeft className="w-6 h-6" />
    </button>
  )
}

function NextArrow({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-[#2C3E2E] hover:text-[#E8B44A] transition-colors"
      aria-label="Next"
    >
      <ChevronRight className="w-6 h-6" />
    </button>
  )
}

export function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  }

  return (
    <section id="projects" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#E8B44A]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#E8B44A]/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="w-20 h-1 bg-[#E8B44A] mx-auto rounded-full mb-4" />
          <h2 className="text-4xl md:text-5xl text-[#2C3E2E] mb-6">Our Projects</h2>
          <p className="text-xl text-[#2C3E2E]/70 max-w-3xl mx-auto">
            Explore our portfolio of stunning transformations across London
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative pb-12"
        >
          {isMounted && (
            <Slider {...settings} className="project-gallery">
              {projects.map((project, index) => (
                <div key={index} className="px-3">
                  <div className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C3E2E]/90 via-[#2C3E2E]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-xl mb-1">{project.title}</h3>
                      <p className="text-white/80">{project.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </motion.div>
      </div>

      <style>{`
        .project-gallery .slick-dots { bottom: -10px; }
        .project-gallery .slick-dots li button:before { color: #E8B44A; font-size: 10px; }
        .project-gallery .slick-dots li.slick-active button:before { color: #E8B44A; }
      `}</style>
    </section>
  )
}
