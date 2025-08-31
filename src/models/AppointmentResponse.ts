export interface AppointmentResponse {
  id: number;
  appointmentNo: string;
  patientName: string;
  appointmentDate: string;
  appointmentTime: string;
  phone: string;
  gender: 'Male' | 'Female' | 'Other';
  doctor: string;
  department: string;
  source: 'Online' | 'Walk-in' | 'Phone';
  priority: 'High' | 'Medium' | 'Low';
  liveConsultant: 'Yes' | 'No';
  discount: number;
  fees: number;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  message?: string;
  shift?: string;
  paymentMode?: 'cash' | 'card' | 'online';
  createdAt?: string;
  updatedAt?: string;
}

export interface AppointmentListResponse {
  success: boolean;
  data: AppointmentResponse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  message?: string;
  error?: string;
}

export interface AppointmentSingleResponse {
  success: boolean;
  data: AppointmentResponse;
  message?: string;
  error?: string;
}

export interface AppointmentStatsResponse {
  success: boolean;
  data: {
    totalAppointments: number;
    confirmedAppointments: number;
    pendingAppointments: number;
    completedAppointments: number;
    cancelledAppointments: number;
    todayAppointments: number;
    upcomingAppointments: number;
    totalRevenue: number;
    averageFees: number;
    departmentStats: Array<{
      department: string;
      count: number;
      revenue: number;
    }>;
    doctorStats: Array<{
      doctor: string;
      count: number;
      revenue: number;
    }>;
  };
  message?: string;
  error?: string;
}