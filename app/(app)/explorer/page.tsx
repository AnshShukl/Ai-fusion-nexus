import { PlacesGrid } from "@/components/explorer/PlacesGrid"
import { TransitCard } from "@/components/explorer/TransitCard"
import { Card, CardContent } from "@/components/ui/card"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function ExplorerPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Explorer's Guide</h1>
            <p className="text-muted-foreground">Discover campus spots and track transit.</p>
        </div>
        <div className="relative w-full md:w-72">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
            <Input placeholder="Search places, labs, or rooms..." className="pl-8" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Left Column: Places Directory (8 columns) */}
        <div className="md:col-span-8 space-y-6">
            <PlacesGrid />
            
            {/* Promo Banner for "Hidden Spots" */}
            <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-xl p-6 text-white flex justify-between items-center">
                <div>
                    <h3 className="font-bold text-lg">Found a hidden gem?</h3>
                    <p className="text-indigo-100 text-sm">Share your favorite study spot or rooftop view.</p>
                </div>
                <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium backdrop-blur-sm transition-colors">
                    Add Spot
                </button>
            </div>
        </div>

        {/* Right Column: Transit & Map (4 columns) */}
        <div className="md:col-span-4">
            <TransitCard />
        </div>
      </div>
    </div>
  )
}