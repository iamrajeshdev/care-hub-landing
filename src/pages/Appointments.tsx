import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { HospitalSidebar } from "@/components/HospitalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter,
  Clock,
  User,
  Phone,
  MapPin,
  Bell,
  Users,
  List,
  MoreVertical,
  Edit,
  Trash2,
  Eye
} from "lucide-react";

const appointments = [
  {
    id: 1,
    appointmentNo: "APT001",
    patientName: "John Smith",
    appointmentDate: "2024-08-31",
    appointmentTime: "09:00 AM",
    phone: "+1 (555) 123-4567",
    gender: "Male",
    doctor: "Dr. Sarah Wilson",
    department: "Cardiology",
    source: "Online",
    priority: "High",
    liveConsultant: "Yes",
    discount: 10,
    fees: 250,
    status: "confirmed"
  },
  {
    id: 2,
    appointmentNo: "APT002", 
    patientName: "Emily Johnson",
    appointmentDate: "2024-08-31",
    appointmentTime: "10:30 AM",
    phone: "+1 (555) 987-6543",
    gender: "Female",
    doctor: "Dr. Michael Brown",
    department: "Orthopedics", 
    source: "Walk-in",
    priority: "Medium",
    liveConsultant: "No",
    discount: 5,
    fees: 300,
    status: "pending"
  },
  {
    id: 3,
    appointmentNo: "APT003",
    patientName: "Robert Davis",
    appointmentDate: "2024-08-31",
    appointmentTime: "11:15 AM",
    phone: "+1 (555) 456-7890",
    gender: "Male",
    doctor: "Dr. Jennifer Lee",
    department: "Neurology",
    source: "Phone",
    priority: "Low",
    liveConsultant: "Yes",
    discount: 0,
    fees: 400,
    status: "confirmed"
  },
  {
    id: 4,
    appointmentNo: "APT004",
    patientName: "Lisa Anderson",
    appointmentDate: "2024-08-31",
    appointmentTime: "02:00 PM",
    phone: "+1 (555) 321-0987",
    gender: "Female",
    doctor: "Dr. David Kim",
    department: "Pediatrics",
    source: "Online",
    priority: "High",
    liveConsultant: "No",
    discount: 15,
    fees: 200,
    status: "completed"
  },
  {
    id: 5,
    appointmentNo: "APT005",
    patientName: "Mark Wilson",
    appointmentDate: "2024-08-31",
    appointmentTime: "03:30 PM",
    phone: "+1 (555) 654-3210",
    gender: "Male",
    doctor: "Dr. Amanda Chen",
    department: "Dermatology",
    source: "Walk-in",
    priority: "Medium",
    liveConsultant: "Yes",
    discount: 20,
    fees: 350,
    status: "confirmed"
  }
];

