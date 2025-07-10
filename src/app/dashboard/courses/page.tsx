import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
  import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
  } from "@/components/ui/card"
  import { Button } from "@/components/ui/button"
  import { Input } from "@/components/ui/input"
  import { PlusCircle, Search, Users } from "lucide-react"
  
  const courses = [
    { code: "CS101", title: "Introduction to Computer Science", faculty: "Dr. Alan Turing", enrolled: 120 },
    { code: "MATH203", title: "Calculus II", faculty: "Dr. Isaac Newton", enrolled: 85 },
    { code: "PHY101", title: "General Physics", faculty: "Dr. Albert Einstein", enrolled: 95 },
    { code: "ENG102", title: "Advanced Composition", faculty: "Dr. Jane Austen", enrolled: 70 },
    { code: "BIO101", title: "Introduction to Biology", faculty: "Dr. Charles Darwin", enrolled: 110 },
    { code: "CHEM101", title: "General Chemistry", faculty: "Dr. Marie Curie", enrolled: 105 },
  ]
  
  export default function CoursesPage() {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Course Management</h1>
        <Card>
          <CardHeader>
             <div className="flex justify-between items-center">
                <div>
                    <CardTitle>All Courses</CardTitle>
                    <CardDescription>View, search, and manage university courses.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search courses..." className="pl-8 sm:w-[300px]" />
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Course
                    </Button>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Faculty</TableHead>
                  <TableHead className="text-center">Enrolled</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {courses.map((course) => (
                  <TableRow key={course.code}>
                    <TableCell>
                      <p className="font-medium">{course.title}</p>
                      <p className="text-sm text-muted-foreground">{course.code}</p>
                    </TableCell>
                    <TableCell>{course.faculty}</TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{course.enrolled}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="outline" size="sm">
                        Manage
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    )
  }
  