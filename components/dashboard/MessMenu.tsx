"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "lucide-react" // Importing icon as badge placeholder, or use div

// Hackathon Speed Hack: Hardcode the data right here.
// Member 4 can move this to a separate file later if there's time.
const menuData = {
  breakfast: ["Aloo Paratha", "Curd", "Pickle", "Tea/Coffee", "Bread Butter"],
  lunch: ["Rajma Masala", "Jeera Rice", "Mix Veg", "Roti", "Salad"],
  snacks: ["Samosa", "Tea"],
  dinner: ["Egg Curry / Paneer Butter Masala", "Rice", "Dal Tadka", "Gulab Jamun"]
}

export function MessMenu() {
  const currentHour = new Date().getHours();
  // Simple logic to default to the correct meal based on time
  const defaultTab = currentHour < 11 ? "breakfast" : currentHour < 15 ? "lunch" : currentHour < 18 ? "snacks" : "dinner";

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Live Mess Menu
          <span className="text-xs font-normal text-muted-foreground bg-slate-100 px-2 py-1 rounded">Today</span>
        </CardTitle>
        <CardDescription>What's cooking in the Main Mess?</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="breakfast">Brkfst</TabsTrigger>
            <TabsTrigger value="lunch">Lunch</TabsTrigger>
            <TabsTrigger value="snacks">Snacks</TabsTrigger>
            <TabsTrigger value="dinner">Dinner</TabsTrigger>
          </TabsList>
          
          {Object.entries(menuData).map(([meal, items]) => (
            <TabsContent key={meal} value={meal} className="mt-4 space-y-2">
              <ul className="grid gap-2">
                {items.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 p-2 rounded-md bg-slate-50 border">
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                    <span className="text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 text-xs text-muted-foreground text-center">
                Crowd Status: <span className="text-green-600 font-bold">Low</span> • updated 5m ago
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}