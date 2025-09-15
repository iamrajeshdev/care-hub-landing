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
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { AppointmentService } from "@/services/AppointmentService";
import { CreateAppointmentRequest } from "@/models/CreateAppointmentRequest";
import { toast } from "@/hooks/use-toast";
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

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

// Form validation schema
const appointmentFormSchema = z.object({
  patientName: z.string().min(1, "Patient name is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  gender: z.enum(["Male", "Female", "Other"]),
  doctor: z.string().min(1, "Doctor is required"),
  department: z.string().min(1, "Department is required"), 
  appointmentDate: z.string().min(1, "Appointment date is required"),
  appointmentTime: z.string().min(1, "Appointment time is required"),
  shift: z.string().min(1, "Shift is required"),
  fees: z.number().min(0, "Fees must be greater than or equal to 0"),
  priority: z.enum(["High", "Medium", "Low"]),
  paymentMode: z.enum(["cash", "card", "online"]),
  status: z.enum(["confirmed", "pending", "completed", "cancelled"]),
  discount: z.number().min(0).max(100, "Discount must be between 0 and 100"),
  liveConsultant: z.enum(["Yes", "No"]),
  source: z.enum(["Online", "Walk-in", "Phone"]).default("Online"),
  message: z.string().optional(),
});

type AppointmentFormData = z.infer<typeof appointmentFormSchema>;

const Appointments = () => {
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AppointmentFormData>({
    resolver: zodResolver(appointmentFormSchema),
    defaultValues: {
      priority: "Medium",
      paymentMode: "cash",
      status: "confirmed",
      liveConsultant: "No",
      source: "Online",
      discount: 0,
    },
  });

  const onSubmit = async (data: AppointmentFormData) => {
    setIsSubmitting(true);
    try {
      const appointmentData: CreateAppointmentRequest = {
        patientName: data.patientName,
        phone: data.phone,
        gender: data.gender,
        doctor: data.doctor,
        department: data.department,
        appointmentDate: new Date(data.appointmentDate).toISOString(),
        appointmentTime: data.appointmentTime,
        shift: data.shift,
        fees: data.fees,
        priority: data.priority,
        paymentMode: data.paymentMode,
        status: data.status,
        discount: data.discount,
        liveConsultant: data.liveConsultant,
        source: data.source,
        message: data.message || "",
        createdAt: new Date().toISOString(),
        updatedAt: null,
      };

      const response = await AppointmentService.createAppointment(appointmentData);
      
      if (response.success) {
        toast({
          title: "Success",
          description: "Appointment created successfully!",
        });
        form.reset();
        setIsAddAppointmentOpen(false);
        // Optionally refresh the appointments list here
      }
    } catch (error) {
      console.error("Error creating appointment:", error);
      toast({
        title: "Error", 
        description: "Failed to create appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                      <SheetContent side="right" className="w-3/5 min-w-[600px] p-0">
                        <div className="flex flex-col h-full">
                          <SheetHeader className="px-6 py-4 border-b border-border">
                            <div className="flex items-center justify-between">
                              <SheetTitle className="text-xl font-semibold">New Patient</SheetTitle>                              
                            </div>
                          </SheetHeader>
                          
                          <div className="flex-1 p-6 overflow-y-auto">
                            <Form {...form}>
                              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                {/* Patient Information Section */}
                                <div className="space-y-4">
                                  <h3 className="text-lg font-semibold text-foreground border-b pb-2">Patient Information</h3>
                                  
                                  <div className="grid grid-cols-3 gap-4">
                                    <FormField
                                      control={form.control}
                                      name="patientName"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Patient Name <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <FormControl>
                                            <Input placeholder="Enter patient name" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="phone"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Phone Number <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <FormControl>
                                            <Input placeholder="Enter phone number" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="gender"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Gender <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue placeholder="Select gender" />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="Male">Male</SelectItem>
                                              <SelectItem value="Female">Female</SelectItem>
                                              <SelectItem value="Other">Other</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                  </div>
                                </div>

                                {/* Appointment Details Section */}
                                <div className="space-y-4">
                                  <h3 className="text-lg font-semibold text-foreground border-b pb-2">Appointment Details</h3>

                                  {/* Row 1: Doctor, Department, Shift */}
                                  <div className="grid grid-cols-3 gap-4">
                                    <FormField
                                      control={form.control}
                                      name="doctor"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Doctor <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue placeholder="Select doctor" />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="Dr. Sarah Wilson">Dr. Sarah Wilson</SelectItem>
                                              <SelectItem value="Dr. Michael Brown">Dr. Michael Brown</SelectItem>
                                              <SelectItem value="Dr. Jennifer Lee">Dr. Jennifer Lee</SelectItem>
                                              <SelectItem value="Dr. David Kim">Dr. David Kim</SelectItem>
                                              <SelectItem value="Dr. Amanda Chen">Dr. Amanda Chen</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="department"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Department <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue placeholder="Select department" />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="Cardiology">Cardiology</SelectItem>
                                              <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                                              <SelectItem value="Neurology">Neurology</SelectItem>
                                              <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                                              <SelectItem value="Dermatology">Dermatology</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="shift"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Shift <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue placeholder="Select shift" />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="Morning">Morning</SelectItem>
                                              <SelectItem value="Afternoon">Afternoon</SelectItem>
                                              <SelectItem value="Evening">Evening</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                  </div>

                                  {/* Row 2: Appointment Date, Time, Fees */}
                                  <div className="grid grid-cols-3 gap-4">
                                    <FormField
                                      control={form.control}
                                      name="appointmentDate"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Appointment Date <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <FormControl>
                                            <Input type="date" {...field} />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="appointmentTime"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Appointment Time <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue placeholder="Select time" />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="09:00 AM">09:00 AM</SelectItem>
                                              <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                                              <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                                              <SelectItem value="02:00 PM">02:00 PM</SelectItem>
                                              <SelectItem value="03:00 PM">03:00 PM</SelectItem>
                                              <SelectItem value="04:00 PM">04:00 PM</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="fees"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Doctor Fees (Rs.) <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <FormControl>
                                            <Input 
                                              type="number" 
                                              placeholder="Enter fees"
                                              {...field}
                                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                                            />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                  </div>

                                  {/* Row 3: Priority, Payment Mode, Status */}
                                  <div className="grid grid-cols-3 gap-4">
                                    <FormField
                                      control={form.control}
                                      name="priority"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>Appointment Priority</FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="High">High</SelectItem>
                                              <SelectItem value="Medium">Medium</SelectItem>
                                              <SelectItem value="Low">Low</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="paymentMode"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>Payment Mode</FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="cash">Cash</SelectItem>
                                              <SelectItem value="card">Card</SelectItem>
                                              <SelectItem value="online">Online</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="status"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Status <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="confirmed">Confirmed</SelectItem>
                                              <SelectItem value="pending">Pending</SelectItem>
                                              <SelectItem value="cancelled">Cancelled</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                  </div>

                                  {/* Row 4: Discount, Live Consultant */}
                                  <div className="grid grid-cols-2 gap-4">
                                    <FormField
                                      control={form.control}
                                      name="discount"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Discount Percentage <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <FormControl>
                                            <Input 
                                              type="number" 
                                              min="0" 
                                              max="100" 
                                              placeholder="Enter discount"
                                              {...field}
                                              onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                                            />
                                          </FormControl>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                    
                                    <FormField
                                      control={form.control}
                                      name="liveConsultant"
                                      render={({ field }) => (
                                        <FormItem>
                                          <FormLabel>
                                            Live Consultant (On Video Conference) <span className="text-destructive">*</span>
                                          </FormLabel>
                                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                              <SelectTrigger>
                                                <SelectValue />
                                              </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                              <SelectItem value="Yes">Yes</SelectItem>
                                              <SelectItem value="No">No</SelectItem>
                                            </SelectContent>
                                          </Select>
                                          <FormMessage />
                                        </FormItem>
                                      )}
                                    />
                                  </div>

                                  {/* Message */}
                                  <FormField
                                    control={form.control}
                                    name="message"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel>Message</FormLabel>
                                        <FormControl>
                                          <Textarea 
                                            rows={3} 
                                            placeholder="Optional message or notes"
                                            {...field} 
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-4">
                                  <Button 
                                    type="submit" 
                                    disabled={isSubmitting}
                                    className="bg-gradient-primary hover:opacity-90"
                                  >
                                    {isSubmitting ? "Saving..." : "Save"}
                                  </Button>
                                  <Button 
                                    type="button" 
                                    variant="outline" 
                                    onClick={() => setIsAddAppointmentOpen(false)}
                                    className="flex-1"
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </form>
                            </Form>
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