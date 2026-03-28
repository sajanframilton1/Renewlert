import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RenewalStatusBadgeProps {
  status: 'active' | 'expiring' | 'overdue';
  className?: string;
}

export function RenewalStatusBadge({ status, className }: RenewalStatusBadgeProps) {
  const variants = {
    active: "bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100",
    expiring: "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100",
    overdue: "bg-rose-100 text-rose-800 border-rose-200 hover:bg-rose-100",
  };

  const labels = {
    active: "Active",
    expiring: "Expiring Soon",
    overdue: "Overdue",
  };

  return (
    <Badge variant="outline" className={cn("px-2 py-0.5 font-medium", variants[status], className)}>
      {labels[status]}
    </Badge>
  );
}