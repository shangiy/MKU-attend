import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

const users = [
  { name: "Admin User", email: "admin@mku.ac.ke", role: "Administrator" },
  { name: "Dr. Alan Turing", email: "aturing@mku.ac.ke", role: "Faculty" },
  { name: "Dr. Jane Austen", email: "jausten@mku.ac.ke", role: "Faculty" },
  { name: "Support Staff", email: "support@mku.ac.ke", role: "Staff" },
]

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      <Tabs defaultValue="integrations">
        <TabsList>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
        </TabsList>
        <TabsContent value="integrations">
          <Card>
            <CardHeader>
              <CardTitle>System Integrations</CardTitle>
              <CardDescription>
                Connect with other university platforms like SIS and LMS.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="sis-key">Student Information System (SIS) API Key</Label>
                <div className="flex gap-2">
                    <Input id="sis-key" placeholder="Enter SIS API Key" defaultValue="sis_prod_****************" />
                    <Button>Connect</Button>
                </div>
                <p className="text-xs text-green-600">Successfully connected.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lms-key">Learning Management System (LMS) API Key</Label>
                <div className="flex gap-2">
                    <Input id="lms-key" placeholder="Enter LMS API Key" />
                    <Button variant="outline">Connect</Button>
                </div>
                <p className="text-xs text-muted-foreground">Not connected.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security & Data Privacy</CardTitle>
              <CardDescription>
                Manage data protection and access control settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <h3 className="font-semibold">AES Encryption for Biometric Data</h3>
                        <p className="text-sm text-muted-foreground">All stored facial biometric data is encrypted at rest using AES-256.</p>
                    </div>
                    <Switch defaultChecked disabled />
                </div>
                 <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <h3 className="font-semibold">Enable Audit Logs</h3>
                        <p className="text-sm text-muted-foreground">Track all system access and critical changes made by administrators.</p>
                    </div>
                    <Switch defaultChecked />
                </div>
                 <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <h3 className="font-semibold">Two-Factor Authentication (2FA)</h3>
                        <p className="text-sm text-muted-foreground">Require 2FA for all administrative accounts to enhance security.</p>
                    </div>
                    <Switch />
                </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="users">
            <Card>
                <CardHeader>
                    <CardTitle>User Management</CardTitle>
                    <CardDescription>Manage user roles and permissions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map(user => (
                                <TableRow key={user.email}>
                                    <TableCell>
                                        <p className="font-medium">{user.name}</p>
                                        <p className="text-sm text-muted-foreground">{user.email}</p>
                                    </TableCell>
                                    <TableCell>
                                        <Select defaultValue={user.role}>
                                            <SelectTrigger className="w-[180px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Administrator">Administrator</SelectItem>
                                                <SelectItem value="Faculty">Faculty</SelectItem>
                                                <SelectItem value="Staff">Staff</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm">Save</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
