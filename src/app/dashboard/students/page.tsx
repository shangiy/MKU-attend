import Link from "next/link";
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
  import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
  import { Badge } from "@/components/ui/badge"
  import { Button } from "@/components/ui/button"
  import { Input } from "@/components/ui/input"
  import { PlusCircle, Search } from "lucide-react"
  
  const students = [
    { id: "MKU/CS/0123", name: "John Doe", email: "john.doe@mku.ac.ke", program: "B.Sc. Computer Science", year: 3, avatar: "https://placehold.co/100x100.png" },
    { id: "MKU/ENG/0456", name: "Jane Smith", email: "jane.smith@mku.ac.ke", program: "B.Sc. Civil Engineering", year: 2, avatar: "https://placehold.co/100x100.png" },
    { id: "MKU/MATH/0789", name: "Alex Johnson", email: "alex.j@mku.ac.ke", program: "B.Sc. Mathematics", year: 4, avatar: "https://placehold.co/100x100.png" },
    { id: "MKU/BIO/0234", name: "Emily White", email: "emily.w@mku.ac.ke", program: "B.Sc. Biology", year: 1, avatar: "https://placehold.co/100x100.png" },
    { id: "MKU/PHY/0567", name: "Michael Brown", email: "m.brown@mku.ac.ke", program: "B.Sc. Physics", year: 3, avatar: "https://placehold.co/100x100.png" },
    { id: "MKU/CHEM/0890", name: "Sarah Green", email: "sarah.g@mku.ac.ke", program: "B.Sc. Chemistry", year: 2, avatar: "https://placehold.co/100x100.png" },
  ]
  
  export default function StudentsPage() {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Student Management</h1>
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
                <div>
                    <CardTitle>All Students</CardTitle>
                    <CardDescription>View, search, and manage student records.</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search students..." className="pl-8 sm:w-[300px]" />
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Student
                    </Button>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Program</TableHead>
                  <TableHead className="hidden md:table-cell">Year</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={student.avatar} alt={student.name} data-ai-hint="person student" />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{student.program}</TableCell>
                    <TableCell className="hidden md:table-cell">
                        <Badge variant="outline">Year {student.year}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/dashboard/students/${encodeURIComponent(student.id)}`}>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </Link>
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
  