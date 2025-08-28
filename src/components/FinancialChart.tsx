import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { TrendingUp, Calendar } from "lucide-react";

const yearlyData = [
  { month: "Jan", income: 28000, expenses: 15000 },
  { month: "Feb", income: 25000, expenses: 12000 },
  { month: "Mar", income: 22000, expenses: 8000 },
  { month: "Apr", income: 18000, expenses: 5000 },
  { month: "May", income: 15000, expenses: 3000 },
  { month: "Jun", income: 12000, expenses: 2000 },
  { month: "Jul", income: 10000, expenses: 1500 },
  { month: "Aug", income: 8000, expenses: 1200 },
  { month: "Sep", income: 6000, expenses: 1000 },
  { month: "Oct", income: 5000, expenses: 800 },
  { month: "Nov", income: 4000, expenses: 600 },
  { month: "Dec", income: 3500, expenses: 500 },
];

const monthlyOverview = [
  { department: "OPD", value: 45000, color: "var(--medical-opd)" },
  { department: "IPD", value: 38000, color: "var(--medical-ipd)" },
  { department: "Pharmacy", value: 25000, color: "var(--medical-pharmacy)" },
  { department: "Pathology", value: 18000, color: "var(--medical-pathology)" },
  { department: "Radiology", value: 15000, color: "var(--medical-radiology)" },
  { department: "Blood Bank", value: 8000, color: "var(--medical-opd)" },
];

export function FinancialChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Yearly Income & Expense
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={yearlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
              />
              <Line 
                type="monotone" 
                dataKey="income" 
                stroke="hsl(var(--success))" 
                strokeWidth={3}
                name="Income"
              />
              <Line 
                type="monotone" 
                dataKey="expenses" 
                stroke="hsl(var(--destructive))" 
                strokeWidth={3}
                name="Expenses"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Monthly Income Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyOverview} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="department" type="category" width={80} stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
              />
              <Bar 
                dataKey="value" 
                fill="hsl(var(--primary))"
                radius={[0, 4, 4, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}