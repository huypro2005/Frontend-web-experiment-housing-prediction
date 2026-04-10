import PredictionCard from './PredictionCard'

export interface Message {
  id: string
  role: 'user' | 'bot'
  text: string
  time: string
  isPrediction?: boolean
  prediction?: { price_per_m2: number; total_price: number } | null
  stateComplete?: boolean
}

interface Props {
  message: Message
  onNewPrediction: () => void
}

export default function ChatMessage({ message, onNewPrediction }: Props) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
          isUser ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
        }`}
      >
        {isUser ? '👤' : '🤖'}
      </div>

      <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        {message.isPrediction && message.prediction ? (
          <PredictionCard
            pricePerM2={message.prediction.price_per_m2}
            totalPrice={message.prediction.total_price}
            onNewPrediction={onNewPrediction}
          />
        ) : null}

        {/* Show reply text even for predictions (it contains explanation) */}
        {message.text && (
          <div
            className={`rounded-2xl px-4 py-2.5 text-sm whitespace-pre-wrap ${
              isUser
                ? 'bg-blue-600 text-white rounded-br-none'
                : 'bg-gray-100 text-gray-800 rounded-bl-none'
            } ${message.isPrediction && message.prediction ? 'mt-2' : ''}`}
          >
            {message.text}
          </div>
        )}

        <span className="text-xs text-gray-400 mt-1 px-1">{message.time}</span>
      </div>
    </div>
  )
}
