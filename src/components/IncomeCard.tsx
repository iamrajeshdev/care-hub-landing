import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface IncomeCardProps {
  title: string;
  amount: string;
  icon: LucideIcon;
  color: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function IncomeCard({ title, amount, icon: Icon, color, trend }: IncomeCardProps) {
  return (
    <Card className="shadow-card hover:shadow-elevated transition-all duration-300">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold text-foreground">{amount}</p>
            {trend && (
              <div className={`flex items-center gap-1 text-sm ${
                trend.isPositive ? 'text-success' : 'text-destructive'
              }`}>
                <span>{trend.isPositive ? '↗' : '↘'}</span>
                <span>{trend.value}</span>
              </div>
            )}
          </div>
          <div 
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: `hsl(${color})` }}
          >
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}