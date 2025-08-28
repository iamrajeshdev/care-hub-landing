import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, User, Activity } from "lucide-react";

const staffData = [
  { role: "Admin", count: 1, color: "var(--medical-opd)" },
  { role: "Accountant", count: 2, color: "var(--medical-ipd)" },
  { role: "Doctor", count: 8, color: "var(--medical-pharmacy)" },
  { role: "Pharmacist", count: 3, color: "var(--medical-pathology)" },
  { role: "Pathologist", count: 2, color: "var(--medical-radiology)" },
  { role: "Radiologist", count: 1, color: "var(--medical-expenses)" },
  { role: "Receptionist", count: 4, color: "var(--medical-opd)" },
  { role: "Nurse", count: 15, color: "var(--medical-ipd)" },
];

export function StaffOverview() {
  const totalStaff = staffData.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card className="shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Users className="h-5 w-5 text-primary" />
          Staff Overview
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Activity className="h-4 w-4" />
          <span>Total: {totalStaff} members</span>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {staffData.map((staff, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: `hsl(${staff.color})` }}
              />
              <span className="text-sm font-medium text-foreground">{staff.role}</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {staff.count}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}