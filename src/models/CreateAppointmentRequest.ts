export interface CreateAppointmentRequest {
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
  shift: string;
  paymentMode: 'cash' | 'card' | 'online';
  createdAt: string;
  updatedAt: string | null;
}