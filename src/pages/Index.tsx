import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { HospitalSidebar } from "@/components/HospitalSidebar";
import { IncomeCard } from "@/components/IncomeCard";
import { FinancialChart } from "@/components/FinancialChart";
import { StaffOverview } from "@/components/StaffOverview";
import { HospitalCalendar } from "@/components/HospitalCalendar";
import { 
  Stethoscope, 
  Users, 
  Pill, 
  TestTube, 
  Zap, 
  TrendingDown,
  Search,
  Bell,
  User
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Index = () => {
  const incomeData = [
    {
      title: "OPD Income",
      amount: "₹ 48,250",
      icon: Stethoscope,
      color: "var(--medical-opd)",
      trend: { value: "12.5%", isPositive: true }
    },
    {
      title: "IPD Income", 
      amount: "₹ 67,890",
      icon: Users,
      color: "var(--medical-ipd)",
      trend: { value: "8.3%", isPositive: true }
    },
    {
      title: "Pharmacy Income",
      amount: "₹ 23,450",
      icon: Pill,
      color: "var(--medical-pharmacy)",
      trend: { value: "15.2%", isPositive: true }
    },
    {
      title: "Pathology Income",
      amount: "₹ 18,670",
      icon: TestTube,
      color: "var(--medical-pathology)", 
      trend: { value: "5.7%", isPositive: true }
    },
    {
      title: "Radiology Income",
      amount: "₹ 15,230",
      icon: Zap,
      color: "var(--medical-radiology)",
      trend: { value: "3.1%", isPositive: true }
    },
    {
      title: "Total Expenses",
      amount: "₹ 45,680",
      icon: TrendingDown,
      color: "var(--medical-expenses)",
      trend: { value: "2.4%", isPositive: false }
    }
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <HospitalSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-10 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
              
              <div className="flex-1 flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input 
                    placeholder="Search patients, appointments..." 
                    className="pl-10 bg-muted/50 border-0 focus-visible:bg-background"
                  />
                </div>
                
                <div className="flex items-center gap-2">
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
            {/* Welcome Section */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Hospital Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                  Welcome back! Here's your hospital overview for today.
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Today</p>
                <p className="text-lg font-semibold text-foreground">
                  {new Date().toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </p>
              </div>
            </div>

            {/* Income Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {incomeData.map((item, index) => (
                <IncomeCard key={index} {...item} />
              ))}
            </div>

            {/* Charts */}
            <FinancialChart />

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <HospitalCalendar />
              </div>
              <div>
                <StaffOverview />
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
