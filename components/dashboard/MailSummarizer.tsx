"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Sparkles, ArrowRight, Loader2, AlertCircle } from "lucide-react"

// Define the shape of our API response
type SummaryResponse = {
  summary: string;
  actionItems: string[];
  priority: 'High' | 'Medium' | 'Low';
}

export function MailSummarizer() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<SummaryResponse | null>(null)
  const [text, setText] = useState("")

  const handleSummarize = async () => {
    if (!text) return;
    setLoading(true);
    
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        body: JSON.stringify({ text }),
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Failed to summarize", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="h-full border-indigo-100 shadow-sm">
      <CardHeader className="bg-gradient-to-r from-indigo-50 to-white">
        <CardTitle className="flex items-center gap-2 text-indigo-700">
          <Sparkles className="h-5 w-5 fill-indigo-200" />
          Mail Summarizer
        </CardTitle>
        <CardDescription>Paste a long college email to extract action items.</CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {!result ? (
          <div className="space-y-4">
            <Textarea 
              placeholder="Paste email here..." 
              className="min-h-[150px] resize-none focus-visible:ring-indigo-500"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Button 
              onClick={handleSummarize} 
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white" 
              disabled={loading || !text}
            >
              {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Summarize with AI"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
            {/* Priority Badge */}
            <div className="flex justify-end">
                <span className={`text-xs px-2 py-1 rounded-full font-bold uppercase ${
                    result.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                }`}>
                    {result.priority} Priority
                </span>
            </div>

            {/* Summary Box */}
            <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100 text-sm text-indigo-900 leading-relaxed">
              <h4 className="font-semibold mb-2">Summary:</h4>
              {result.summary}
            </div>

            {/* Action Items List */}
            {result.actionItems.length > 0 && (
                <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase">To-Do List</h4>
                    {result.actionItems.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm bg-white p-2 rounded border">
                            <ArrowRight className="h-4 w-4 text-indigo-500 mt-0.5 shrink-0" />
                            <span>{item}</span>
                        </div>
                    ))}
                </div>
            )}
            
            <Button variant="outline" onClick={() => { setResult(null); setText(""); }} className="w-full">
              Summarize Another
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}