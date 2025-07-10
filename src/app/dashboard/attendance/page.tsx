"use client";

import React, { useState, useCallback } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FacialRecognitionSimulator } from "@/components/dashboard/facial-recognition-sim";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { UserCheck } from "lucide-react";

interface Student {
  name: string;
  id: string;
  course: string;
  avatar: string;
}

interface AttendanceRecord extends Student {
  timestamp: string;
  status: "present";
}

const initialRecords: AttendanceRecord[] = [
  { name: "Emily White", id: "MKU/BIO/0234", course: "BIO101", avatar: "https://placehold.co/100x100.png", timestamp: "09:05:12 AM", status: "present" },
  { name: "Michael Brown", id: "MKU/PHY/0567", course: "PHY101", avatar: "https://placehold.co/100x100.png", timestamp: "09:03:45 AM", status: "present" },
];

export default function AttendancePage() {
  const [attendanceLog, setAttendanceLog] = useState<AttendanceRecord[]>(initialRecords);

  const handleAttendanceMarked = useCallback((student: Student) => {
    const newRecord: AttendanceRecord = {
      ...student,
      timestamp: new Date().toLocaleTimeString(),
      status: "present",
    };
    setAttendanceLog(prevLog => [newRecord, ...prevLog]);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Attendance Tracking</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <FacialRecognitionSimulator onAttendanceMarked={handleAttendanceMarked} />
        </div>
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Live Attendance Log</CardTitle>
              <CardDescription>Showing real-time attendance records for the current session.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead className="hidden md:table-cell">Timestamp</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceLog.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={record.avatar} alt={record.name} data-ai-hint="person student" />
                            <AvatarFallback>{record.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{record.name}</p>
                            <p className="text-sm text-muted-foreground">{record.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{record.course}</TableCell>
                      <TableCell className="hidden md:table-cell">{record.timestamp}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          <UserCheck className="mr-1 h-3 w-3" />
                          Present
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
