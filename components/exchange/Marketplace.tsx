"use client"

import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge" // Ensure you have this or use a div
import { Tag } from "lucide-react"

// MOCK DATA
const products = [
  { id: 1, title: "Arduino Uno Kit", price: "₹800", condition: "Like New", seller: "Rahul (CS)" },
  { id: 2, title: "Drafter + Sheet Holder", price: "₹500", condition: "Used", seller: "Ankit (Mech)" },
  { id: 3, title: "Cooler (Symphony)", price: "₹2500", condition: "Good", seller: "Sneha (EE)" },
  { id: 4, title: "Previous Year Books", price: "Free", condition: "Worn", seller: "Senior" },
]

export function Marketplace() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Campus Marketplace</h3>
        <Button size="sm" variant="outline">Sell an Item</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id}>
            <div className="h-40 bg-slate-100 flex items-center justify-center relative">
               <Tag className="text-slate-300 h-12 w-12" />
               <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold shadow-sm">
                 {product.price}
               </div>
            </div>
            <CardContent className="p-3">
              <h4 className="font-semibold text-sm truncate">{product.title}</h4>
              <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                <span>{product.condition}</span>
                <span>@{product.seller}</span>
              </div>
            </CardContent>
            <CardFooter className="p-2 pt-0">
               <Button className="w-full h-8 text-xs bg-indigo-600 hover:bg-indigo-700 text-white">Contact Seller</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}