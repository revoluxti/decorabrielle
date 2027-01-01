import { arquivo } from '../lib/arquivo'

export const FOTOS = Array.from({ length: 11 }, (_, i) => ({
  src: arquivo(`assets/portfolio/festa-${String(i + 1).padStart(2, '0')}.webp`),
  alt: `Decoração de festa ${i + 1}`,
}))
