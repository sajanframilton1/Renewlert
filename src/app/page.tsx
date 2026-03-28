import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bell, ShieldCheck, CreditCard, Globe, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F0F4F7] flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between bg-white border-b sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-md">
            <Bell className="h-6 w-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-primary font-headline">
            Renewlert
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">Login</Link>
          </Button>
          <Button className="bg-primary hover:bg-primary/90 shadow-md" asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 py-20 lg:py-32 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <ShieldCheck className="h-4 w-4" />
            <span>Never miss a renewal again</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold font-headline text-foreground tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Smart Alerts for <br />
            <span className="text-primary">Everything you Subscribe</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Manage your domains, SSL certificates, and recurring payments in one central place with AI-powered data entry and intelligent reminders.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <Button size="lg" className="bg-primary h-14 px-8 text-lg shadow-xl" asChild>
              <Link href="/dashboard">
                Start Tracking for Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-2">
              View Demo
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-20 border-y">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Globe className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-headline">Domains & SSL</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Track expiration dates for all your web assets. Get notified 30, 7, and 1 day before they expire.
                </p>
              </div>
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-accent/20 text-accent-foreground flex items-center justify-center">
                  <CreditCard className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-headline">SaaS Payments</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Keep track of recurring software subscriptions. No more surprise charges on your company card.
                </p>
              </div>
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold font-headline">AI Extraction</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Just paste your renewal emails. Our AI automatically identifies providers, dates, and costs.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-12 px-6 border-t">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            <span className="font-bold text-primary">Renewlert</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Renewlert. All rights reserved. Professional tools for professional developers.
          </p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}