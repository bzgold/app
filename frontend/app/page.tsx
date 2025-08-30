'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, Settings, Key, Moon, Sun, Mountain, Leaf } from 'lucide-react'
import ChatMessage from '@/components/ChatMessage'
import ApiKeyModal from '@/components/ApiKeyModal'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const [showApiKeyModal, setShowApiKeyModal] = useState(false)
  const [developerMessage, setDeveloperMessage] = useState('You are a helpful AI assistant. Be concise, friendly, and informative.')
  const [isDarkMode, setIsDarkMode] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !apiKey) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          developer_message: developerMessage,
          user_message: inputMessage,
          api_key: apiKey,
          model: 'gpt-4.1-mini'
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No reader available')

      let aiResponse = ''
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = new TextDecoder().decode(value)
        aiResponse += chunk

        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessage.id 
              ? { ...msg, content: aiResponse }
              : msg
          )
        )
      }
    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please check your API key and try again.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${
      isDarkMode 
        ? 'bg-dark-900 text-dark-100' 
        : 'bg-gradient-to-br from-nature-50 via-white to-nature-100'
    }`}>
      {/* Nature Background Elements */}
      {!isDarkMode && (
        <>
          <div className="absolute inset-0 bg-nature-pattern opacity-30"></div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-mountain-silhouette bg-repeat-x opacity-20"></div>
          <div className="absolute top-1/4 left-0 right-0 h-8 bg-river-pattern bg-repeat-x opacity-30 animate-river-flow"></div>
        </>
      )}
      
      {/* Header */}
      <header className={`${
        isDarkMode 
          ? 'bg-dark-800/90 border-dark-700' 
          : 'bg-white/80 border-neutral-200'
      } backdrop-blur-sm border-b sticky top-0 z-10 transition-colors duration-300`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-nature-forest to-nature-earth' 
                  : 'bg-gradient-to-r from-nature-river to-nature-sky'
              }`}>
                {isDarkMode ? (
                  <Mountain className="h-6 w-6 text-white" />
                ) : (
                  <Leaf className="h-6 w-6 text-white" />
                )}
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${
                  isDarkMode 
                    ? 'text-dark-100' 
                    : 'text-nature-forest'
                }`}>
                  {isDarkMode ? '🌙 Nature AI' : '🌲 Nature AI'}
                </h1>
                <p className={`text-sm ${
                  isDarkMode 
                    ? 'text-dark-400' 
                    : 'text-nature-sage'
                }`}>
                  Powered by OpenAI GPT-4.1-mini
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {/* Dark Mode Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-3 rounded-lg transition-all duration-300 ${
                  isDarkMode
                    ? 'bg-nature-sunset text-white hover:bg-nature-sunset/80'
                    : 'bg-nature-forest text-white hover:bg-nature-forest/80'
                }`}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              
              <button
                onClick={() => setShowApiKeyModal(true)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg border transition-colors duration-200 ${
                  isDarkMode
                    ? 'border-dark-600 text-dark-300 hover:bg-dark-700 hover:text-dark-100'
                    : 'border-nature-200 text-nature-700 hover:bg-nature-50 hover:text-nature-800'
                }`}
              >
                <Key className="h-4 w-4" />
                <span>API Key</span>
              </button>
              
              <button
                onClick={() => setShowApiKeyModal(true)}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  isDarkMode
                    ? 'text-dark-400 hover:text-dark-200 hover:bg-dark-700'
                    : 'text-nature-600 hover:text-nature-800 hover:bg-nature-100'
                }`}
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        {/* Messages Container */}
        <div className={`flex-1 rounded-2xl shadow-nature border overflow-hidden transition-all duration-300 ${
          isDarkMode
            ? 'bg-dark-800 border-dark-600 shadow-forest'
            : 'bg-white/90 border-nature-200 shadow-nature'
        }`}>
          <div className="h-full flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center py-12">
                  <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                    isDarkMode
                      ? 'bg-dark-700 text-dark-300'
                      : 'bg-nature-100 text-nature-600'
                  }`}>
                    {isDarkMode ? (
                      <Mountain className="h-8 w-8" />
                    ) : (
                      <Leaf className="h-8 w-8" />
                    )}
                  </div>
                  <h3 className={`text-lg font-semibold mb-2 ${
                    isDarkMode
                      ? 'text-dark-100'
                      : 'text-nature-800'
                  }`}>
                    {isDarkMode ? '🌙 Welcome to Nature AI!' : '🌲 Welcome to Nature AI!'}
                  </h3>
                  <p className={`max-w-md mx-auto ${
                    isDarkMode
                      ? 'text-dark-400'
                      : 'text-nature-600'
                  }`}>
                    Start a conversation by typing a message below. I'm here to help with any questions or tasks you might have.
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <ChatMessage key={message.id} message={message} isDarkMode={isDarkMode} />
                ))
              )}
              {isLoading && (
                <div className="flex items-start space-x-3 animate-fade-in">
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
                  <div className={`rounded-2xl p-4 shadow-subtle ${
                    isDarkMode
                      ? 'bg-dark-600'
                      : 'bg-nature-50'
                  }`}>
                    <div className="flex space-x-1">
                      <div className={`w-2 h-2 rounded-full animate-bounce-gentle ${
                        isDarkMode ? 'bg-dark-400' : 'bg-nature-400'
                      }`}></div>
                      <div className={`w-2 h-2 rounded-full animate-bounce-gentle ${
                        isDarkMode ? 'bg-dark-400' : 'bg-nature-400'
                      }`} style={{ animationDelay: '0.1s' }}></div>
                      <div className={`w-2 h-2 rounded-full animate-bounce-gentle ${
                        isDarkMode ? 'bg-dark-400' : 'bg-nature-400'
                      }`} style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className={`border-t p-4 transition-colors duration-300 ${
              isDarkMode
                ? 'border-dark-600 bg-dark-700'
                : 'border-nature-200 bg-nature-50'
            }`}>
              <div className="flex space-x-3">
                <div className="flex-1">
                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message here..."
                    className={`w-full px-4 py-3 rounded-xl border resize-none transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0 ${
                      isDarkMode
                        ? 'bg-dark-600 border-dark-500 text-dark-100 placeholder-dark-400 focus:ring-nature-river'
                        : 'bg-white border-nature-200 text-nature-800 placeholder-nature-400 focus:ring-nature-forest'
                    }`}
                    rows={1}
                    disabled={isLoading || !apiKey}
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputMessage.trim() || !apiKey}
                  className={`p-3 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isDarkMode
                      ? 'bg-nature-river text-white hover:bg-nature-river/80 disabled:hover:bg-nature-river'
                      : 'bg-nature-forest text-white hover:bg-nature-forest/80 disabled:hover:bg-nature-forest'
                  }`}
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
              {!apiKey && (
                <p className={`text-sm mt-2 text-center ${
                  isDarkMode
                    ? 'text-dark-400'
                    : 'text-nature-500'
                }`}>
                  Please set your OpenAI API key to start chatting
                </p>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* API Key Modal */}
      <ApiKeyModal
        isOpen={showApiKeyModal}
        onClose={() => setShowApiKeyModal(false)}
        apiKey={apiKey}
        onApiKeyChange={setApiKey}
        developerMessage={developerMessage}
        onDeveloperMessageChange={setDeveloperMessage}
      />
    </div>
  )
} 