"use client"

import { useChat } from "@ai-sdk/react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Bot, Send, User, Loader2 } from "lucide-react"
import { useEffect, useRef } from "react"

export function StudyAssistant() {
  // The Magic Hook - handles everything!
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    initialMessages: [
        { id: '1', role: 'assistant', content: "Hi! I'm your Academic AI. Ask me to generate a study plan or explain a concept." }
    ]
  });

  // Auto-scroll to bottom
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <Card className="h-[500px] flex flex-col border-indigo-100">
      <CardHeader className="bg-indigo-50/50 pb-4">
        <CardTitle className="text-indigo-700 flex items-center gap-2">
            <Bot className="h-6 w-6" /> Academic Intelligence
        </CardTitle>
        <CardDescription>Your personal tutor & planner.</CardDescription>
      </CardHeader>
      
      <CardContent ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${m.role === 'assistant' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-200'}`}>
              {m.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className={`p-3 rounded-lg text-sm max-w-[80%] ${m.role === 'assistant' ? 'bg-white border shadow-sm' : 'bg-indigo-600 text-white'}`}>
              <p className="whitespace-pre-line">{m.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex gap-3">
                 <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                    <Bot size={16} />
                 </div>
                 <div className="p-3 bg-white border shadow-sm rounded-lg">
                    <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
                 </div>
            </div>
        )}
      </CardContent>

      <div className="p-4 border-t mt-auto">
        <form onSubmit={handleSubmit} className="flex gap-2">
            <Input 
            placeholder="Ask for a study schedule..." 
            value={input}
            onChange={handleInputChange}
            />
            <Button type="submit" size="icon" className="bg-indigo-600 hover:bg-indigo-700" disabled={isLoading}>
            <Send className="h-4 w-4" />
            </Button>
        </form>
      </div>
    </Card>
  )
}