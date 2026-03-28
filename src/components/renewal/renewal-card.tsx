import { format, differenceInDays } from "date-fns";
import { Globe, ShieldCheck, CreditCard, Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RenewalStatusBadge } from "./renewal-status-badge";
import type { RenewalItem } from "@/lib/types";
import Link from "next/link";

interface RenewalCardProps {
  item: RenewalItem;
}

export function RenewalCard({ item }: RenewalCardProps) {
  const Icon = {
    domain: Globe,
    ssl: ShieldCheck,
    payment: CreditCard,
  }[item.type];

  const date = new Date(item.renewalDate);
  const daysLeft = differenceInDays(date, new Date());

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md border-border bg-card">
      <CardHeader className="flex flex-row items-start justify-between space-y-0 p-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-secondary/50 p-2 text-primary">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground line-clamp-1">{item.name}</h3>
            <p className="text-xs text-muted-foreground">{item.provider}</p>
          </div>
        </div>
        <RenewalStatusBadge status={item.status} />
      </CardHeader>
      <CardContent className="p-4 pt-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Renew by: {format(date, "MMM dd, yyyy")}</span>
        </div>
        <div className="mt-3">
          {daysLeft < 0 ? (
            <p className="text-xs font-medium text-rose-600">Overdue by {Math.abs(daysLeft)} days</p>
          ) : (
            <p className="text-xs font-medium text-amber-600">{daysLeft} days remaining</p>
          )}
        </div>
      </CardContent>
      <CardFooter className="border-t bg-muted/30 p-2 px-4">
        <Button variant="ghost" size="sm" className="ml-auto text-xs font-medium" asChild>
          <Link href={`/items/${item.id}`}>
            View Details
            <ArrowRight className="ml-2 h-3 w-3" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}