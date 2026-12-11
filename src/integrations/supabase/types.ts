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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      assembleias: {
        Row: {
          ata_feita: boolean
          convocatoria: string | null
          created_at: string
          data_assembleia: string | null
          dividas_nome: string | null
          dividas_path: string | null
          ficheiro_nome: string | null
          ficheiro_path: string | null
          hora: string | null
          id: string
          local_reuniao: string | null
          morada: string | null
          nif: string | null
          no_teams: boolean
          nome_condominio: string
          notas: string | null
          numero_ata: string
          ordem_nome: string | null
          ordem_path: string | null
          presencas_nome: string | null
          presencas_path: string | null
          resumo_nome: string | null
          resumo_path: string | null
          resumo_reuniao: string | null
          tipo: string | null
        }
        ComputedFields: never
        Insert: {
          ata_feita?: boolean
          convocatoria?: string | null
          created_at?: string
          data_assembleia?: string | null
          dividas_nome?: string | null
          dividas_path?: string | null
          ficheiro_nome?: string | null
          ficheiro_path?: string | null
          hora?: string | null
          id?: string
          local_reuniao?: string | null
          morada?: string | null
          nif?: string | null
          no_teams?: boolean
          nome_condominio: string
          notas?: string | null
          numero_ata?: string
          ordem_nome?: string | null
          ordem_path?: string | null
          presencas_nome?: string | null
          presencas_path?: string | null
          resumo_nome?: string | null
          resumo_path?: string | null
          resumo_reuniao?: string | null
          tipo?: string | null
        }
        Update: {
          ata_feita?: boolean
          convocatoria?: string | null
          created_at?: string
          data_assembleia?: string | null
          dividas_nome?: string | null
          dividas_path?: string | null
          ficheiro_nome?: string | null
          ficheiro_path?: string | null
          hora?: string | null
          id?: string
          local_reuniao?: string | null
          morada?: string | null
          nif?: string | null
          no_teams?: boolean
          nome_condominio?: string
          notas?: string | null
          numero_ata?: string
          ordem_nome?: string | null
          ordem_path?: string | null
          presencas_nome?: string | null
          presencas_path?: string | null
          resumo_nome?: string | null
          resumo_path?: string | null
          resumo_reuniao?: string | null
          tipo?: string | null
        }
        Relationships: []
      }
      atas: {
        Row: {
          company_id: string | null
          conteudo: string
          created_at: string
          data_assembleia: string
          form_data: Json | null
          id: string
          nome_condominio: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id?: string | null
          conteudo: string
          created_at?: string
          data_assembleia: string
          form_data?: Json | null
          id?: string
          nome_condominio: string
          updated_at?: string
        }
        Update: {
          company_id?: string | null
          conteudo?: string
          created_at?: string
          data_assembleia?: string
          form_data?: Json | null
          id?: string
          nome_condominio?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "atas_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      companies: {
        Row: {
          blocked_reason: string | null
          created_at: string
          id: string
          is_active: boolean
          monthly_price: number
          name: string
          slug: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocked_reason?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          monthly_price?: number
          name: string
          slug: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_status?: string | null
          updated_at?: string
        }
        Update: {
          blocked_reason?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          monthly_price?: number
          name?: string
          slug?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      company_formatting: {
        Row: {
          absentee_item_template: string
          absentees_intro_text: string
          agenda_item_template: string
          ai_custom_instructions: string | null
          attendance_intro_text: string
          attendance_item_template: string
          body_alignment: string
          closing_text: string
          company_id: string
          created_at: string
          debt_detail_template: string
          debt_header_template: string
          debt_quota_extra_label: string
          debt_section_intro_text: string
          debt_total_label: string
          first_line_indent: number
          font_family: string
          font_size: number
          footer_text: string | null
          header_text: string | null
          id: string
          legal_opening_text: string
          line_spacing: number
          margin_bottom: number
          margin_left: number
          margin_right: number
          margin_top: number
          morada_empresa: string | null
          nif_empresa: string | null
          nome_empresa_ata: string | null
          opening_paragraph_template: string
          paragraph_spacing_after: number
          point_paragraph_template: string
          signature_item_template: string
          signatures_title: string
          title_alignment: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          absentee_item_template?: string
          absentees_intro_text?: string
          agenda_item_template?: string
          ai_custom_instructions?: string | null
          attendance_intro_text?: string
          attendance_item_template?: string
          body_alignment?: string
          closing_text?: string
          company_id: string
          created_at?: string
          debt_detail_template?: string
          debt_header_template?: string
          debt_quota_extra_label?: string
          debt_section_intro_text?: string
          debt_total_label?: string
          first_line_indent?: number
          font_family?: string
          font_size?: number
          footer_text?: string | null
          header_text?: string | null
          id?: string
          legal_opening_text?: string
          line_spacing?: number
          margin_bottom?: number
          margin_left?: number
          margin_right?: number
          margin_top?: number
          morada_empresa?: string | null
          nif_empresa?: string | null
          nome_empresa_ata?: string | null
          opening_paragraph_template?: string
          paragraph_spacing_after?: number
          point_paragraph_template?: string
          signature_item_template?: string
          signatures_title?: string
          title_alignment?: string
          updated_at?: string
        }
        Update: {
          absentee_item_template?: string
          absentees_intro_text?: string
          agenda_item_template?: string
          ai_custom_instructions?: string | null
          attendance_intro_text?: string
          attendance_item_template?: string
          body_alignment?: string
          closing_text?: string
          company_id?: string
          created_at?: string
          debt_detail_template?: string
          debt_header_template?: string
          debt_quota_extra_label?: string
          debt_section_intro_text?: string
          debt_total_label?: string
          first_line_indent?: number
          font_family?: string
          font_size?: number
          footer_text?: string | null
          header_text?: string | null
          id?: string
          legal_opening_text?: string
          line_spacing?: number
          margin_bottom?: number
          margin_left?: number
          margin_right?: number
          margin_top?: number
          morada_empresa?: string | null
          nif_empresa?: string | null
          nome_empresa_ata?: string | null
          opening_paragraph_template?: string
          paragraph_spacing_after?: number
          point_paragraph_template?: string
          signature_item_template?: string
          signatures_title?: string
          title_alignment?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_formatting_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      company_templates: {
        Row: {
          company_id: string
          created_at: string
          id: string
          local_reuniao_padrao: string | null
          pontos_padrao: NonNullable<Json>
          presidente_mesa_padrao: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          id?: string
          local_reuniao_padrao?: string | null
          pontos_padrao?: NonNullable<Json>
          presidente_mesa_padrao?: string | null
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          id?: string
          local_reuniao_padrao?: string | null
          pontos_padrao?: NonNullable<Json>
          presidente_mesa_padrao?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "company_templates_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: true
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      condominios: {
        Row: {
          ativo: boolean
          codigo: string | null
          created_at: string
          fraccoes: number | null
          id: string
          morada: string | null
          nif: string | null
          nome: string
          zonas: string | null
        }
        ComputedFields: never
        Insert: {
          ativo?: boolean
          codigo?: string | null
          created_at?: string
          fraccoes?: number | null
          id?: string
          morada?: string | null
          nif?: string | null
          nome: string
          zonas?: string | null
        }
        Update: {
          ativo?: boolean
          codigo?: string | null
          created_at?: string
          fraccoes?: number | null
          id?: string
          morada?: string | null
          nif?: string | null
          nome?: string
          zonas?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          company_id: string
          created_at: string
          id: string
          notes: string | null
          paid_at: string | null
          reference_month: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          company_id: string
          created_at?: string
          id?: string
          notes?: string | null
          paid_at?: string | null
          reference_month: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          company_id?: string
          created_at?: string
          id?: string
          notes?: string | null
          paid_at?: string | null
          reference_month?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          company_id: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          company_id?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          company_id?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          company_id: string
          created_at: string
          created_by: string | null
          id: string
          priority: string
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
        }
        Update: {
          company_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_company_id_fkey"
            columns: ["company_id"]
            isOneToOne: false
            referencedRelation: "companies"
            referencedColumns: ["id"]
          },
        ]
      }
      ticket_messages: {
        Row: {
          created_at: string
          id: string
          is_admin_reply: boolean
          message: string
          sender_id: string | null
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_admin_reply?: boolean
          message: string
          sender_id?: string | null
          ticket_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_admin_reply?: boolean
          message?: string
          sender_id?: string | null
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_company_id: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "company_user"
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
    Enums: {
      app_role: ["admin", "company_user"],
    },
  },
} as const
