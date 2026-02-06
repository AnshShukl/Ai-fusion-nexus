import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LostFound } from "@/components/exchange/LostFound"
import { Marketplace } from "@/components/exchange/Marketplace"

export default function ExchangePage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Student Exchange</h1>
        <p className="text-muted-foreground">The hub for lost items and campus trading.</p>
      </div>

      <Tabs defaultValue="lost-found" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="lost-found">Lost & Found</TabsTrigger>
          <TabsTrigger value="marketplace">Buy & Sell</TabsTrigger>
        </TabsList>
        
        <TabsContent value="lost-found" className="mt-6">
          <LostFound />
        </TabsContent>
        
        <TabsContent value="marketplace" className="mt-6">
          <Marketplace />
        </TabsContent>
      </Tabs>
    </div>
  )
}