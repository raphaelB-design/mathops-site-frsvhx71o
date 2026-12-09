// AVOID UPDATING THIS FILE DIRECTLY. It is automatically generated.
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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      authorized_users: {
        Row: {
          created_at: string
          email: string
          id: string
          is_admin: boolean | null
          role: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_admin?: boolean | null
          role?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_admin?: boolean | null
          role?: string | null
        }
        Relationships: []
      }
      candidates: {
        Row: {
          area_interest: string
          created_at: string
          cv_url: string | null
          email: string
          full_name: string
          id: string
          motivation: string
        }
        ComputedFields: never
        Insert: {
          area_interest: string
          created_at?: string
          cv_url?: string | null
          email: string
          full_name: string
          id?: string
          motivation: string
        }
        Update: {
          area_interest?: string
          created_at?: string
          cv_url?: string | null
          email?: string
          full_name?: string
          id?: string
          motivation?: string
        }
        Relationships: []
      }
      consent_log: {
        Row: {
          action: string
          analytics: boolean
          created_at: string
          id: string
          marketing: boolean
          necessary: boolean
          policy_version: string
          user_agent_category: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          action?: string
          analytics?: boolean
          created_at?: string
          id?: string
          marketing?: boolean
          necessary?: boolean
          policy_version?: string
          user_agent_category?: string | null
          visitor_id: string
        }
        Update: {
          action?: string
          analytics?: boolean
          created_at?: string
          id?: string
          marketing?: boolean
          necessary?: boolean
          policy_version?: string
          user_agent_category?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          budget_range: string | null
          challenge: string
          company_name: string
          company_size: string
          contact_name: string
          created_at: string
          email: string
          id: string
          maturity_level: string | null
          operation_details: string | null
          sector: string
          source: string
          start_timeline: string | null
          status: string
          strategic_goals: string | null
        }
        ComputedFields: never
        Insert: {
          budget_range?: string | null
          challenge: string
          company_name: string
          company_size?: string
          contact_name: string
          created_at?: string
          email: string
          id?: string
          maturity_level?: string | null
          operation_details?: string | null
          sector?: string
          source?: string
          start_timeline?: string | null
          status?: string
          strategic_goals?: string | null
        }
        Update: {
          budget_range?: string | null
          challenge?: string
          company_name?: string
          company_size?: string
          contact_name?: string
          created_at?: string
          email?: string
          id?: string
          maturity_level?: string | null
          operation_details?: string | null
          sector?: string
          source?: string
          start_timeline?: string | null
          status?: string
          strategic_goals?: string | null
        }
        Relationships: []
      }
      site_analytics: {
        Row: {
          button_location: string
          created_at: string
          event_type: string
          id: string
        }
        ComputedFields: never
        Insert: {
          button_location: string
          created_at?: string
          event_type: string
          id?: string
        }
        Update: {
          button_location?: string
          created_at?: string
          event_type?: string
          id?: string
        }
        Relationships: []
      }
      site_config: {
        Row: {
          key: string
          updated_at: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      visit_events: {
        Row: {
          country: string | null
          created_at: string
          device: string
          id: string
          path: string
          referrer_host: string | null
          viewport_width: number | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          country?: string | null
          created_at?: string
          device: string
          id?: string
          path: string
          referrer_host?: string | null
          viewport_width?: number | null
          visitor_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          device?: string
          id?: string
          path?: string
          referrer_host?: string | null
          viewport_width?: number | null
          visitor_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: { Args: Record<PropertyKey, never>; Returns: string }
      get_visit_stats: { Args: { p_days?: number }; Returns: Json }
      get_visitor_journey: {
        Args: { p_days?: number; p_visitor_id: string }
        Returns: Json
      }
      get_visitor_stats: {
        Args: { p_days?: number; p_limit?: number; p_offset?: number }
        Returns: Json
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      log_visit: {
        Args: {
          p_country?: string
          p_device?: string
          p_path: string
          p_referrer_host?: string
          p_viewport_width?: number
          p_visitor_id?: string
        }
        Returns: string
      }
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

