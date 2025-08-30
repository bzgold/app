import { useState } from 'react'
import { X, Key, Bot, Eye, EyeOff } from 'lucide-react'

interface ApiKeyModalProps {
  isOpen: boolean
  onClose: () => void
  apiKey: string
  onApiKeyChange: (key: string) => void
  developerMessage: string
  onDeveloperMessageChange: (message: string) => void
}

export default function ApiKeyModal({
  isOpen,
  onClose,
  apiKey,
  onApiKeyChange,
  developerMessage,
  onDeveloperMessageChange
}: ApiKeyModalProps) {
  const [showApiKey, setShowApiKey] = useState(false)
  const [tempApiKey, setTempApiKey] = useState(apiKey)
  const [tempDeveloperMessage, setTempDeveloperMessage] = useState(developerMessage)

  if (!isOpen) return null

  const handleSave = () => {
    onApiKeyChange(tempApiKey)
    onDeveloperMessageChange(tempDeveloperMessage)
    onClose()
  }

  const handleClose = () => {
    setTempApiKey(apiKey)
    setTempDeveloperMessage(developerMessage)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-elevated max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Key className="h-5 w-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-semibold text-neutral-900">Settings</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* API Key Section */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              OpenAI API Key
            </label>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={tempApiKey}
                onChange={(e) => setTempApiKey(e.target.value)}
                placeholder="sk-..."
                className="input-field pr-12"
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p className="text-xs text-neutral-500 mt-1">
              Your API key is stored locally and never sent to our servers
            </p>
          </div>

          {/* Developer Message Section */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              <div className="flex items-center space-x-2">
                <Bot className="h-4 w-4 text-primary-600" />
                <span>AI Assistant Instructions</span>
              </div>
            </label>
            <textarea
              value={tempDeveloperMessage}
              onChange={(e) => setTempDeveloperMessage(e.target.value)}
              placeholder="Describe how the AI should behave..."
              className="input-field resize-none"
              rows={4}
            />
            <p className="text-xs text-neutral-500 mt-1">
              This message tells the AI how to respond to your questions
            </p>
          </div>

          {/* Help Text */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
            <h4 className="text-sm font-medium text-primary-800 mb-2">💡 Getting Started</h4>
            <ul className="text-xs text-primary-700 space-y-1">
              <li>• Get your API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-800">OpenAI Platform</a></li>
              <li>• Customize the AI's behavior with the instructions above</li>
              <li>• Start chatting and see the AI respond in real-time!</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-neutral-200">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 rounded-lg transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn-primary"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
} 