export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      class_enrollments: {
        Row: {
          class_id: string
          enrolled_at: string | null
          id: string
          status: string | null
          user_id: string
        }
        Insert: {
          class_id: string
          enrolled_at?: string | null
          id?: string
          status?: string | null
          user_id: string
        }
        Update: {
          class_id?: string
          enrolled_at?: string | null
          id?: string
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_enrollments_class_id_fkey"
            columns: ["class_id"]
            isOneToOne: false
            referencedRelation: "group_classes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_enrollments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      group_classes: {
        Row: {
          created_at: string | null
          current_enrollments: number | null
          description: string
          id: string
          image_url: string | null
          instructor_name: string
          max_capacity: number | null
          name: string
          required_materials: Json | null
          schedule: string | null
          type: string
        }
        Insert: {
          created_at?: string | null
          current_enrollments?: number | null
          description: string
          id?: string
          image_url?: string | null
          instructor_name: string
          max_capacity?: number | null
          name: string
          required_materials?: Json | null
          schedule?: string | null
          type: string
        }
        Update: {
          created_at?: string | null
          current_enrollments?: number | null
          description?: string
          id?: string
          image_url?: string | null
          instructor_name?: string
          max_capacity?: number | null
          name?: string
          required_materials?: Json | null
          schedule?: string | null
          type?: string
        }
        Relationships: []
      }
      gym_locations: {
        Row: {
          address: string
          city: string
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          name: string
        }
        Insert: {
          address: string
          city: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
        }
        Update: {
          address?: string
          city?: string
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
        }
        Relationships: []
      }
      gym_points_history: {
        Row: {
          created_at: string | null
          id: string
          points_change: number
          reason: string
          related_routine_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          points_change: number
          reason: string
          related_routine_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          points_change?: number
          reason?: string
          related_routine_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gym_points_history_related_routine_id_fkey"
            columns: ["related_routine_id"]
            isOneToOne: false
            referencedRelation: "user_routines"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gym_points_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      memberships: {
        Row: {
          created_at: string | null
          description: string
          features: Json
          id: string
          name: string
          price_monthly: number
          type: string
        }
        Insert: {
          created_at?: string | null
          description: string
          features: Json
          id?: string
          name: string
          price_monthly: number
          type: string
        }
        Update: {
          created_at?: string | null
          description?: string
          features?: Json
          id?: string
          name?: string
          price_monthly?: number
          type?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          age: number
          created_at: string | null
          dni: string
          email: string
          gym_points: number | null
          id: string
          level: number | null
          medical_conditions: string | null
          phone: string
          profile_picture_url: string | null
          updated_at: string | null
          username: string
        }
        Insert: {
          age: number
          created_at?: string | null
          dni: string
          email: string
          gym_points?: number | null
          id: string
          level?: number | null
          medical_conditions?: string | null
          phone: string
          profile_picture_url?: string | null
          updated_at?: string | null
          username: string
        }
        Update: {
          age?: number
          created_at?: string | null
          dni?: string
          email?: string
          gym_points?: number | null
          id?: string
          level?: number | null
          medical_conditions?: string | null
          phone?: string
          profile_picture_url?: string | null
          updated_at?: string | null
          username?: string
        }
        Relationships: []
      }
      promotions: {
        Row: {
          created_at: string | null
          description: string
          discount_details: string
          id: string
          location_id: string
          terms: string | null
          title: string
          valid_until: string | null
        }
        Insert: {
          created_at?: string | null
          description: string
          discount_details: string
          id?: string
          location_id: string
          terms?: string | null
          title: string
          valid_until?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string
          discount_details?: string
          id?: string
          location_id?: string
          terms?: string | null
          title?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promotions_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "gym_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      qr_codes: {
        Row: {
          category: string
          code: string
          created_at: string | null
          description: string
          difficulty_level: string | null
          exercises: Json | null
          id: string
          name: string
          points_per_completion: number | null
          required_age: number | null
          total_levels: number | null
          type: string
          video_urls: Json | null
        }
        Insert: {
          category: string
          code: string
          created_at?: string | null
          description: string
          difficulty_level?: string | null
          exercises?: Json | null
          id?: string
          name: string
          points_per_completion?: number | null
          required_age?: number | null
          total_levels?: number | null
          type: string
          video_urls?: Json | null
        }
        Update: {
          category?: string
          code?: string
          created_at?: string | null
          description?: string
          difficulty_level?: string | null
          exercises?: Json | null
          id?: string
          name?: string
          points_per_completion?: number | null
          required_age?: number | null
          total_levels?: number | null
          type?: string
          video_urls?: Json | null
        }
        Relationships: []
      }
      shop_items: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_limited_time: boolean | null
          limited_time_end: string | null
          name: string
          points_cost: number
          stock_quantity: number | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_limited_time?: boolean | null
          limited_time_end?: string | null
          name: string
          points_cost: number
          stock_quantity?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_limited_time?: boolean | null
          limited_time_end?: string | null
          name?: string
          points_cost?: number
          stock_quantity?: number | null
        }
        Relationships: []
      }
      user_memberships: {
        Row: {
          auto_renewal: boolean | null
          created_at: string | null
          end_date: string
          id: string
          membership_id: string
          payment_method: string | null
          start_date: string | null
          status: string | null
          user_id: string
        }
        Insert: {
          auto_renewal?: boolean | null
          created_at?: string | null
          end_date: string
          id?: string
          membership_id: string
          payment_method?: string | null
          start_date?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          auto_renewal?: boolean | null
          created_at?: string | null
          end_date?: string
          id?: string
          membership_id?: string
          payment_method?: string | null
          start_date?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_memberships_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_memberships_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_purchases: {
        Row: {
          id: string
          item_id: string
          points_spent: number
          purchase_date: string | null
          status: string | null
          user_id: string
        }
        Insert: {
          id?: string
          item_id: string
          points_spent: number
          purchase_date?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          id?: string
          item_id?: string
          points_spent?: number
          purchase_date?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_purchases_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "shop_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_purchases_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_qr_favorites: {
        Row: {
          created_at: string | null
          id: string
          qr_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          qr_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          qr_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_qr_favorites_qr_id_fkey"
            columns: ["qr_id"]
            isOneToOne: false
            referencedRelation: "qr_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_qr_favorites_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_routines: {
        Row: {
          completed_at: string | null
          completion_percentage: number | null
          current_level: number | null
          days_streak: number | null
          id: string
          last_completed_date: string | null
          qr_id: string
          started_at: string | null
          status: string | null
          total_levels: number | null
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          completion_percentage?: number | null
          current_level?: number | null
          days_streak?: number | null
          id?: string
          last_completed_date?: string | null
          qr_id: string
          started_at?: string | null
          status?: string | null
          total_levels?: number | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          completion_percentage?: number | null
          current_level?: number | null
          days_streak?: number | null
          id?: string
          last_completed_date?: string | null
          qr_id?: string
          started_at?: string | null
          status?: string | null
          total_levels?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_routines_qr_id_fkey"
            columns: ["qr_id"]
            isOneToOne: false
            referencedRelation: "qr_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_routines_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_active_membership: { Args: { user_uuid: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
