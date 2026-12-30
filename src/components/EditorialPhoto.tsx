'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useMotionPreference } from './motionPreference'

export type Photo = {
  src: string
  alt: string
}

type EditorialPhotoProps = {
  photo: Photo
  variant: 'about' | 'service' | 'bento'
  children?: ReactNode
  eager?: boolean
}

export function EditorialPhoto({ photo, variant, children, eager = false }: EditorialPhotoProps) {
  const reduced = useMotionPreference()

  return (
    <div className={`editorial-photo photo-${variant} ${variant === 'about' ? 'aspect-[4/3]' : variant === 'service' ? 'aspect-video' : ''} ${variant === 'bento' ? '' : 'rounded-xl border border-white/10'}`}>
      <motion.img
        className="photo-image h-full w-full object-cover grayscale-[25%] contrast-[1.1]"
        src={photo.src}
        alt={photo.alt}
        width={1200}
        height={700}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        initial={reduced ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        whileHover={reduced ? undefined : { scale: 1.03 }}
        viewport={{ once: true, amount: .15 }}
        transition={{ duration: .5, ease: 'easeOut' }}
      />
      <div className="photo-mask bg-gradient-to-t from-[#0E1013] via-[#0E1013]/40 to-transparent" aria-hidden="true" />
      {children}
    </div>
  )
}
