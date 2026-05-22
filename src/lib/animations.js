// Shared Framer Motion variants for the AEI Awards website.
// All whileInView usage should pair with viewport={{ once: true, margin: '-80px' }}.

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export const slideLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export const slideRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

// Wrap lists of cards or items — pairs with fadeUp/scaleIn on children
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

// Animated gold underline for section titles
export const goldLine = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, delay: 0.3, ease: 'easeOut' } },
}

// Card hover lift — elevation only, no color change (brand rule)
export const cardHover = { y: -8, boxShadow: '0 24px 48px rgba(0,0,0,0.22)' }
export const cardHoverTransition = { type: 'spring', stiffness: 280, damping: 20 }
