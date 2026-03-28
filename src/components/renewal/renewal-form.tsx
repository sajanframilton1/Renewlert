"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CalendarIcon, Globe, ShieldCheck, CreditCard } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import type { ExtractRenewalDataOutput } from "@/ai/flows/extract-renewal-data-flow";
import { useEffect } from "react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  type: z.enum(["domain", "ssl", "payment"]),
  renewalDate: z.date({ required_error: "A renewal date is required." }),
  provider: z.string().min(2, { message: "Provider name is required." }),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface RenewalFormProps {
  initialData?: Partial<FormValues>;
  onSubmit: (values: FormValues) => void;
  extractedData?: ExtractRenewalDataOutput | null;
}

export function RenewalForm({ initialData, onSubmit, extractedData }: RenewalFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: initialData?.name || "",
      type: initialData?.type || "domain",
      provider: initialData?.provider || "",
      notes: initialData?.notes || "",
      renewalDate: initialData?.renewalDate || undefined,
    },
  });

  useEffect(() => {
    if (extractedData) {
      form.setValue("name", extractedData.itemName);
      form.setValue("type", extractedData.itemType);
      form.setValue("provider", extractedData.provider);
      form.setValue("renewalDate", new Date(extractedData.renewalDate));
    }
  }, [extractedData, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Item Type</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-3 gap-4"
                >
                  <FormItem>
                    <FormControl>
                      <RadioGroupItem value="domain" className="sr-only" />
                    </FormControl>
                    <FormLabel className={cn(
                      "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all",
                      field.value === "domain" && "border-primary bg-primary/5 shadow-sm"
                    )}>
                      <Globe className="mb-2 h-6 w-6" />
                      <span>Domain</span>
                    </FormLabel>
                  </FormItem>
                  <FormItem>
                    <FormControl>
                      <RadioGroupItem value="ssl" className="sr-only" />
                    </FormControl>
                    <FormLabel className={cn(
                      "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all",
                      field.value === "ssl" && "border-primary bg-primary/5 shadow-sm"
                    )}>
                      <ShieldCheck className="mb-2 h-6 w-6" />
                      <span>SSL</span>
                    </FormLabel>
                  </FormItem>
                  <FormItem>
                    <FormControl>
                      <RadioGroupItem value="payment" className="sr-only" />
                    </FormControl>
                    <FormLabel className={cn(
                      "flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all",
                      field.value === "payment" && "border-primary bg-primary/5 shadow-sm"
                    )}>
                      <CreditCard className="mb-2 h-6 w-6" />
                      <span>Payment</span>
                    </FormLabel>
                  </FormItem>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Item Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. google.com or AWS Subscription" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="provider"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Provider / Vendor</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. GoDaddy, DigiCert, Netflix" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="renewalDate"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Renewal Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full pl-3 text-left font-normal",
                        !field.value && "text-muted-foreground"
                      )}
                    >
                      {field.value ? (
                        format(field.value, "PPP")
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormDescription>
                We'll notify you 30 days before this date.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Additional Notes (Optional)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Billing ID, account numbers, or specific instructions..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full bg-primary h-11">Save Renewal Item</Button>
      </form>
    </Form>
  );
}