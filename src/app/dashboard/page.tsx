import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { RenewalCard } from "@/components/renewal/renewal-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, AlertCircle, Clock, CheckCircle2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { RenewalItem } from "@/lib/types";

// Mock data for initial state
const MOCK_ITEMS: RenewalItem[] = [
  { id: '1', name: 'mycoolstartup.com', type: 'domain', renewalDate: '2024-06-15', provider: 'Namecheap', status: 'active' },
  { id: '2', name: 'Wildcard SSL Certificate', type: 'ssl', renewalDate: '2024-04-10', provider: 'DigiCert', status: 'expiring' },
  { id: '3', name: 'Cloud Server (Primary)', type: 'payment', renewalDate: '2024-03-20', provider: 'AWS', status: 'overdue' },
  { id: '4', name: 'corporate-mail.io', type: 'domain', renewalDate: '2024-08-01', provider: 'GoDaddy', status: 'active' },
];

export default function Dashboard() {
  const expiringCount = MOCK_ITEMS.filter(i => i.status === 'expiring').length;
  const overdueCount = MOCK_ITEMS.filter(i => i.status === 'overdue').length;

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b bg-white">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold font-headline">Dashboard</h1>
          </div>
          <Button asChild className="hidden sm:flex">
            <Link href="/items/new">
              <Plus className="mr-2 h-4 w-4" />
              New Renewal
            </Link>
          </Button>
        </header>

        <main className="p-6 space-y-8 bg-[#F0F4F7]/50 min-h-full">
          {/* Stats Overview */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Items</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{MOCK_ITEMS.length}</div>
                <p className="text-xs text-muted-foreground">Active monitoring</p>
              </CardContent>
            </Card>
            <Card className="border-amber-100 bg-amber-50/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-amber-900">Expiring Soon</CardTitle>
                <AlertCircle className="h-4 w-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-900">{expiringCount}</div>
                <p className="text-xs text-amber-700">Next 30 days</p>
              </CardContent>
            </Card>
            <Card className="border-rose-100 bg-rose-50/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-rose-900">Overdue</CardTitle>
                <Bell className="h-4 w-4 text-rose-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-rose-900">{overdueCount}</div>
                <p className="text-xs text-rose-700">Requires attention</p>
              </CardContent>
            </Card>
            <Card className="border-emerald-100 bg-emerald-50/30">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-emerald-900">Health Status</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-900">85%</div>
                <p className="text-xs text-emerald-700">Average renewal success</p>
              </CardContent>
            </Card>
          </div>

          {/* Recent/Alerts Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold font-headline">Upcoming Renewals</h2>
              <Button variant="outline" size="sm" asChild>
                <Link href="/items">View All</Link>
              </Button>
            </div>
            
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {MOCK_ITEMS.map((item) => (
                <RenewalCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}