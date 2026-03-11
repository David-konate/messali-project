import type { Metadata } from 'next'
import NotFoundClient from './not-found-client'

export const metadata: Metadata = {
  title: 'Page introuvable — MESSALI',
}

export default function NotFound() {
  return <NotFoundClient />
}
