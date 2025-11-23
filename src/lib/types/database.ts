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
          email: string
          full_name: string
          role: 'admin' | 'consultor'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role: 'admin' | 'consultor'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: 'admin' | 'consultor'
          created_at?: string
          updated_at?: string
        }
      }
      quotations: {
        Row: {
          id: string
          consultor_id: string
          client_name: string
          client_email: string
          client_phone: string
          origin: string
          destination: string
          departure_date: string
          return_date: string | null
          passengers: number
          miles_cost: number
          margin_percentage: number
          final_price: number
          profit: number
          status: 'pending' | 'sent' | 'approved' | 'rejected'
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          consultor_id: string
          client_name: string
          client_email: string
          client_phone: string
          origin: string
          destination: string
          departure_date: string
          return_date?: string | null
          passengers?: number
          miles_cost: number
          margin_percentage?: number
          final_price: number
          profit: number
          status?: 'pending' | 'sent' | 'approved' | 'rejected'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          consultor_id?: string
          client_name?: string
          client_email?: string
          client_phone?: string
          origin?: string
          destination?: string
          departure_date?: string
          return_date?: string | null
          passengers?: number
          miles_cost?: number
          margin_percentage?: number
          final_price?: number
          profit?: number
          status?: 'pending' | 'sent' | 'approved' | 'rejected'
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
