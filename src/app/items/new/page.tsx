"use client";

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { RenewalForm } from "@/components/renewal/renewal-form";
import { AIExtractor } from "@/components/renewal/ai-extractor";
import { useState } from "react";
import type { ExtractRenewalDataOutput } from "@/ai/flows/extract-renewal-data-flow";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewRenewalPage() {
  const [extractedData, setExtractedData] = useState<ExtractRenewalDataOutput | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const handleFormSubmit = (values: any) => {
    console.log("Saving renewal item:", values);
    toast({
      title: "Success",
      description: `${values.name} has been added to your dashboard.`,
    });
    router.push("/dashboard");
  };

  return (
    <SidebarProvider>
      <SidebarNav />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b bg-white">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                <Link href="/dashboard">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <h1 className="text-xl font-semibold font-headline">New Renewal Item</h1>
            </div>
          </div>
        </header>

        <main className="p-6 bg-[#F0F4F7]/50 min-h-full">
          <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-[1fr_350px]">
            <div className="bg-white rounded-xl shadow-sm border p-8">
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-1">Item Details</h2>
                <p className="text-sm text-muted-foreground">Fill in the manual details or use the AI tool on the right.</p>
              </div>
              <RenewalForm onSubmit={handleFormSubmit} extractedData={extractedData} />
            </div>

            <div className="space-y-6">
              <AIExtractor onExtracted={(data) => setExtractedData(data)} />
              
              <div className="bg-primary/5 rounded-xl border border-primary/10 p-6">
                <h3 className="font-semibold text-primary mb-2 text-sm">Quick Tip</h3>
                <p className="text-xs text-primary/80 leading-relaxed">
                  You can paste content from GoDaddy, Google Domains, AWS, or any major registrar directly into the AI tool to save time!
                </p>
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}