const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "high": return "bg-destructive/10 text-destructive border-destructive/20";
    case "medium": return "bg-warning/10 text-warning border-warning/20";
    case "low": return "bg-success/10 text-success border-success/20";
    default: return "bg-muted/10 text-muted-foreground border-muted/20";
  }
};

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
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] = useState(false);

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
            <Card className="shadow-card">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-foreground">Appointment Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input 
                        placeholder="Search appointments..." 
                        className="pl-10 w-80 bg-muted/50 border-border focus-visible:bg-background"
                      />
                    </div>
                    <Select defaultValue="100">
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="25">25</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                        <SelectItem value="100">100</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex gap-3">
                    <Sheet open={isAddAppointmentOpen} onOpenChange={setIsAddAppointmentOpen}>
                      <SheetTrigger asChild>
                        <Button className="bg-gradient-primary hover:opacity-90">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Appointment
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="right" className="w-[50%] min-w-[500px] p-0">
                        <div className="flex flex-col h-full">
                          <SheetHeader className="px-6 py-4 border-b border-border">
                            <div className="flex items-center justify-between">
                              <SheetTitle className="text-xl font-semibold">New Patient</SheetTitle>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-primary bg-primary/10 hover:bg-primary/20"
                              >
                                + New Patient
                              </Button>
                            </div>
                          </SheetHeader>
                          
                          <div className="flex-1 p-6 overflow-y-auto">
                            <form className="space-y-6">
                              {/* Row 1: Doctor, Doctor Fees, Shift */}
                              <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="doctor" className="text-sm font-medium">
                                    Doctor <span className="text-destructive">*</span>
                                  </Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="dr-sarah">Dr. Sarah Wilson</SelectItem>
                                      <SelectItem value="dr-michael">Dr. Michael Brown</SelectItem>
                                      <SelectItem value="dr-jennifer">Dr. Jennifer Lee</SelectItem>
                                      <SelectItem value="dr-david">Dr. David Kim</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                
                                <div className="space-y-2">
                                  <Label htmlFor="doctor-fees" className="text-sm font-medium">
                                    Doctor Fees (Rs.) <span className="text-destructive">*</span>
                                  </Label>
                                  <Input id="doctor-fees" type="number" className="bg-background" />
                                </div>
                                
                                <div className="space-y-2">
                                  <Label htmlFor="shift" className="text-sm font-medium">
                                    Shift <span className="text-destructive">*</span>
                                  </Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="morning">Morning</SelectItem>
                                      <SelectItem value="afternoon">Afternoon</SelectItem>
                                      <SelectItem value="evening">Evening</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>

                              {/* Row 2: Appointment Date */}
                              <div className="space-y-2">
                                <Label htmlFor="appointment-date" className="text-sm font-medium">
                                  Appointment Date <span className="text-destructive">*</span>
                                </Label>
                                <Input id="appointment-date" type="date" className="bg-background" />
                              </div>

                              {/* Row 3: Slot, Priority, Payment Mode */}
                              <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="slot" className="text-sm font-medium">
                                    Slot <span className="text-destructive">*</span>
                                  </Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="09:00">09:00 AM</SelectItem>
                                      <SelectItem value="10:00">10:00 AM</SelectItem>
                                      <SelectItem value="11:00">11:00 AM</SelectItem>
                                      <SelectItem value="14:00">02:00 PM</SelectItem>
                                      <SelectItem value="15:00">03:00 PM</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                
                                <div className="space-y-2">
                                  <Label htmlFor="priority" className="text-sm font-medium">
                                    Appointment Priority
                                  </Label>
                                  <Select defaultValue="normal">
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="high">High</SelectItem>
                                      <SelectItem value="normal">Normal</SelectItem>
                                      <SelectItem value="low">Low</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                
                                <div className="space-y-2">
                                  <Label htmlFor="payment-mode" className="text-sm font-medium">
                                    Payment Mode
                                  </Label>
                                  <Select defaultValue="cash">
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="cash">Cash</SelectItem>
                                      <SelectItem value="card">Card</SelectItem>
                                      <SelectItem value="online">Online</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>

                              {/* Row 4: Status, Discount Percentage */}
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                  <Label htmlFor="status" className="text-sm font-medium">
                                    Status <span className="text-destructive">*</span>
                                  </Label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="confirmed">Confirmed</SelectItem>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="cancelled">Cancelled</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                
                                <div className="space-y-2">
                                  <Label htmlFor="discount" className="text-sm font-medium">
                                    Discount Percentage <span className="text-destructive">*</span>
                                  </Label>
                                  <Input id="discount" type="number" min="0" max="100" className="bg-background" />
                                </div>
                              </div>

                              {/* Message */}
                              <div className="space-y-2">
                                <Label htmlFor="message" className="text-sm font-medium">
                                  Message
                                </Label>
                                <Textarea id="message" rows={3} className="bg-background" />
                              </div>

                              {/* Live Consultant */}
                              <div className="space-y-2">
                                <Label htmlFor="live-consultant" className="text-sm font-medium">
                                  Live Consultant (On Video Conference) <span className="text-destructive">*</span>
                                </Label>
                                <Select defaultValue="no">
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="yes">Yes</SelectItem>
                                    <SelectItem value="no">No</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex gap-3 pt-4">
                                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                                  Save & Print
                                </Button>
                                <Button variant="outline" className="flex-1">
                                  Save
                                </Button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </SheetContent>
                    </Sheet>
                    <Button variant="outline">
                      <Users className="h-4 w-4 mr-2" />
                      Doctor Wise
                    </Button>
                    <Button variant="outline">
                      <List className="h-4 w-4 mr-2" />
                      Queue
                    </Button>
                  </div>
                </div>

                {/* Modern Appointments Table */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="font-semibold text-foreground">Patient Name</TableHead>
                        <TableHead className="font-semibold text-foreground">Appointment No</TableHead>
                        <TableHead className="font-semibold text-foreground">Appointment Date</TableHead>
                        <TableHead className="font-semibold text-foreground">Phone</TableHead>
                        <TableHead className="font-semibold text-foreground">Gender</TableHead>
                        <TableHead className="font-semibold text-foreground">Doctor</TableHead>
                        <TableHead className="font-semibold text-foreground">Source</TableHead>
                        <TableHead className="font-semibold text-foreground">Priority</TableHead>
                        <TableHead className="font-semibold text-foreground">Live Consultant</TableHead>
                        <TableHead className="font-semibold text-foreground">Discount (%)</TableHead>
                        <TableHead className="font-semibold text-foreground">Fees(Rs.)</TableHead>
                        <TableHead className="font-semibold text-foreground">Status</TableHead>
                        <TableHead className="font-semibold text-foreground text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {appointments.map((appointment) => (
                        <TableRow key={appointment.id} className="hover:bg-muted/30 transition-colors">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <User className="h-4 w-4 text-primary" />
                              </div>
                              <span className="font-medium text-foreground">{appointment.patientName}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-primary font-medium">{appointment.appointmentNo}</span>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium text-foreground">{appointment.appointmentDate}</div>
                              <div className="text-sm text-muted-foreground flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {appointment.appointmentTime}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-sm">
                              <Phone className="h-3 w-3 text-muted-foreground" />
                              <span>{appointment.phone}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className="text-xs">
                              {appointment.gender}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="font-medium text-foreground">{appointment.doctor}</div>
                              <div className="text-xs text-muted-foreground">{appointment.department}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {appointment.source}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={getPriorityColor(appointment.priority)}>
                              {appointment.priority}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant={appointment.liveConsultant === "Yes" ? "default" : "secondary"} 
                              className="text-xs"
                            >
                              {appointment.liveConsultant}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <span className="font-medium text-success">
                              {appointment.discount}%
                            </span>
                          </TableCell>
                          <TableCell>
                            <span className="font-semibold text-foreground">
                              ₹{appointment.fees}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(appointment.status)}>
                              {appointment.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Table Footer */}
                <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
                  <div>Records: 1 to {appointments.length}</div>
                  <div className="flex items-center gap-2">
                    <span>Showing {appointments.length} entries</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Summary Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Today's Total</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-foreground">{appointments.length}</p>
                  <p className="text-xs text-muted-foreground mt-1">Total appointments</p>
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
                  <p className="text-xs text-muted-foreground mt-1">Ready for consultation</p>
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
                  <p className="text-xs text-muted-foreground mt-1">Awaiting confirmation</p>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary">
                    ₹{appointments.reduce((sum, apt) => sum + (apt.fees * (1 - apt.discount / 100)), 0).toFixed(0)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">Total expected revenue</p>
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