import React from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Check, Globe, Shield, Database, Bell } from "lucide-react";
import { toast } from "sonner";
export function SettingsPage() {
  const trackingCode = `<script async src="https://lumina.io/pixel/v1.js" data-site-id="lumina_82736152"></script>`;
  const copyCode = () => {
    navigator.clipboard.writeText(trackingCode);
    toast.success("Code copied to clipboard!");
  };
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">Manage your site configuration and account preferences.</p>
        </header>
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="bg-muted p-1 rounded-xl">
            <TabsTrigger value="general" className="rounded-lg">General</TabsTrigger>
            <TabsTrigger value="tracking" className="rounded-lg">Tracking Code</TabsTrigger>
            <TabsTrigger value="data" className="rounded-lg">Data & Privacy</TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-lg">Notifications</TabsTrigger>
          </TabsList>
          <TabsContent value="general" className="space-y-6">
            <Card className="border-none shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg font-bold">Site Profile</CardTitle>
                <CardDescription>Update your website details and domain settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="siteName">Site Name</Label>
                    <Input id="siteName" defaultValue="Lumina Marketing Site" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="domain">Primary Domain</Label>
                    <div className="flex items-center gap-2">
                      <div className="bg-secondary p-2 rounded border">
                        <Globe className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <Input id="domain" defaultValue="lumina.analytics" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button className="bg-indigo-600 hover:bg-indigo-700">Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="tracking" className="space-y-6">
            <Card className="border-none shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-indigo-600 text-white">
                    <Shield className="h-4 w-4" />
                  </div>
                  <CardTitle className="text-lg font-bold">Installation</CardTitle>
                </div>
                <CardDescription>Copy and paste this snippet into the head of your website to start collecting data.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="relative group">
                  <pre className="p-6 rounded-xl bg-slate-950 text-indigo-300 font-mono text-xs overflow-x-auto border border-indigo-900/30">
                    {trackingCode}
                  </pre>
                  <Button 
                    size="sm" 
                    variant="secondary" 
                    className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={copyCode}
                  >
                    <Copy className="h-3 w-3 mr-2" /> Copy
                  </Button>
                </div>
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/30 p-4">
                  <p className="text-xs text-amber-800 dark:text-amber-300 font-medium">
                    Tip: For Next.js or React sites, we recommend using our official @lumina/react-sdk package for better event tracking.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="data" className="space-y-6">
            <Card className="border-none shadow-soft">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-indigo-500" />
                  <CardTitle className="text-lg font-bold">Retention & Storage</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Event Retention</Label>
                      <p className="text-xs text-muted-foreground">How long we store granular event data.</p>
                    </div>
                    <Badge variant="outline">90 Days</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Anonymize IPs</Label>
                      <p className="text-xs text-muted-foreground">GDPR compliant IP masking for all visitors.</p>
                    </div>
                    <Button variant="outline" size="sm">Enabled</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}