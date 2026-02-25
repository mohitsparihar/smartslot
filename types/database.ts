export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      businesses: {
        Row: {
          id: string
          name: string
          slug: string
          phone: string
          address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          phone: string
          address?: string | null
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['businesses']['Insert']>
      }
      users: {
        Row: {
          id: string
          business_id: string
          role: 'owner' | 'staff'
          created_at: string
        }
        Insert: {
          id: string
          business_id: string
          role?: 'owner' | 'staff'
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }
      services: {
        Row: {
          id: string
          business_id: string
          name: string
          duration_minutes: number
          price: number
          is_active: boolean
          created_at: string
        }
        Insert: {
          id?: string
          business_id: string
          name: string
          duration_minutes: number
          price: number
          is_active?: boolean
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['services']['Insert']>
      }
      bookings: {
        Row: {
          id: string
          business_id: string
          service_id: string
          customer_name: string
          customer_phone: string
          booking_date: string
          booking_time: string
          status: 'booked' | 'cancelled' | 'completed'
          created_at: string
        }
        Insert: {
          id?: string
          business_id: string
          service_id: string
          customer_name: string
          customer_phone: string
          booking_date: string
          booking_time: string
          status?: 'booked' | 'cancelled' | 'completed'
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['bookings']['Insert']>
      }
      customers: {
        Row: {
          id: string
          business_id: string
          name: string
          phone: string
          total_visits: number
          created_at: string
        }
        Insert: {
          id?: string
          business_id: string
          name: string
          phone: string
          total_visits?: number
          created_at?: string
        }
        Update: Partial<Database['public']['Tables']['customers']['Insert']>
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
