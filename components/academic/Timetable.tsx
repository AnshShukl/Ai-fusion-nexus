"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge" // Or use div if badge not installed
import { Clock, MapPin, AlertCircle } from "lucide-react"

// MOCK DATA: Friday Schedule (Matching today's date in your context)
const schedule = [
  { id: 1, time: "09:00 - 10:00", subject: "Computer Networks", code: "CS301", room: "LHC 102", status: "Done" },
  { id: 2, time: "10:00 - 11:00", subject: "Operating Systems", code: "CS302", room: "LHC 103", status: "Done" },
  { id: 3, time: "11:00 - 12:00", subject: "Database Management", code: "CS303", room: "LHC 101", status: "Live", color: "border-l-4 border-green-500 bg-green-50" },
  { id: 4, time: "14:00 - 16:00", subject: "Compiler Design Lab", code: "CS304P", room: "Software Lab 2", status: "Upcoming" },
  { id: 5, time: "16:00 - 17:00", subject: "Engineering Economics", code: "HS201", room: "LHC 201", status: "Cancelled", alert: "Prof. Unavailable" },
]

export function Timetable() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Today's Schedule</span>
          <span className="text-sm font-normal text-muted-foreground">Friday, Feb 6</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {schedule.map((item) => (
          <div 
            key={item.id} 
            className={`flex flex-col gap-1 p-3 rounded-lg border ${item.color || "bg-card hover:bg-slate-50"} transition-colors`}
          >
            <div className="flex justify-between items-start">
              <h4 className="font-semibold text-slate-900">{item.subject} <span className="text-slate-500 text-xs font-normal">({item.code})</span></h4>
              {item.status === "Live" && (
                <span className="flex h-2 w-2 rounded-full bg-green-600 animate-pulse" />
              )}
              {item.status === "Cancelled" && (
                <span className="text-xs font-bold text-red-500 bg-red-100 px-2 py-0.5 rounded">Cancelled</span>
              )}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> {item.time}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {item.room}
              </div>
            </div>

            {item.alert && (
               <div className="text-xs text-red-600 flex items-center gap-1 mt-1">
                 <AlertCircle className="h-3 w-3" /> {item.alert}
               </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}