"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge" // Or use a simple div with rounded corners
import { Star, MapPin, Coffee, BookOpen, Utensils } from "lucide-react"

// MOCK DATA: Local Ropar/Campus Spots
const places = [
  { id: 1, name: "Nescafe Grounds", type: "Cafe", rating: 4.8, distance: "2 mins walk", vibe: "Chill", icon: Coffee, imageColor: "bg-amber-100 text-amber-600" },
  { id: 2, name: "Central Library", type: "Study", rating: 4.9, distance: "5 mins walk", vibe: "Quiet", icon: BookOpen, imageColor: "bg-blue-100 text-blue-600" },
  { id: 3, name: "Juice Bar", type: "Refreshment", rating: 4.5, distance: "Main Market", vibe: "Social", icon: Utensils, imageColor: "bg-orange-100 text-orange-600" },
  { id: 4, name: "Haveli Ropar", type: "Restaurant", rating: 4.2, distance: "3 km (Auto req)", vibe: "Dinner", icon: Utensils, imageColor: "bg-red-100 text-red-600" },
]

export function PlacesGrid() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Nearby Hub</h3>
        <div className="flex gap-2">
            {/* Filter buttons - visual only for demo */}
            <span className="text-xs px-3 py-1 bg-slate-900 text-white rounded-full cursor-pointer">All</span>
            <span className="text-xs px-3 py-1 bg-white border rounded-full cursor-pointer hover:bg-slate-50">Eateries</span>
            <span className="text-xs px-3 py-1 bg-white border rounded-full cursor-pointer hover:bg-slate-50">Study</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {places.map((place) => {
            const Icon = place.icon;
            return (
                <Card key={place.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <div className={`h-24 ${place.imageColor} flex items-center justify-center`}>
                        <Icon className="h-10 w-10" />
                    </div>
                    <CardHeader className="p-3 pb-0">
                        <div className="flex justify-between items-start">
                            <CardTitle className="text-base font-medium">{place.name}</CardTitle>
                            <div className="flex items-center text-xs font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                                {place.rating}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-3 pt-2">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                            <MapPin className="h-3 w-3" /> {place.distance}
                        </div>
                        <div className="flex flex-wrap gap-1">
                             <span className="text-[10px] px-2 py-0.5 bg-slate-100 border rounded-full font-medium text-slate-600">
                                {place.type}
                             </span>
                             <span className="text-[10px] px-2 py-0.5 bg-indigo-50 border border-indigo-100 rounded-full font-medium text-indigo-600">
                                {place.vibe}
                             </span>
                        </div>
                    </CardContent>
                </Card>
            )
        })}
      </div>
    </div>
  )
}