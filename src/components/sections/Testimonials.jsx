import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { motion } from 'framer-motion'
import { testimonials } from '../../data/siteContent'
import { Star, Quote } from '../../utils/icons'
import { fadeUp, viewportOnce } from '../../utils/motion'
import SectionHeading from '../ui/SectionHeading'

import 'swiper/css'
import 'swiper/css/pagination'

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-ink-900 py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/10 blur-[140px]" />

      <div className="container-px relative">
        <SectionHeading
          light
          eyebrow="Testimonials"
          title="Trusted By Travellers In Manuguru"
          subtitle="Real words from families, professionals and event hosts who ride with us."
        />

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name} className="h-auto">
                <div className="glass-dark flex h-full min-h-[15rem] flex-col rounded-2xl p-6">
                  <Quote className="h-8 w-8 text-royal-light/60" />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-silver-light/90">
                    “{t.quote}”
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {t.name}
                      </p>
                      <p className="text-xs text-silver/70">{t.role}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-royal-light text-royal-light"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  )
}
