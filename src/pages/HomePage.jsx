import React, { Suspense } from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/sections/HeroSection'
import CategoriesSection from '../components/sections/CategoriesSection'
import VisionSection from '../components/sections/VisionSection'
import PartnersSection from '../components/sections/PartnersSection'
import NewsSection from '../components/sections/NewsSection'
import ApplySection from '../components/sections/ApplySection'
import ContactSection from '../components/sections/ContactSection'

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <CategoriesSection />
      <VisionSection />
      <PartnersSection />
      <NewsSection />
      <ApplySection />
      <ContactSection />
    </motion.div>
  )
}
