"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, UserCheck, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface Student {
  name: string;
  id: string;
  course: string;
  avatar: string;
}

const students: Student[] = [
    { name: "John Doe", id: "MKU/CS/0123", course: "CS101", avatar: "https://placehold.co/100x100.png" },
    { name: "Jane Smith", id: "MKU/ENG/0456", course: "ENG102", avatar: "https://placehold.co/100x100.png" },
    { name: "Alex Johnson", id: "MKU/MATH/0789", course: "MATH203", avatar: "https://placehold.co/100x100.png" },
];

export function FacialRecognitionSimulator({ onAttendanceMarked }: { onAttendanceMarked: (student: Student) => void }) {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [recognizedStudent, setRecognizedStudent] = useState<Student | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (typeof window !== 'undefined' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error: any) {
          console.error("Error accessing camera:", error);
          setHasCameraPermission(false);
          let description = "Please enable camera permissions to use this app.";
          if (error.name === "NotAllowedError") {
             description = "Camera access was denied. Please go to your browser settings to allow camera access for this site, then refresh the page.";
          }
          toast({
            variant: "destructive",
            title: "Camera Access Denied",
            description: description,
            duration: 9000
          });
        }
      } else {
         setHasCameraPermission(false);
         toast({
            variant: "destructive",
            title: "Unsupported Browser",
            description: "Your browser does not support camera access.",
        });
      }
    };

    getCameraPermission();
    
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);
  

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isScanning && progress < 100) {
      timer = setTimeout(() => setProgress((prev) => prev + 1), 40);
    } else if (isScanning && progress >= 100) {
      setIsScanning(false);
      const randomStudent = students[Math.floor(Math.random() * students.length)];
      setRecognizedStudent(randomStudent);
      onAttendanceMarked(randomStudent);
    }
    return () => clearTimeout(timer);
  }, [isScanning, progress, onAttendanceMarked]);

  const handleStartScan = () => {
    if (hasCameraPermission !== true) {
         toast({
          variant: "destructive",
          title: "Camera Not Available",
          description: "Cannot start scanner without camera access. Please grant permission and try again.",
        });
        return;
    }
    setRecognizedStudent(null);
    setProgress(0);
    setIsScanning(true);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Facial Recognition Terminal</CardTitle>
        <CardDescription>Start the scanner to mark attendance for a student entering the classroom.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="relative w-full max-w-sm h-64 bg-secondary rounded-lg overflow-hidden border">
            <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center pointer-events-none">
                {hasCameraPermission === false && <Camera className="w-24 h-24 text-white/30" />}
            </div>
            {isScanning && (
                <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-0 left-0 w-full h-1 bg-accent/80 shadow-[0_0_10px_hsl(var(--accent))]" style={{ animation: `scan ${100 / (progress > 0 ? progress : 1) * 0.04}s linear infinite` }}></div>
                </div>
            )}
        </div>

        {hasCameraPermission === false && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                Please allow camera access in your browser settings to use this feature. You may need to refresh the page after granting permission.
                </AlertDescription>
            </Alert>
        )}

        {isScanning ? (
          <div className="w-full max-w-sm text-center">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground mt-2">Scanning... {progress}%</p>
          </div>
        ) : recognizedStudent ? (
          <Card className="w-full max-w-sm bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800">
            <CardContent className="p-4 flex items-center gap-4">
              <UserCheck className="w-8 h-8 text-green-600" />
              <div className="flex-grow">
                <p className="font-bold">{recognizedStudent.name}</p>
                <p className="text-sm text-muted-foreground">{recognizedStudent.id}</p>
                <p className="text-xs text-muted-foreground">Marked present for {recognizedStudent.course}</p>
              </div>
              <Avatar>
                <AvatarImage src={recognizedStudent.avatar} alt={recognizedStudent.name} data-ai-hint="person portrait" />
                <AvatarFallback>{recognizedStudent.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </CardContent>
          </Card>
        ) : null}

        <Button onClick={handleStartScan} disabled={isScanning || hasCameraPermission !== true} className="w-full max-w-sm">
          <Camera className="mr-2 h-4 w-4" />
          {isScanning ? "Scanning..." : "Start Scanner"}
        </Button>
      </CardContent>
    </Card>
  );
}
