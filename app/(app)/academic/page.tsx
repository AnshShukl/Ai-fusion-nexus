import { Timetable } from "@/components/academic/Timetable"
import { StudyAssistant } from "@/components/academic/StudyAssistant"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { FileText, Download } from "lucide-react"

export default function AcademicPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Academic Cockpit</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
        
        {/* Left: Timetable (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <Timetable />
          
          {/* Quick Stats / GPA Card */}
          <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Current CGPA</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold">8.75</div>
                <p className="text-xs text-green-600 mt-1">+0.2 from last semester</p>
            </CardContent>
          </Card>
        </div>

        {/* Right: AI Assistant (7 columns) */}
        <div className="lg:col-span-7">
          <StudyAssistant />
        </div>

        {/* Bottom: Recent Resources */}
        <div className="col-span-full">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Recent Course Material</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                        {[
                            { name: "Unit 3: Normal Forms.pdf", course: "DBMS", size: "2.4 MB" },
                            { name: "Lab Manual Exp 5.docx", course: "Compiler", size: "1.1 MB" },
                            { name: "Assignment 2 Problem Statement", course: "OS", size: "450 KB" },
                        ].map((file, i) => (
                            <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 bg-red-50 text-red-500 rounded flex items-center justify-center">
                                        <FileText size={16} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium">{file.name}</p>
                                        <p className="text-xs text-muted-foreground">{file.course}</p>
                                    </div>
                                </div>
                                <Download size={14} className="text-slate-400" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}