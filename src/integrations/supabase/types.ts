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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      bookings: {
        Row: {
          class_name: string
          created_at: string
          date: string
          id: string
          location: string
          practitioner: string
          status: string
          time: string
          updated_at: string
          user_id: string
        }
        Insert: {
          class_name: string
          created_at?: string
          date: string
          id?: string
          location?: string
          practitioner: string
          status?: string
          time: string
          updated_at?: string
          user_id: string
        }
        Update: {
          class_name?: string
          created_at?: string
          date?: string
          id?: string
          location?: string
          practitioner?: string
          status?: string
          time?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      exercises: {
        Row: {
          created_at: string
          day_from: number
          day_to: number
          delivery: string
          description: string
          duration_minutes: number
          focus: string
          id: string
          phase: string
          sort_order: number
          steps: string[]
          title: string
          video_channel: string | null
          video_start_seconds: number
          video_title: string | null
          video_youtube_id: string | null
        }
        Insert: {
          created_at?: string
          day_from: number
          day_to: number
          delivery?: string
          description: string
          duration_minutes?: number
          focus: string
          id?: string
          phase: string
          sort_order?: number
          steps?: string[]
          title: string
          video_channel?: string | null
          video_start_seconds?: number
          video_title?: string | null
          video_youtube_id?: string | null
        }
        Update: {
          created_at?: string
          day_from?: number
          day_to?: number
          delivery?: string
          description?: string
          duration_minutes?: number
          focus?: string
          id?: string
          phase?: string
          sort_order?: number
          steps?: string[]
          title?: string
          video_channel?: string | null
          video_start_seconds?: number
          video_title?: string | null
          video_youtube_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          first_name: string
          last_name: string
          phone: string
          practice_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          first_name?: string
          last_name?: string
          phone?: string
          practice_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          first_name?: string
          last_name?: string
          phone?: string
          practice_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tracker_profiles: {
        Row: {
          desired_kg: number
          height_cm: number
          pre_pregnancy_kg: number
          updated_at: string
          user_id: string
        }
        Insert: {
          desired_kg: number
          height_cm: number
          pre_pregnancy_kg: number
          updated_at?: string
          user_id?: string
        }
        Update: {
          desired_kg?: number
          height_cm?: number
          pre_pregnancy_kg?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      weigh_ins: {
        Row: {
          created_at: string
          entry_date: string
          id: string
          user_id: string
          weight_kg: number
        }
        Insert: {
          created_at?: string
          entry_date: string
          id?: string
          user_id?: string
          weight_kg: number
        }
        Update: {
          created_at?: string
          entry_date?: string
          id?: string
          user_id?: string
          weight_kg?: number
        }
        Relationships: []
      }
      workout_days: {
        Row: {
          created_at: string
          entry_date: string
          user_id: string
        }
        Insert: {
          created_at?: string
          entry_date: string
          user_id?: string
        }
        Update: {
          created_at?: string
          entry_date?: string
          user_id?: string
        }
        Relationships: []
      }
      workouts: {
        Row: {
          created_at: string
          dose: string
          id: string
          primary_muscles: string[]
          secondary_muscles: string[]
          section: string
          sort_order: number
          steps: string[]
          title: string
          video_channel: string | null
          video_start_seconds: number
          video_title: string | null
          video_youtube_id: string | null
          workout_type: string
        }
        Insert: {
          created_at?: string
          dose: string
          id?: string
          primary_muscles?: string[]
          secondary_muscles?: string[]
          section: string
          sort_order?: number
          steps?: string[]
          title: string
          video_channel?: string | null
          video_start_seconds?: number
          video_title?: string | null
          video_youtube_id?: string | null
          workout_type: string
        }
        Update: {
          created_at?: string
          dose?: string
          id?: string
          primary_muscles?: string[]
          secondary_muscles?: string[]
          section?: string
          sort_order?: number
          steps?: string[]
          title?: string
          video_channel?: string | null
          video_start_seconds?: number
          video_title?: string | null
          video_youtube_id?: string | null
          workout_type?: string
        }
        Relationships: []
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

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
