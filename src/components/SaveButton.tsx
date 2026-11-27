type Props = {
  saved: boolean
  onToggle: () => void
  label?: string
}

export function SaveButton({ saved, onToggle, label }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={saved}
      className={`min-h-12 px-4 rounded-full text-[16px] font-medium border transition-colors ${
        saved
          ? 'bg-olive text-cream border-olive'
          : 'bg-transparent text-ink border-ink/20'
      }`}
    >
      {saved ? 'Saved' : (label ?? 'Save')}
    </button>
  )
}
