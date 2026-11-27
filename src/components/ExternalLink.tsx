import type { ReactNode } from 'react'
import type { Platform } from '../types'

const PLATFORM_LABEL: Record<Platform, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  web: 'Website',
  amazon: 'Amazon',
}

export function platformLabel(platform: Platform, fallback?: string) {
  return fallback ?? PLATFORM_LABEL[platform]
}

type Props = {
  href: string
  platform?: Platform
  children: ReactNode
  className?: string
}

export function ExternalLink({ href, children, className = '' }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  )
}
