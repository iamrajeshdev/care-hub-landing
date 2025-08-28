import { 
  Activity, 
  Stethoscope, 
  Pill, 
  TestTube, 
  Zap, 
  Droplets, 
  Ambulance,
  Calendar,
  Users,
  FileText,
  CreditCard,
  BarChart3,
  Settings,
  Building2
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: Activity },
  { title: "Appointments", url: "/appointments", icon: Calendar },
  { title: "OPD - Out Patient", url: "/opd", icon: Stethoscope },
  { title: "IPD - In Patient", url: "/ipd", icon: Users },
  { title: "Pharmacy", url: "/pharmacy", icon: Pill },
  { title: "Pathology", url: "/pathology", icon: TestTube },
  { title: "Radiology", url: "/radiology", icon: Zap },
  { title: "Blood Bank", url: "/blood-bank", icon: Droplets },
  { title: "Ambulance", url: "/ambulance", icon: Ambulance },
  { title: "Billing", url: "/billing", icon: CreditCard },
  { title: "Reports", url: "/reports", icon: BarChart3 },
  { title: "Human Resource", url: "/hr", icon: Users },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function HospitalSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  return (
    <Sidebar className={isCollapsed ? "w-16" : "w-64"} collapsible="icon">
      <SidebarHeader className="border-b border-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-primary">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="text-lg font-semibold text-foreground">Smart Hospital</h2>
              <p className="text-sm text-muted-foreground">Management System</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:bg-accent ${
                          isActive ? "bg-accent text-accent-foreground font-medium" : "text-foreground/70"
                        }`
                      }
                    >
                      <item.icon className="h-5 w-5" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}