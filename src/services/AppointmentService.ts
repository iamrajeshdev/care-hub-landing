import { api } from './api';
import { Appointment } from '../models/Appointment';
import { CreateAppointmentRequest } from '../models/CreateAppointmentRequest';
import { UpdateAppointmentRequest } from '../models/UpdateAppointmentRequest';
import { ApiResponse, AppointmentFilters } from '../models/ApiResponse';
import { 
  AppointmentResponse, 
  AppointmentListResponse, 
  AppointmentSingleResponse, 
  AppointmentStatsResponse 
} from '../models/AppointmentResponse';

export class AppointmentService {
  private static readonly BASE_URL = '/appointments';

  /**
   * Get all appointments with optional filters and pagination
   */
  static async getAppointments(filters?: AppointmentFilters): Promise<AppointmentListResponse> {
    try {
      const params = new URLSearchParams();
      
      if (filters?.search) params.append('search', filters.search);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.priority) params.append('priority', filters.priority);
      if (filters?.doctor) params.append('doctor', filters.doctor);
      if (filters?.department) params.append('department', filters.department);
      if (filters?.dateFrom) params.append('dateFrom', filters.dateFrom);
      if (filters?.dateTo) params.append('dateTo', filters.dateTo);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const response = await api.get(`${this.BASE_URL}?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      throw error;
    }
  }

  /**
   * Get a single appointment by ID
   */
  static async getAppointmentById(id: number): Promise<AppointmentSingleResponse> {
    try {
      const response = await api.get(`${this.BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching appointment ${id}:`, error);
      throw error;
    }
  }

  /**
   * Create a new appointment
   */
  static async createAppointment(appointmentData: CreateAppointmentRequest): Promise<AppointmentSingleResponse> {
    try {
      const response = await api.post(this.BASE_URL, appointmentData);
      return response.data;
    } catch (error) {
      console.error('Error creating appointment:', error);
      throw error;
    }
  }

  /**
   * Update an existing appointment
   */
  static async updateAppointment(appointmentData: UpdateAppointmentRequest): Promise<AppointmentSingleResponse> {
    try {
      const { id, ...updateData } = appointmentData;
      const response = await api.put(`${this.BASE_URL}/${id}`, updateData);
      return response.data;
    } catch (error) {
      console.error(`Error updating appointment ${appointmentData.id}:`, error);
      throw error;
    }
  }

  /**
   * Delete an appointment by ID
   */
  static async deleteAppointment(id: number): Promise<ApiResponse<void>> {
    try {
      const response = await api.delete(`${this.BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting appointment ${id}:`, error);
      throw error;
    }
  }

  /**
   * Get appointments by doctor
   */
  static async getAppointmentsByDoctor(doctorId: string, filters?: Partial<AppointmentFilters>): Promise<AppointmentListResponse> {
    try {
      const params = new URLSearchParams();
      params.append('doctor', doctorId);
      
      if (filters?.dateFrom) params.append('dateFrom', filters.dateFrom);
      if (filters?.dateTo) params.append('dateTo', filters.dateTo);
      if (filters?.status) params.append('status', filters.status);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const response = await api.get(`${this.BASE_URL}?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching appointments for doctor ${doctorId}:`, error);
      throw error;
    }
  }

  /**
   * Update appointment status
   */
  static async updateAppointmentStatus(id: number, status: AppointmentResponse['status']): Promise<AppointmentSingleResponse> {
    try {
      const response = await api.patch(`${this.BASE_URL}/${id}/status`, { status });
      return response.data;
    } catch (error) {
      console.error(`Error updating appointment ${id} status:`, error);
      throw error;
    }
  }

  /**
   * Get appointment statistics
   */
  static async getAppointmentStats(dateFrom?: string, dateTo?: string): Promise<AppointmentStatsResponse> {
    try {
      const params = new URLSearchParams();
      if (dateFrom) params.append('dateFrom', dateFrom);
      if (dateTo) params.append('dateTo', dateTo);

      const response = await api.get(`${this.BASE_URL}/stats?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching appointment stats:', error);
      throw error;
    }
  }
}