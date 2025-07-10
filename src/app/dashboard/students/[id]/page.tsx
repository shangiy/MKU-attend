"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save } from "lucide-react";

// In a real app, this would come from an API
const studentsData = [
    { id: "MKU/CS/0123", name: "John Doe", email: "john.doe@mku.ac.ke", program: "B.Sc. Computer Science", year: 3, avatar: "https://placehold.co/100x100.png", dateOfBirth: "1999-08-15", contact: "+254712345678", emergencyContact: "+254787654321", address: "123 Main St, Nairobi" },
    { id: "MKU/ENG/0456", name: "Jane Smith", email: "jane.smith@mku.ac.ke", program: "B.Sc. Civil Engineering", year: 2, avatar: "https://placehold.co/100x100.png", dateOfBirth: "2000-05-20", contact: "+254723456789", emergencyContact: "+254787654321", address: "456 Oak Ave, Mombasa" },
    { id: "MKU/MATH/0789", name: "Alex Johnson", email: "alex.j@mku.ac.ke", program: "B.Sc. Mathematics", year: 4, avatar: "https://placehold.co/100x100.png", dateOfBirth: "1998-11-02", contact: "+254734567890", emergencyContact: "+254787654321", address: "789 Pine Ln, Kisumu" },
    { id: "MKU/BIO/0234", name: "Emily White", email: "emily.w@mku.ac.ke", program: "B.Sc. Biology", year: 1, avatar: "https://placehold.co/100x100.png", dateOfBirth: "2001-03-10", contact: "+254745678901", emergencyContact: "+254787654321", address: "101 Maple Dr, Eldoret" },
    { id: "MKU/PHY/0567", name: "Michael Brown", email: "m.brown@mku.ac.ke", program: "B.Sc. Physics", year: 3, avatar: "https://placehold.co/100x100.png", dateOfBirth: "1999-09-25", contact: "+254756789012", emergencyContact: "+254787654321", address: "212 Birch Rd, Nakuru" },
    { id: "MKU/CHEM/0890", name: "Sarah Green", email: "sarah.g@mku.ac.ke", program: "B.Sc. Chemistry", year: 2, avatar: "https://placehold.co/100x100.png", dateOfBirth: "2000-07-30", contact: "+254767890123", emergencyContact: "+254787654321", address: "333 Cedar Blvd, Thika" },
  ];
  

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email(),
  program: z.string().min(2, { message: "Program is required." }),
  year: z.coerce.number().min(1).max(8),
  dateOfBirth: z.string().min(1, { message: "Date of Birth is required" }),
  contact: z.string().min(10, { message: "Contact number is required" }),
  emergencyContact: z.string().min(10, { message: "Emergency contact is required" }),
  address: z.string().min(5, { message: "Address is required" }),
});

export default function StudentDetailPage() {
  const params = useParams();
  const { toast } = useToast();
  const id = decodeURIComponent(params.id as string);
  const student = studentsData.find((s) => s.id === id);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: student || {},
  });

  if (!student) {
    notFound();
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you would send this data to your API
    console.log(values);
    toast({
      title: "Update Successful",
      description: `${values.name}'s profile has been updated.`,
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/students">
          <Button variant="outline" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">Student Profile</h1>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1">
              <CardHeader>
                  <CardTitle>Profile Picture</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-4">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={student.avatar} alt={student.name} data-ai-hint="person student" />
                  <AvatarFallback className="text-4xl">
                    {student.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center">
                    <p className="text-xl font-bold">{student.name}</p>
                    <p className="text-muted-foreground">{student.id}</p>
                </div>
                <Button variant="outline" className="w-full">
                  Change Picture
                </Button>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Personal & Academic Details</CardTitle>
                <CardDescription>
                  Update the student's information below.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input placeholder="student@mku.ac.ke" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="program"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Program of Study</FormLabel>
                      <FormControl>
                        <Input placeholder="B.Sc. Computer Science" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="year"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Year of Study</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={String(field.value)}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="1">Year 1</SelectItem>
                          <SelectItem value="2">Year 2</SelectItem>
                          <SelectItem value="3">Year 3</SelectItem>
                          <SelectItem value="4">Year 4</SelectItem>
                          <SelectItem value="5">Post-Graduate</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Birth</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Number</FormLabel>
                      <FormControl>
                        <Input placeholder="+254 7XX XXX XXX" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="emergencyContact"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Emergency Contact</FormLabel>
                      <FormControl>
                        <Input placeholder="Guardian's number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel>Home Address</FormLabel>
                      <FormControl>
                        <Input placeholder="P.O Box 123, Nairobi" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>
          </div>
          <div className="flex justify-end">
            <Button type="submit">
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
