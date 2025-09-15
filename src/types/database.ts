export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          email: string
          role: string
          avatar_url: string | null
          permissions: string[]
          access_status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          email: string
          role?: string
          avatar_url?: string | null
          permissions?: string[]
          access_status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          role?: string
          avatar_url?: string | null
          permissions?: string[]
          access_status?: string
          created_at?: string
          updated_at?: string
        }
      }
      properties: {
        Row: {
          id: number
          name: string
          address: string
          description: string | null
          total_rooms: number
          total_floors: number
          owner_id: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          address: string
          description?: string | null
          total_rooms: number
          total_floors: number
          owner_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          address?: string
          description?: string | null
          total_rooms?: number
          total_floors?: number
          owner_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      floors: {
        Row: {
          id: number
          name: string
          property_id: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          property_id: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          property_id?: number
          created_at?: string
          updated_at?: string
        }
      }
      units: {
        Row: {
          id: number
          number: string
          property_id: number
          floor_id: number
          type: string
          rent: number
          per_head_rent: number | null
          rent_frequency: string
          custom_frequency_days: number | null
          status: string
          amenities: string[]
          area: string
          description: string
          security_deposit: number
          last_maintenance_date: string
          total_beds: number
          occupied_beds: number
          sharing_type: string
          custom_sharing_type: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          number: string
          property_id: number
          floor_id: number
          type: string
          rent: number
          per_head_rent?: number | null
          rent_frequency?: string
          custom_frequency_days?: number | null
          status?: string
          amenities?: string[]
          area: string
          description: string
          security_deposit: number
          last_maintenance_date?: string
          total_beds: number
          occupied_beds?: number
          sharing_type: string
          custom_sharing_type?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          number?: string
          property_id?: number
          floor_id?: number
          type?: string
          rent?: number
          per_head_rent?: number | null
          rent_frequency?: string
          custom_frequency_days?: number | null
          status?: string
          amenities?: string[]
          area?: string
          description?: string
          security_deposit?: number
          last_maintenance_date?: string
          total_beds?: number
          occupied_beds?: number
          sharing_type?: string
          custom_sharing_type?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      beds: {
        Row: {
          id: number
          number: string
          unit_id: number
          is_occupied: boolean
          tenant_id: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          number: string
          unit_id: number
          is_occupied?: boolean
          tenant_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          number?: string
          unit_id?: number
          is_occupied?: boolean
          tenant_id?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      tenants: {
        Row: {
          id: number
          name: string
          email: string
          phone: string
          emergency_contact: string
          address: string
          id_proof_type: string
          id_proof_number: string
          occupation: string
          company: string | null
          monthly_income: number
          bed_id: number | null
          unit_id: number | null
          move_in_date: string
          move_out_date: string | null
          security_deposit: number
          monthly_rent: number
          status: string
          access_status: string
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          email: string
          phone: string
          emergency_contact: string
          address: string
          id_proof_type: string
          id_proof_number: string
          occupation: string
          company?: string | null
          monthly_income: number
          bed_id?: number | null
          unit_id?: number | null
          move_in_date: string
          move_out_date?: string | null
          security_deposit: number
          monthly_rent: number
          status?: string
          access_status?: string
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          email?: string
          phone?: string
          emergency_contact?: string
          address?: string
          id_proof_type?: string
          id_proof_number?: string
          occupation?: string
          company?: string | null
          monthly_income?: number
          bed_id?: number | null
          unit_id?: number | null
          move_in_date?: string
          move_out_date?: string | null
          security_deposit?: number
          monthly_rent?: number
          status?: string
          access_status?: string
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      tenant_fees: {
        Row: {
          id: number
          tenant_id: number
          rent_amount: number
          pending_amount: number
          paid_amount: number
          due_date: string
          status: string
          last_payment_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          tenant_id: number
          rent_amount: number
          pending_amount: number
          paid_amount?: number
          due_date: string
          status?: string
          last_payment_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          tenant_id?: number
          rent_amount?: number
          pending_amount?: number
          paid_amount?: number
          due_date?: string
          status?: string
          last_payment_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      payment_records: {
        Row: {
          id: number
          tenant_id: number
          amount: number
          date: string
          method: string
          reference: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          tenant_id: number
          amount: number
          date: string
          method: string
          reference?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          tenant_id?: number
          amount?: number
          date?: string
          method?: string
          reference?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      maintenance_requests: {
        Row: {
          id: number
          title: string
          description: string
          category: string
          priority: string
          status: string
          unit_id: number | null
          tenant_id: number | null
          assigned_to: string | null
          estimated_cost: number | null
          actual_cost: number | null
          scheduled_date: string | null
          completed_date: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          title: string
          description: string
          category: string
          priority?: string
          status?: string
          unit_id?: number | null
          tenant_id?: number | null
          assigned_to?: string | null
          estimated_cost?: number | null
          actual_cost?: number | null
          scheduled_date?: string | null
          completed_date?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          title?: string
          description?: string
          category?: string
          priority?: string
          status?: string
          unit_id?: number | null
          tenant_id?: number | null
          assigned_to?: string | null
          estimated_cost?: number | null
          actual_cost?: number | null
          scheduled_date?: string | null
          completed_date?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      suppliers: {
        Row: {
          id: number
          name: string
          contact_person: string
          phone: string
          email: string | null
          address: string
          category: string
          rating: number | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          contact_person: string
          phone: string
          email?: string | null
          address: string
          category: string
          rating?: number | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          contact_person?: string
          phone?: string
          email?: string | null
          address?: string
          category?: string
          rating?: number | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      inventory_items: {
        Row: {
          id: number
          name: string
          description: string | null
          category: string
          quantity: number
          unit: string
          cost_per_unit: number
          total_value: number
          supplier_id: number | null
          location: string
          minimum_stock_level: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          name: string
          description?: string | null
          category: string
          quantity: number
          unit: string
          cost_per_unit: number
          total_value?: number
          supplier_id?: number | null
          location: string
          minimum_stock_level?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          name?: string
          description?: string | null
          category?: string
          quantity?: number
          unit?: string
          cost_per_unit?: number
          total_value?: number
          supplier_id?: number | null
          location?: string
          minimum_stock_level?: number
          created_at?: string
          updated_at?: string
        }
      }
      mess_menus: {
        Row: {
          id: number
          date: string
          meal_type: string
          items: string[]
          cost_per_person: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          date: string
          meal_type: string
          items: string[]
          cost_per_person?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          date?: string
          meal_type?: string
          items?: string[]
          cost_per_person?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      outing_leaves: {
        Row: {
          id: number
          tenant_id: number
          type: string
          start_date: string
          end_date: string
          reason: string | null
          status: string
          approved_by: string | null
          approved_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          tenant_id: number
          type: string
          start_date: string
          end_date: string
          reason?: string | null
          status?: string
          approved_by?: string | null
          approved_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          tenant_id?: number
          type?: string
          start_date?: string
          end_date?: string
          reason?: string | null
          status?: string
          approved_by?: string | null
          approved_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: number
          sender_id: string
          recipient_id: string | null
          recipient_type: string
          subject: string | null
          content: string
          message_type: string
          priority: string
          status: string
          read_at: string | null
          parent_message_id: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          sender_id: string
          recipient_id?: string | null
          recipient_type?: string
          subject?: string | null
          content: string
          message_type?: string
          priority?: string
          status?: string
          read_at?: string | null
          parent_message_id?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          sender_id?: string
          recipient_id?: string | null
          recipient_type?: string
          subject?: string | null
          content?: string
          message_type?: string
          priority?: string
          status?: string
          read_at?: string | null
          parent_message_id?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      support_tickets: {
        Row: {
          id: number
          title: string
          description: string
          category: string
          priority: string
          status: string
          tenant_id: number | null
          assigned_to: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: number
          title: string
          description: string
          category: string
          priority?: string
          status?: string
          tenant_id?: number | null
          assigned_to?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: number
          title?: string
          description?: string
          category?: string
          priority?: string
          status?: string
          tenant_id?: number | null
          assigned_to?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}