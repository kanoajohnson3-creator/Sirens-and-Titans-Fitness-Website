'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'

const coaches = [
  {
    name: 'JACQUES DeVORE',
    role: 'CEO & Owner',
    image: '/Jacques%20headshot.webp',
    credentials: [
      'CSCS',
      'Certified Primal Health Coach',
      'Certified Precision Nutrition Coach',
      'Expert USA Cycling Coach',
      'MBA Pepperdine University',
      'BA Economics UC Davis',
    ],
    bio: [
      'Jacques is a Certified Strength and Conditioning Specialist (CSCS), Certified Primal Health Coach, Certified Precision Nutrition Coach, and licensed as an Expert USA Cycling Coach. He received a Masters in Business Administration from Pepperdine University and a BA in Economics from UC Davis.',
      'Prior to starting Sirens and Titans Fitness of Los Angeles he founded Titan Sports Performance Center in Santa Barbara over 15 years ago. Jacques was also CEO of Vert Centers of Santa Monica, a sports performance rehabilitation center, where he developed strength and conditioning programs and trained many elite athletes before founding Titan Sports.',
      'He has been a competitive athlete his entire life, competing in wrestling in high school and at the University of California Davis. Jacques has also competed in track, cross-country, lacrosse, martial arts tournaments, and full contact kickboxing. In bicycle racing Jacques competes at an expert level on the mountain bike and as a Category 3 road racer.',
      "Jacques coauthored Bicycling's Maximum Overload for Cyclists, a book about the ins and outs of strength and power training for cyclists. He currently holds the unofficial world record for a mile on the Versaclimber.",
    ],
  },
]


export default function Trainers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="team" ref={ref} className="bg-bg-secondary py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="font-body text-[10px] font-medium tracking-[0.3em] text-gold uppercase">
              The Coaching Staff
            </span>
          </motion.div>

          <div className="overflow-hidden">
            {['OUR', 'COACHES.'].map((line, i) => (
              <motion.div
                key={line}
                initial={{ y: '110%' }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.05 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <h2
                  className="font-display text-text-primary leading-[0.9] tracking-[0.03em]"
                  style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
                >
                  {line}
                </h2>
              </motion.div>
            ))}
          </div>

          <p className="font-body text-base text-white text-center max-w-3xl mx-auto mt-4 mb-12">
            All of our coaches are highly trained and educated with a passion and commitment for
            excellence with our clients.
          </p>
        </div>

        {/* Stacked coach bios */}
        <div className="flex flex-col">
          {coaches.map((coach, i) => (
            <CoachCard key={coach.name} coach={coach} i={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CoachCard({
  coach,
  i,
  isInView,
}: {
  coach: (typeof coaches)[0]
  i: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
      className="w-full bg-[#141414] p-8 mb-6 grid grid-cols-1 md:grid-cols-[minmax(0,320px)_1fr] gap-8"
    >
      {/* Left — headshot */}
      <div className="relative w-full aspect-square overflow-hidden">
        <Image
          src={coach.image}
          alt={coach.name}
          fill
          loading="lazy"
          className="object-cover"
        />
      </div>

      {/* Right — bio content */}
      <div>
        <h3
          className="font-display text-text-primary leading-none tracking-[0.05em]"
          style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)' }}
        >
          {coach.name}
        </h3>
        <span className="font-body text-sm font-medium tracking-[0.2em] text-gold uppercase mt-2 block">
          {coach.role}
        </span>

        <div className="flex flex-wrap gap-2 mt-4">
          {coach.credentials.map((credential) => (
            <span
              key={credential}
              className="inline-block rounded-full bg-[#4A7C26]/20 text-[#4A7C26] text-xs px-3 py-1 font-medium font-body"
              style={{ letterSpacing: '0.05em' }}
            >
              {credential}
            </span>
          ))}
        </div>

        <div className="space-y-4 mt-6">
          {coach.bio.map((paragraph, idx) => (
            <p key={idx} className="font-body text-base text-white leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
