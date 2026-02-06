"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bus, Clock, Map } from "lucide-react"

export function TransitCard() {
  return (
    <Card className="h-full">
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Bus className="h-5 w-5 text-blue-600" /> Live Transit
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            {/* Bus Schedule */}
            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-muted-foreground">Campus Shuttle (Loop)</h4>
                {[
                    { dest: "Main Gate → Hostels", time: "Arriving in 2 min", status: "text-green-600 font-bold" },
                    { dest: "Hostels → Dept Area", time: "15 min", status: "text-slate-600" },
                    { dest: "Main Gate → Ropar City", time: "30 min", status: "text-slate-600" }
                ].map((bus, i) => (
                    <div key={i} className="flex justify-between items-center p-2 bg-slate-50 rounded border">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <Bus size={14} />
                            </div>
                            <span className="text-sm font-medium">{bus.dest}</span>
                        </div>
                        <span className={`text-xs ${bus.status}`}>{bus.time}</span>
                    </div>
                ))}
            </div>

            {/* Mock Map Placeholder */}
            <div className="relative h-40 bg-slate-200 rounded-lg overflow-hidden flex items-center justify-center border-2 border-dashed border-slate-300">
                <div className="text-center p-4">
                    <Map className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    <p className="text-xs text-slate-500 font-medium">Interactive Campus Map</p>
                    <p className="text-[10px] text-slate-400">Click to view walking routes</p>
                </div>
                {/* Visual flair: A fake "Live" dot on the map */}
                <div className="absolute top-4 left-4 h-3 w-3 bg-blue-500 rounded-full border-2 border-white shadow-sm animate-bounce" />
            </div>
        </CardContent>
    </Card>
  )
}