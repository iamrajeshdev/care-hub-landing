import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Users } from "lucide-react";

const todayAppointments = [
  { time: "09:00", patient: "John Doe", department: "Cardiology", status: "confirmed" },
  { time: "10:30", patient: "Jane Smith", department: "Orthopedics", status: "pending" },
  { time: "11:00", patient: "Bob Wilson", department: "Neurology", status: "confirmed" },
  { time: "14:00", patient: "Alice Brown", department: "Pediatrics", status: "completed" },
  { time: "15:30", patient: "Charlie Davis", department: "Dermatology", status: "confirmed" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed": return "bg-success/10 text-success border-success/20";
    case "pending": return "bg-warning/10 text-warning border-warning/20";
    case "completed": return "bg-primary/10 text-primary border-primary/20";
    default: return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

export function HospitalCalendar() {
  return (
    <Card className="shadow-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-primary" />
          Today's Schedule
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {todayAppointments.map((appointment, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{appointment.time}</span>
              </div>
              <div>
                <p className="font-medium text-foreground">{appointment.patient}</p>
                <p className="text-sm text-muted-foreground">{appointment.department}</p>
              </div>
            </div>
            <Badge className={getStatusColor(appointment.status)}>
              {appointment.status}
            </Badge>
          </div>
        ))}
        
        <div className="pt-2 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>Total appointments: {todayAppointments.length}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}