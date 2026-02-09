import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { Send, Users, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

function ChatPage() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const storedMessages = localStorage.getItem('chatMessages');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }

    // Simulate online users
    setOnlineUsers([
      { id: '1', email: 'admin@example.com', name: 'Admin User', online: true },
      { id: '2', email: 'user@example.com', name: 'Regular User', online: true },
    ]);

    toast({
      title: "🚧 Real-time Chat Not Connected",
      description: "Supabase Realtime integration required for live messaging. Using localStorage for demo.",
    });
  }, [toast]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const saveMessages = (updatedMessages) => {
    localStorage.setItem('chatMessages', JSON.stringify(updatedMessages));
    setMessages(updatedMessages);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    
    if (!currentUser?.permissions?.canSendMessages) {
      toast({
        title: "Permission Denied",
        description: "You don't have permission to send messages.",
        variant: "destructive",
      });
      return;
    }

    if (!newMessage.trim()) return;

    const message = {
      id: Date.now().toString(),
      text: newMessage,
      sender: currentUser.email,
      senderName: currentUser.name,
      timestamp: new Date().toISOString(),
    };

    saveMessages([...messages, message]);
    setNewMessage('');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const groupMessagesByDate = () => {
    const grouped = {};
    messages.forEach(message => {
      const date = formatDate(message.timestamp);
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(message);
    });
    return grouped;
  };

  const groupedMessages = groupMessagesByDate();

  return (
    <>
      <Helmet>
        <title>Chat - Family Hub</title>
        <meta name="description" content="Real-time messaging for family communication and collaboration." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Family Chat</h1>
            <p className="text-gray-600 mt-1">Stay connected with your family</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-900">
                    <Users className="h-5 w-5" />
                    Online Users
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {onlineUsers.map(user => (
                      <div key={user.id} className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`}
                            alt={user.name}
                            className="w-10 h-10 rounded-full"
                          />
                          {user.online && (
                            <Circle className="absolute bottom-0 right-0 w-3 h-3 fill-green-500 text-green-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm text-gray-900">{user.name}</div>
                          <div className="text-xs text-gray-500">{user.online ? 'Online' : 'Offline'}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-3">
              <Card className="h-[calc(100vh-200px)] flex flex-col">
                <CardHeader className="border-b">
                  <CardTitle className="text-gray-900">Messages</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-4">
                    {Object.entries(groupedMessages).map(([date, dateMessages]) => (
                      <div key={date}>
                        <div className="flex items-center justify-center mb-4">
                          <Badge variant="secondary" className="text-xs">
                            {date}
                          </Badge>
                        </div>
                        {dateMessages.map(message => {
                          const isCurrentUser = message.sender === currentUser?.email;
                          return (
                            <motion.div
                              key={message.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-4`}
                            >
                              <div className={`flex items-start gap-2 max-w-[70%] ${isCurrentUser ? 'flex-row-reverse' : ''}`}>
                                <img
                                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${message.sender}`}
                                  alt={message.senderName}
                                  className="w-8 h-8 rounded-full"
                                />
                                <div>
                                  {!isCurrentUser && (
                                    <div className="text-xs font-medium text-gray-700 mb-1">
                                      {message.senderName}
                                    </div>
                                  )}
                                  <div
                                    className={`rounded-lg px-4 py-2 ${
                                      isCurrentUser
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 text-gray-900'
                                    }`}
                                  >
                                    <p className="text-sm">{message.text}</p>
                                  </div>
                                  <div className={`text-xs text-gray-500 mt-1 ${isCurrentUser ? 'text-right' : ''}`}>
                                    {formatTime(message.timestamp)}
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </CardContent>
                <div className="border-t p-4">
                  <form onSubmit={handleSendMessage} className="flex gap-2">
                    <Input
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1"
                      disabled={!currentUser?.permissions?.canSendMessages}
                    />
                    <Button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                      disabled={!currentUser?.permissions?.canSendMessages || !newMessage.trim()}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ChatPage;