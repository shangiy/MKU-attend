import { LoginForm } from "@/components/auth/login-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex flex-col items-center gap-4 mb-4">
        <Link href="/">
          <Image src="/mku-logo.png" alt="MKU Logo" width={128} height={128} data-ai-hint="logo university" className="mb-4" />
        </Link>
        <h1 className="text-xl text-center font-bold text-primary">MKU Facial Recognition Attendance Sys</h1>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription>Enter your credentials to access the system.</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
      <p className="text-center text-xs text-muted-foreground mt-6">
        &copy; {new Date().getFullYear()} Mount Kenya University. All rights reserved.
      </p>
    </main>
  );
}
