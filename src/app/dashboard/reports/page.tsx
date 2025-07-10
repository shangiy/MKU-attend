import { AttendanceChart } from "@/components/dashboard/attendance-chart"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileDown, Lightbulb } from "lucide-react"

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">Analyze attendance data and generate reports.</p>
        </div>
        <Button>
            <FileDown className="mr-2 h-4 w-4" />
            Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AttendanceChart />
        </div>
        <div className="lg:col-span-1">
          <Card className="h-full bg-primary/5 dark:bg-primary/10 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="text-accent h-6 w-6" />
                AI-Powered Insights
              </CardTitle>
              <CardDescription>
                Summary of overall attendance trends.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm">
                <p>
                  <span className="font-semibold text-primary">CS101</span> and <span className="font-semibold text-primary">CHEM101</span> show the highest engagement with over 93% average attendance. This indicates strong student interest and effective teaching in these foundational science courses.
                </p>
                <p>
                  <span className="font-semibold text-primary">BIO101</span> has a lower attendance rate (76%). This might suggest a need to review the course schedule or content to improve student engagement.
                </p>
                <p>
                  Overall attendance remains strong across all courses, with an average of 87.5%, reflecting a positive academic environment.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
