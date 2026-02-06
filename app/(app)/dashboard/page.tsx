import { MessMenu } from "@/components/dashboard/MessMenu";
import { MailSummarizer } from "@/components/dashboard/MailSummarizer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, CloudSun } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">The Daily Pulse</h1>
          <p className="text-muted-foreground">Good Afternoon! Here is what's happening on campus.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg border text-sm font-medium">
             <CloudSun className="h-5 w-5 text-orange-500" />
             <span>28°C Sunny</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        
        {/* Left Column: Mess Menu (Takes 3/7 width) */}
        <div className="col-span-3">
          <MessMenu />
        </div>

        {/* Right Column: Mail Summarizer (Takes 4/7 width) */}
        <div className="col-span-4">
          <MailSummarizer />
        </div>
        
        {/* Bottom Row: Announcements (Full Width) */}
        <div className="col-span-full">
           <Card>
             <CardHeader className="pb-2">
               <CardTitle className="text-lg flex items-center gap-2">
                 <Bell className="h-5 w-5 text-blue-500" />
                 Campus Updates
               </CardTitle>
             </CardHeader>
             <CardContent>
               <div className="space-y-4">
                 {[
                   { title: "Hackathon Registration Ends Today", time: "2h ago", tag: "Urgent" },
                   { title: "Guest Lecture: AI in Healthcare @ L1", time: "5h ago", tag: "Event" },
                   { title: "Library closed for maintenance on Sunday", time: "1d ago", tag: "Notice" }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                      <span className="font-medium text-sm">{item.title}</span>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{item.time}</span>
                        <span className="px-2 py-1 bg-white border rounded text-xs font-semibold">{item.tag}</span>
                      </div>
                   </div>
                 ))}
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}