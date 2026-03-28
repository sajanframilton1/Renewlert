"use client";

import { useState } from "react";
import { Sparkles, Loader2, ClipboardPaste } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { extractRenewalData, type ExtractRenewalDataOutput } from "@/ai/flows/extract-renewal-data-flow";
import { useToast } from "@/hooks/use-toast";

interface AIExtractorProps {
  onExtracted: (data: ExtractRenewalDataOutput) => void;
}

export function AIExtractor({ onExtracted }: AIExtractorProps) {
  const [text, setText] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const { toast } = useToast();

  const handleExtract = async () => {
    if (!text.trim()) {
      toast({
        title: "No text provided",
        description: "Please paste a renewal email or receipt first.",
        variant: "destructive",
      });
      return;
    }

    setIsExtracting(true);
    try {
      const result = await extractRenewalData({ rawText: text });
      onExtracted(result);
      toast({
        title: "Success",
        description: "Details extracted from text.",
      });
    } catch (error) {
      toast({
        title: "Extraction Failed",
        description: "Could not parse the provided text. Please try again or enter details manually.",
        variant: "destructive",
      });
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <Card className="border-accent/20 bg-accent/5">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <CardTitle className="text-lg">AI Smart Extraction</CardTitle>
        </div>
        <CardDescription>
          Paste an email or receipt to automatically fill the form
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Paste renewal email content here..."
          className="min-h-[120px] bg-white"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button 
          onClick={handleExtract} 
          disabled={isExtracting}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isExtracting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing Text...
            </>
          ) : (
            <>
              <ClipboardPaste className="mr-2 h-4 w-4" />
              Extract Details
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}