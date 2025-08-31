import { AppointmentService } from '../services/AppointmentService';
import { AppointmentResponse, AppointmentListResponse, AppointmentSingleResponse } from '../models/AppointmentResponse';
import { CreateAppointmentRequest } from '../models/CreateAppointmentRequest';

/**
 * Example usage of AppointmentService with proper response parsing
 */
export class AppointmentServiceUsageExample {
  
  /**
   * Example: Fetch and parse list of appointments
   */
  static async fetchAppointmentsList(): Promise<AppointmentResponse[]> {
    try {
      const response: AppointmentListResponse = await AppointmentService.getAppointments({
        page: 1,
        limit: 10,
        status: 'confirmed'
      });

      if (response.success && response.data) {
        // Parse the list of appointments
        const appointments: AppointmentResponse[] = response.data;
        console.log(`Found ${appointments.length} appointments`);
        console.log(`Total appointments: ${response.pagination.total}`);
        
        return appointments;
      } else {
        throw new Error(response.error || 'Failed to fetch appointments');
      }
    } catch (error) {
      console.error('Error fetching appointments list:', error);
      throw error;
    }
  }

  /**
   * Example: Fetch and parse single appointment
   */
  static async fetchSingleAppointment(id: number): Promise<AppointmentResponse> {
    try {
      const response: AppointmentSingleResponse = await AppointmentService.getAppointmentById(id);

      if (response.success && response.data) {
        // Parse the single appointment
        const appointment: AppointmentResponse = response.data;
        console.log(`Fetched appointment: ${appointment.appointmentNo}`);
        
        return appointment;
      } else {
        throw new Error(response.error || 'Failed to fetch appointment');
      }
    } catch (error) {
      console.error(`Error fetching appointment ${id}:`, error);
      throw error;
    }
  }

  /**
   * Example: Create appointment and parse response
   */
  static async createNewAppointment(appointmentData: CreateAppointmentRequest): Promise<AppointmentResponse> {
    try {
      const response: AppointmentSingleResponse = await AppointmentService.createAppointment(appointmentData);

      if (response.success && response.data) {
        // Parse the created appointment
        const createdAppointment: AppointmentResponse = response.data;
        console.log(`Created appointment: ${createdAppointment.appointmentNo}`);
        
        return createdAppointment;
      } else {
        throw new Error(response.error || 'Failed to create appointment');
      }
    } catch (error) {
      console.error('Error creating appointment:', error);
      throw error;
    }
  }

  /**
   * Example: Search appointments with filters
   */
  static async searchAppointments(searchTerm: string): Promise<AppointmentResponse[]> {
    try {
      const response: AppointmentListResponse = await AppointmentService.getAppointments({
        search: searchTerm,
        page: 1,
        limit: 50
      });

      if (response.success && response.data) {
        const appointments: AppointmentResponse[] = response.data;
        
        // Filter and process appointments as needed
        const filteredAppointments = appointments.filter(apt => 
          apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          apt.appointmentNo.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        return filteredAppointments;
      } else {
        throw new Error(response.error || 'Failed to search appointments');
      }
    } catch (error) {
      console.error('Error searching appointments:', error);
      throw error;
    }
  }
}