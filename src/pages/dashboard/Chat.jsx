import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const Chat = () => {
  const { user } = useAuth()
  const [selectedChatId, setSelectedChatId] = useState(null)
  const [message, setMessage] = useState('')
  const messagesEndRef = useRef(null)

  const chatRooms = [
    {
      id: 1,
      otherPartyName: 'Sarah Johnson',
      otherPartyRole: 'Tenant',
      propertyAddress: 'Modern Apartment, Madrid',
      lastMessage: 'Thank you for the quick response!',
      lastMessageTime: '2 hours ago',
      unreadCount: 2,
      online: true
    },
    {
      id: 2,
      otherPartyName: 'Mike Chen',
      otherPartyRole: 'Potential Tenant',
      propertyAddress: 'Luxury Penthouse, Barcelona',
      lastMessage: 'Is the apartment still available?',
      lastMessageTime: '5 hours ago',
      unreadCount: 0,
      online: false
    },
    {
      id: 3,
      otherPartyName: 'Emma Rodriguez',
      otherPartyRole: 'Owner',
      propertyAddress: 'Cozy Studio, Valencia',
      lastMessage: 'The maintenance has been scheduled',
      lastMessageTime: '1 day ago',
      unreadCount: 0,
      online: false
    },
    {
      id: 4,
      otherPartyName: 'David Martinez',
      otherPartyRole: 'Property Manager',
      propertyAddress: 'Family House, Seville',
      lastMessage: 'Contract renewal documents attached',
      lastMessageTime: '3 days ago',
      unreadCount: 5,
      online: true
    }
  ]

  const [messages, setMessages] = useState([
    {
      id: 1,
      chatId: 1,
      senderId: 'user1',
      senderName: 'Sarah Johnson',
      message: 'Hi! I\'m interested in viewing the apartment.',
      timestamp: '2025-01-10T10:00:00',
      isCurrentUser: false
    },
    {
      id: 2,
      chatId: 1,
      senderId: 'currentUser',
      senderName: 'You',
      message: 'Hello! I\'d be happy to arrange a viewing. When would be convenient for you?',
      timestamp: '2025-01-10T10:15:00',
      isCurrentUser: true
    },
    {
      id: 3,
      chatId: 1,
      senderId: 'user1',
      senderName: 'Sarah Johnson',
      message: 'Would this Saturday at 2 PM work?',
      timestamp: '2025-01-10T10:20:00',
      isCurrentUser: false
    },
    {
      id: 4,
      chatId: 1,
      senderId: 'currentUser',
      senderName: 'You',
      message: 'Perfect! I\'ll send you the address details. See you Saturday!',
      timestamp: '2025-01-10T10:25:00',
      isCurrentUser: true
    },
    {
      id: 5,
      chatId: 1,
      senderId: 'user1',
      senderName: 'Sarah Johnson',
      message: 'Thank you for the quick response!',
      timestamp: '2025-01-10T10:30:00',
      isCurrentUser: false
    }
  ])

  const selectedChat = chatRooms.find(chat => chat.id === selectedChatId)
  const chatMessages = messages.filter(msg => msg.chatId === selectedChatId)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!message.trim() || !selectedChatId) return

    const newMessage = {
      id: messages.length + 1,
      chatId: selectedChatId,
      senderId: 'currentUser',
      senderName: 'You',
      message: message,
      timestamp: new Date().toISOString(),
      isCurrentUser: true
    }

    setMessages([...messages, newMessage])
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Messages & Communication
          </h1>
          <p className="text-gray-600">
            Chat with tenants, owners, and property managers
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden" style={{ height: 'calc(100vh - 300px)' }}>
          <div className="grid grid-cols-12 h-full">
            {/* Chat List Sidebar */}
            <div className="col-span-12 md:col-span-4 border-r border-gray-200 overflow-y-auto">
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {chatRooms.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => setSelectedChatId(chat.id)}
                    className={`p-4 cursor-pointer transition-colors ${
                      selectedChatId === chat.id
                        ? 'bg-primary-50 border-l-4 border-primary-600'
                        : 'hover:bg-gray-50 border-l-4 border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                            {chat.otherPartyName.charAt(0)}
                          </div>
                          {chat.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{chat.otherPartyName}</h3>
                          <p className="text-xs text-gray-500">{chat.otherPartyRole}</p>
                        </div>
                      </div>
                      {chat.unreadCount > 0 && (
                        <div className="w-6 h-6 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {chat.unreadCount}
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-gray-500">{chat.propertyAddress}</p>
                      <p className="text-xs text-gray-400">{chat.lastMessageTime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Window */}
            <div className="col-span-12 md:col-span-8 flex flex-col h-full">
              {selectedChat ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 bg-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                            {selectedChat.otherPartyName.charAt(0)}
                          </div>
                          {selectedChat.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div>
                          <h2 className="font-bold text-gray-900">{selectedChat.otherPartyName}</h2>
                          <p className="text-sm text-gray-600">{selectedChat.propertyAddress}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="secondary">
                          View Property
                        </Button>
                        <Button size="sm" variant="secondary">
                          View Contract
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.isCurrentUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-xs lg:max-w-md ${msg.isCurrentUser ? 'order-2' : 'order-1'}`}>
                          <div className={`rounded-2xl px-4 py-3 ${
                            msg.isCurrentUser
                              ? 'bg-primary-600 text-white'
                              : 'bg-white text-gray-900 border border-gray-200'
                          }`}>
                            <p className="text-sm">{msg.message}</p>
                          </div>
                          <p className={`text-xs text-gray-500 mt-1 ${msg.isCurrentUser ? 'text-right' : 'text-left'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200 bg-white">
                    <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                      <button
                        type="button"
                        className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                      </button>
                      
                      <input
                        type="text"
                        placeholder="Type your message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                      />
                      
                      <button
                        type="button"
                        className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </button>
                      
                      <Button type="submit" disabled={!message.trim()}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </Button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center bg-gray-50">
                  <div className="text-center">
                    <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Conversation</h3>
                    <p className="text-gray-600">Choose a chat from the list to start messaging</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat
