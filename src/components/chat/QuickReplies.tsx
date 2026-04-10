interface Props {
  suggestions: string[]
  onSelect: (text: string) => void
  disabled?: boolean
}

export default function QuickReplies({ suggestions, onSelect, disabled }: Props) {
  if (suggestions.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2 px-4 py-2">
      {suggestions.map((s) => (
        <button
          key={s}
          onClick={() => onSelect(s)}
          disabled={disabled}
          className="text-xs px-3 py-1.5 rounded-full border border-blue-300 text-blue-700 bg-blue-50 hover:bg-blue-100 transition-colors disabled:opacity-40"
        >
          {s}
        </button>
      ))}
    </div>
  )
}
