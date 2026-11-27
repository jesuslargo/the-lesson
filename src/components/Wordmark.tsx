type Props = {
  light?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'text-[22px] leading-none',
  md: 'text-[28px] leading-none',
  lg: 'text-[44px] leading-none',
}

export function Wordmark({ light = false, size = 'md' }: Props) {
  return (
    <p
      className={`font-serif ${sizes[size]} ${light ? 'text-cream' : 'text-ink'}`}
    >
      The Lesson
    </p>
  )
}
