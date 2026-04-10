import { useState, useRef, useEffect } from 'react'
import ChatMessage, { type Message } from './ChatMessage'
import QuickReplies from './QuickReplies'
import { endpoints } from '../../api/endpoints'

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  role: 'bot',
  text: 'Xin chào! Mình là trợ lý AI chuyên tư vấn giá bất động sản TP.HCM.\nHãy cho mình biết loại nhà bạn muốn ước tính giá nhé! 🏠',
  time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
}

const INITIAL_SUGGESTIONS = ['Căn hộ chung cư', 'Nhà riêng', 'Nhà mặt phố', 'Bán đất']

function makeId() {
  return Math.random().toString(36).slice(2)
}

function nowTime() {
  return new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE])
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [stateComplete, setStateComplete] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return

    const userMsg: Message = {
      id: makeId(),
      role: 'user',
      text: text.trim(),
      time: nowTime(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInputText('')
    setLoading(true)

    try {
      const res = await endpoints.chat(sessionId, text.trim())
      const data = res.data

      setSessionId(data.session_id)
      setStateComplete(data.state_complete)

      const botMsg: Message = {
        id: makeId(),
        role: 'bot',
        text: data.reply,
        time: nowTime(),
        isPrediction: data.is_prediction,
        prediction: data.prediction,
        stateComplete: data.state_complete,
      }
      setMessages((prev) => [...prev, botMsg])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          role: 'bot',
          text: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại.',
          time: nowTime(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  function resetChat() {
    setMessages([WELCOME_MESSAGE])
    setSessionId(null)
    setStateComplete(false)
    setInputText('')
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(inputText)
    }
  }

  // Auto-resize textarea
  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInputText(e.target.value)
    const el = textareaRef.current
    if (el) {
      el.style.height = 'auto'
      el.style.height = Math.min(el.scrollHeight, 80) + 'px'
    }
  }

  const suggestions = stateComplete
    ? []
    : messages.length <= 1
    ? INITIAL_SUGGESTIONS
    : []

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-200 bg-white">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center text-xl">
            🤖
          </div>
          <div>
            <div className="font-semibold text-gray-800 text-sm">Trợ lý BĐS AI</div>
            <div className="text-xs text-green-500">● Đang hoạt động</div>
          </div>
        </div>
        <button onClick={resetChat} className="btn-secondary text-sm">
          Cuộc hội thoại mới
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.map((msg) => (
          <ChatMessage
            key={msg.id}
            message={msg}
            onNewPrediction={() => sendMessage('reset')}
          />
        ))}

        {loading && (
          <div className="flex items-end gap-2">
            <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs flex-shrink-0">
              🤖
            </div>
            <div className="bg-gray-100 rounded-2xl rounded-bl-none px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick replies */}
      <QuickReplies
        suggestions={suggestions}
        onSelect={sendMessage}
        disabled={loading}
      />

      {/* Input */}
      <div className="px-4 py-3 border-t border-gray-200 bg-white">
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            rows={1}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[40px]"
            placeholder={loading ? 'Đang chờ phản hồi...' : 'Nhập tin nhắn... (Enter để gửi)'}
            value={inputText}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage(inputText)}
            disabled={loading || !inputText.trim()}
            className="btn-primary px-4 py-2.5 flex-shrink-0"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  )
}
