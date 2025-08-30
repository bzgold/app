import { Bot, User, Mountain, Leaf } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
  isDarkMode?: boolean
}

export default function ChatMessage({ message, isDarkMode = false }: ChatMessageProps) {
  const isUser = message.role === 'user'
  const formattedTime = message.timestamp.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  })

  return (
    <div className={`flex items-start space-x-3 animate-slide-up ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isDarkMode
            ? 'bg-dark-700 text-dark-300'
            : 'bg-nature-100 text-nature-600'
        }`}>
          {isDarkMode ? (
            <Mountain className="h-4 w-4" />
          ) : (
            <Leaf className="h-4 w-4" />
          )}
        </div>
      )}
      
      <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-subtle ${
        isUser
          ? isDarkMode
            ? 'bg-nature-river text-white'
            : 'bg-nature-forest text-white'
          : isDarkMode
            ? 'bg-dark-600 text-dark-100'
            : 'bg-white text-nature-800 border border-nature-200'
      }`}>
        <div className="whitespace-pre-wrap break-words">
          {message.content}
        </div>
        <div className={`text-xs mt-2 ${
          isUser
            ? 'text-white/70'
            : isDarkMode
              ? 'text-dark-400'
              : 'text-nature-500'
        }`}>
          {formattedTime}
        </div>
      </div>
      
      {isUser && (
        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isDarkMode
            ? 'bg-nature-sunset'
            : 'bg-nature-earth'
        }`}>
          <User className="h-4 w-4 text-white" />
        </div>
      )}
    </div>
  )
} 