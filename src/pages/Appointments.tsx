import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { HospitalSidebar } from "@/components/HospitalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter,
  Clock,
  User,
  Phone,
  MapPin,
  Bell
} from "lucide-react";

const appointments = [
  {
    id: 1,
    patient: "John Smith",
    time: "09:00 AM",
    department: "Cardiology",
    doctor: "Dr. Sarah Wilson",
    status: "confirmed",
    phone: "+1 (555) 123-4567",
    type: "Consultation"
  },
  {
    id: 2,
    patient: "Emily Johnson",
    time: "10:30 AM", 
    department: "Orthopedics",
    doctor: "Dr. Michael Brown",
    status: "pending",
    phone: "+1 (555) 987-6543",
    type: "Follow-up"
  },
  {
    id: 3,
    patient: "Robert Davis",
    time: "11:15 AM",
    department: "Neurology", 
    doctor: "Dr. Jennifer Lee",
    status: "confirmed",
    phone: "+1 (555) 456-7890",
    type: "Initial Visit"
  },
  {
    id: 4,
    patient: "Lisa Anderson",
    time: "02:00 PM",
    department: "Pediatrics",
    doctor: "Dr. David Kim",
    status: "completed",
    phone: "+1 (555) 321-0987",
    type: "Consultation"
  },
  {
    id: 5,
    patient: "Mark Wilson",
    time: "03:30 PM",
    department: "Dermatology",
    doctor: "Dr. Amanda Chen",
    status: "confirmed",
    phone: "+1 (555) 654-3210",
    type: "Treatment"
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed": return "bg-success/10 text-success border-success/20";
    case "pending": return "bg-warning/10 text-warning border-warning/20";  
    case "completed": return "bg-primary/10 text-primary border-primary/20";
    case "cancelled": return "bg-destructive/10 text-destructive border-destructive/20";
    default: return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

const Appointments = () => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <HospitalSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-10 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold text-foreground">Appointments</h1>
                  <p className="text-sm text-muted-foreground">Manage patient appointments</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full text-xs"></span>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6 space-y-6">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input 
                    placeholder="Search appointments..." 
                    className="pl-10 w-80 bg-muted/50 border-0 focus-visible:bg-card"
                  />
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
              
              <Button className="bg-gradient-primary hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" />
                New Appointment
              </Button>
            </div>

            {/* Appointments Grid */}
            <div className="grid gap-4">
              {appointments.map((appointment) => (
                <Card key={appointment.id} className="shadow-card hover:shadow-elevated transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                          <User className="h-6 w-6 text-primary" />
                        </div>
                        
                        <div className="space-y-1">
                          <h3 className="font-semibold text-foreground">{appointment.patient}</h3>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{appointment.time}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              <span>{appointment.department}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="h-4 w-4" />
                              <span>{appointment.phone}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-medium text-foreground">{appointment.doctor}</p>
                          <p className="text-sm text-muted-foreground">{appointment.type}</p>
                        </div>
                        
                        <Badge className={getStatusColor(appointment.status)}>
                          {appointment.status}
                        </Badge>
                        
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Today's Total</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">{appointments.length}</p>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Confirmed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-success">
                    {appointments.filter(apt => apt.status === 'confirmed').length}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-warning">
                    {appointments.filter(apt => apt.status === 'pending').length}
                  </p>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">
                    {appointments.filter(apt => apt.status === 'completed').length}
                  </p>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Appointments;