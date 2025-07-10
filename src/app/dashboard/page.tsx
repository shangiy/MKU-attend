import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Users,
  CheckCircle,
  BookOpen,
  Activity,
  UserCheck,
  UserX,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const overviewCards = [
  {
    title: "Total Students",
    value: "1,250",
    icon: <Users className="h-6 w-6 text-muted-foreground" />,
    change: "+12 since last term",
  },
  {
    title: "Attendance Rate (Today)",
    value: "92.5%",
    icon: <CheckCircle className="h-6 w-6 text-muted-foreground" />,
    change: "+1.5% from yesterday",
  },
  {
    title: "Active Courses",
    value: "48",
    icon: <BookOpen className="h-6 w-6 text-muted-foreground" />,
    change: "3 new courses this term",
  },
  {
    title: "Events Logged",
    value: "5,432",
    icon: <Activity className="h-6 w-6 text-muted-foreground" />,
    change: "320 new events today",
  },
];

const recentActivity = [
  {
    student: "John Doe",
    course: "CS101 - Intro to CompSci",
    time: "2 minutes ago",
    status: "present",
    avatar: "https://placehold.co/100x100.png",
  },
  {
    student: "Jane Smith",
    course: "MATH203 - Calculus II",
    time: "5 minutes ago",
    status: "present",
    avatar: "https://placehold.co/100x100.png",
  },
  {
    student: "Alex Johnson",
    course: "PHY101 - General Physics",
    time: "10 minutes ago",
    status: "absent",
    avatar: "https://placehold.co/100x100.png",
  },
  {
    student: "Emily White",
    course: "CS101 - Intro to CompSci",
    time: "11 minutes ago",
    status: "present",
    avatar: "https://placehold.co/100x100.png",
  },
    {
    student: "Michael Brown",
    course: "ENG102 - Composition",
    time: "15 minutes ago",
    status: "present",
    avatar: "https://placehold.co/100x100.png",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              {card.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">{card.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            A log of the most recent attendance scans.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage src={activity.avatar} alt={activity.student} data-ai-hint="person student" />
                  <AvatarFallback>{activity.student.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-grow">
                  <p className="font-medium">{activity.student}</p>
                  <p className="text-sm text-muted-foreground">{activity.course}</p>
                </div>
                <div className="text-right">
                  {activity.status === 'present' ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          <UserCheck className="mr-1 h-3 w-3" />
                          Present
                      </Badge>
                  ) : (
                      <Badge variant="destructive">
                          <UserX className="mr-1 h-3 w-3" />
                          Absent
                      </Badge>
                  )}
                  <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
