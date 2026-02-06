"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Search } from "lucide-react"

// MOCK DATA: Your backend teammate will replace this with a database fetch later.
const lostItems = [
  { id: 1, title: "Blue Hydro Flask", location: "LHC 101", date: "Today, 10 AM", type: "Lost", color: "bg-red-100 text-red-700" },
  { id: 2, title: "Boat Airdopes Case", location: "Main Library", date: "Yesterday", type: "Found", color: "bg-green-100 text-green-700" },
  { id: 3, title: "Calculus Textbook", location: "Mess Hall", date: "2 days ago", type: "Lost", color: "bg-red-100 text-red-700" },
]

export function LostFound() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Recent Reports</h3>
        <Button size="sm" className="bg-slate-900 text-white">Report Lost Item</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {lostItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="h-32 bg-slate-200 flex items-center justify-center text-slate-400">
               {/* Placeholder for Image - Member 2 could add Image Upload later */}
               <Search className="h-10 w-10" />
            </div>
            <CardHeader className="p-4 pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-base font-medium">{item.title}</CardTitle>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${item.color}`}>
                  {item.type}
                </span>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm text-muted-foreground space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3" /> {item.location}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-3 w-3" /> {item.date}
              </div>
            </CardContent>
            <CardFooter className="p-2 bg-slate-50 border-t">
              <Button variant="ghost" className="w-full h-8 text-xs">View Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}