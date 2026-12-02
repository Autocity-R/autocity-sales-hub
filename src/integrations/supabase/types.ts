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
    PostgrestVersion: "12.2.3"
  }
  public: {
    Tables: {
      agent_memory: {
        Row: {
          actief: boolean | null
          agent_name: string
          bron: string | null
          created_at: string | null
          id: string
          inhoud: string
          onderwerp: string
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actief?: boolean | null
          agent_name: string
          bron?: string | null
          created_at?: string | null
          id?: string
          inhoud: string
          onderwerp: string
          type: string
          updated_at?: string | null
        }
        Update: {
          actief?: boolean | null
          agent_name?: string
          bron?: string | null
          created_at?: string | null
          id?: string
          inhoud?: string
          onderwerp?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      ai_agent_calendar_settings: {
        Row: {
          agent_id: string
          agent_name: string
          can_check_availability: boolean | null
          can_create_appointments: boolean | null
          can_delete_appointments: boolean | null
          can_modify_appointments: boolean | null
          conflict_resolution: string | null
          created_at: string
          default_appointment_duration: number | null
          id: string
          updated_at: string
          working_days: string[] | null
          working_hours_end: string | null
          working_hours_start: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          agent_name: string
          can_check_availability?: boolean | null
          can_create_appointments?: boolean | null
          can_delete_appointments?: boolean | null
          can_modify_appointments?: boolean | null
          conflict_resolution?: string | null
          created_at?: string
          default_appointment_duration?: number | null
          id?: string
          updated_at?: string
          working_days?: string[] | null
          working_hours_end?: string | null
          working_hours_start?: string | null
        }
        Update: {
          agent_id?: string
          agent_name?: string
          can_check_availability?: boolean | null
          can_create_appointments?: boolean | null
          can_delete_appointments?: boolean | null
          can_modify_appointments?: boolean | null
          conflict_resolution?: string | null
          created_at?: string
          default_appointment_duration?: number | null
          id?: string
          updated_at?: string
          working_days?: string[] | null
          working_hours_end?: string | null
          working_hours_start?: string | null
        }
        Relationships: []
      }
      ai_agent_chat_logs: {
        Row: {
          action_taken: string | null
          ai_agent_id: string
          appointment_created: string | null
          created_at: string
          id: string
          intent_detected: string | null
          message_content: string
          message_type: string
          metadata: Json | null
          session_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_taken?: string | null
          ai_agent_id: string
          appointment_created?: string | null
          created_at?: string
          id?: string
          intent_detected?: string | null
          message_content: string
          message_type: string
          metadata?: Json | null
          session_id: string
          user_id: string
        }
        Update: {
          action_taken?: string | null
          ai_agent_id?: string
          appointment_created?: string | null
          created_at?: string
          id?: string
          intent_detected?: string | null
          message_content?: string
          message_type?: string
          metadata?: Json | null
          session_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_agent_chat_logs_ai_agent_id_fkey"
            columns: ["ai_agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_agent_chat_logs_appointment_created_fkey"
            columns: ["appointment_created"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agent_contexts: {
        Row: {
          agent_id: string
          context_type: string
          created_at: string
          id: string
          is_active: boolean | null
          priority: number | null
          query_template: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          context_type: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          priority?: number | null
          query_template: string
          updated_at?: string
        }
        Update: {
          agent_id?: string
          context_type?: string
          created_at?: string
          id?: string
          is_active?: boolean | null
          priority?: number | null
          query_template?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_agent_contexts_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agent_webhooks: {
        Row: {
          agent_id: string
          created_at: string
          headers: Json | null
          id: string
          is_active: boolean | null
          retry_count: number | null
          timeout_seconds: number | null
          updated_at: string
          webhook_name: string
          webhook_url: string
          workflow_type: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          headers?: Json | null
          id?: string
          is_active?: boolean | null
          retry_count?: number | null
          timeout_seconds?: number | null
          updated_at?: string
          webhook_name: string
          webhook_url: string
          workflow_type: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          headers?: Json | null
          id?: string
          is_active?: boolean | null
          retry_count?: number | null
          timeout_seconds?: number | null
          updated_at?: string
          webhook_name?: string
          webhook_url?: string
          workflow_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_agent_webhooks_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: true
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_agents: {
        Row: {
          capabilities: string[]
          context_settings: Json | null
          created_at: string
          created_by: string | null
          data_access_permissions: Json | null
          id: string
          is_active: boolean | null
          is_webhook_enabled: boolean | null
          name: string
          permissions: Json | null
          persona: string
          system_prompt: string
          updated_at: string
          webhook_config: Json | null
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          capabilities: string[]
          context_settings?: Json | null
          created_at?: string
          created_by?: string | null
          data_access_permissions?: Json | null
          id?: string
          is_active?: boolean | null
          is_webhook_enabled?: boolean | null
          name: string
          permissions?: Json | null
          persona: string
          system_prompt: string
          updated_at?: string
          webhook_config?: Json | null
          webhook_url?: string | null
        }
        Update: {
          capabilities?: string[]
          context_settings?: Json | null
          created_at?: string
          created_by?: string | null
          data_access_permissions?: Json | null
          id?: string
          is_active?: boolean | null
          is_webhook_enabled?: boolean | null
          name?: string
          permissions?: Json | null
          persona?: string
          system_prompt?: string
          updated_at?: string
          webhook_config?: Json | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      ai_briefings: {
        Row: {
          agent_id: string
          alerts_included: number | null
          briefing_date: string
          briefing_type: string
          content: string
          created_at: string | null
          data_snapshot: Json | null
          id: string
          is_read: boolean | null
          memories_used: number | null
          read_at: string | null
          read_by: string | null
          summary: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          alerts_included?: number | null
          briefing_date: string
          briefing_type: string
          content: string
          created_at?: string | null
          data_snapshot?: Json | null
          id?: string
          is_read?: boolean | null
          memories_used?: number | null
          read_at?: string | null
          read_by?: string | null
          summary?: string | null
        }
        Update: {
          agent_id?: string
          alerts_included?: number | null
          briefing_date?: string
          briefing_type?: string
          content?: string
          created_at?: string | null
          data_snapshot?: Json | null
          id?: string
          is_read?: boolean | null
          memories_used?: number | null
          read_at?: string | null
          read_by?: string | null
          summary?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_briefings_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_messages: {
        Row: {
          content: string
          context_items_used: Json | null
          created_at: string
          id: string
          memory_references: Json | null
          message_type: string
          processing_time_ms: number | null
          session_id: string
          webhook_response: Json | null
          webhook_triggered: boolean | null
        }
        ComputedFields: never
        Insert: {
          content: string
          context_items_used?: Json | null
          created_at?: string
          id?: string
          memory_references?: Json | null
          message_type: string
          processing_time_ms?: number | null
          session_id: string
          webhook_response?: Json | null
          webhook_triggered?: boolean | null
        }
        Update: {
          content?: string
          context_items_used?: Json | null
          created_at?: string
          id?: string
          memory_references?: Json | null
          message_type?: string
          processing_time_ms?: number | null
          session_id?: string
          webhook_response?: Json | null
          webhook_triggered?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_chat_sessions: {
        Row: {
          agent_id: string
          context: Json | null
          context_summary: string | null
          created_at: string
          ended_at: string | null
          id: string
          lead_id: string | null
          memory_context: Json | null
          session_token: string
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          context?: Json | null
          context_summary?: string | null
          created_at?: string
          ended_at?: string | null
          id?: string
          lead_id?: string | null
          memory_context?: Json | null
          session_token: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          agent_id?: string
          context?: Json | null
          context_summary?: string | null
          created_at?: string
          ended_at?: string | null
          id?: string
          lead_id?: string | null
          memory_context?: Json | null
          session_token?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_chat_sessions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_chat_sessions_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_email_processing: {
        Row: {
          competitive_mentions: Json | null
          content_summary: string | null
          created_at: string | null
          email_id: string
          email_message_id: string | null
          id: string
          intent_classification: string | null
          key_insights: Json | null
          lead_id: string | null
          lead_score: number
          processed_at: string | null
          processing_agent: string | null
          response_generated: boolean | null
          response_sent: boolean | null
          sender_email: string
          sentiment_score: number | null
          subject: string | null
          suggested_response: string | null
          urgency_level: string | null
        }
        ComputedFields: never
        Insert: {
          competitive_mentions?: Json | null
          content_summary?: string | null
          created_at?: string | null
          email_id: string
          email_message_id?: string | null
          id?: string
          intent_classification?: string | null
          key_insights?: Json | null
          lead_id?: string | null
          lead_score?: number
          processed_at?: string | null
          processing_agent?: string | null
          response_generated?: boolean | null
          response_sent?: boolean | null
          sender_email: string
          sentiment_score?: number | null
          subject?: string | null
          suggested_response?: string | null
          urgency_level?: string | null
        }
        Update: {
          competitive_mentions?: Json | null
          content_summary?: string | null
          created_at?: string | null
          email_id?: string
          email_message_id?: string | null
          id?: string
          intent_classification?: string | null
          key_insights?: Json | null
          lead_id?: string | null
          lead_score?: number
          processed_at?: string | null
          processing_agent?: string | null
          response_generated?: boolean | null
          response_sent?: boolean | null
          sender_email?: string
          sentiment_score?: number | null
          subject?: string | null
          suggested_response?: string | null
          urgency_level?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_email_processing_email_message_id_fkey"
            columns: ["email_message_id"]
            isOneToOne: false
            referencedRelation: "email_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_email_processing_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_lead_memory: {
        Row: {
          context_data: NonNullable<Json>
          context_type: string
          created_at: string
          expires_at: string | null
          id: string
          importance_score: number | null
          lead_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          context_data?: NonNullable<Json>
          context_type: string
          created_at?: string
          expires_at?: string | null
          id?: string
          importance_score?: number | null
          lead_id: string
          updated_at?: string
        }
        Update: {
          context_data?: NonNullable<Json>
          context_type?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          importance_score?: number | null
          lead_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_lead_memory_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_memory: {
        Row: {
          agent_id: string
          confidence: number | null
          created_at: string | null
          entity_name: string
          expires_at: string | null
          id: string
          insight: string
          is_active: boolean | null
          memory_type: string
          source_data: Json | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          confidence?: number | null
          created_at?: string | null
          entity_name: string
          expires_at?: string | null
          id?: string
          insight: string
          is_active?: boolean | null
          memory_type: string
          source_data?: Json | null
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          confidence?: number | null
          created_at?: string | null
          entity_name?: string
          expires_at?: string | null
          id?: string
          insight?: string
          is_active?: boolean | null
          memory_type?: string
          source_data?: Json | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_memory_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_sales_interactions: {
        Row: {
          agent_name: string | null
          ai_response: string | null
          created_at: string | null
          id: string
          input_data: NonNullable<Json>
          interaction_type: string
          outcome: string | null
          success_indicators: Json | null
          team_feedback: string | null
          team_rating: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          agent_name?: string | null
          ai_response?: string | null
          created_at?: string | null
          id?: string
          input_data: NonNullable<Json>
          interaction_type: string
          outcome?: string | null
          success_indicators?: Json | null
          team_feedback?: string | null
          team_rating?: number | null
          user_id?: string | null
        }
        Update: {
          agent_name?: string | null
          ai_response?: string | null
          created_at?: string | null
          id?: string
          input_data?: NonNullable<Json>
          interaction_type?: string
          outcome?: string | null
          success_indicators?: Json | null
          team_feedback?: string | null
          team_rating?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_webhook_logs: {
        Row: {
          agent_id: string
          created_at: string
          error_message: string | null
          id: string
          processing_time_ms: number | null
          request_payload: NonNullable<Json>
          response_payload: Json | null
          retry_attempt: number | null
          session_id: string | null
          status_code: number | null
          success: boolean | null
          webhook_id: string | null
          webhook_url: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          processing_time_ms?: number | null
          request_payload: NonNullable<Json>
          response_payload?: Json | null
          retry_attempt?: number | null
          session_id?: string | null
          status_code?: number | null
          success?: boolean | null
          webhook_id?: string | null
          webhook_url: string
        }
        Update: {
          agent_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          processing_time_ms?: number | null
          request_payload?: NonNullable<Json>
          response_payload?: Json | null
          retry_attempt?: number | null
          session_id?: string | null
          status_code?: number | null
          success?: boolean | null
          webhook_id?: string | null
          webhook_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_webhook_logs_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_webhook_logs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_chat_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_webhook_logs_webhook_id_fkey"
            columns: ["webhook_id"]
            isOneToOne: false
            referencedRelation: "ai_agent_webhooks"
            referencedColumns: ["id"]
          },
        ]
      }
      alex_conversation_memory: {
        Row: {
          beslissingen: string[] | null
          context_voor_volgende: string | null
          created_at: string | null
          datum: string
          id: string
          openstaande_vragen: string[] | null
          samenvatting: string
        }
        ComputedFields: never
        Insert: {
          beslissingen?: string[] | null
          context_voor_volgende?: string | null
          created_at?: string | null
          datum?: string
          id?: string
          openstaande_vragen?: string[] | null
          samenvatting: string
        }
        Update: {
          beslissingen?: string[] | null
          context_voor_volgende?: string | null
          created_at?: string | null
          datum?: string
          id?: string
          openstaande_vragen?: string[] | null
          samenvatting?: string
        }
        Relationships: []
      }
      alex_decisions: {
        Row: {
          adressaat: string | null
          beslissing: string
          context: string | null
          correct: boolean | null
          created_at: string | null
          datum: string
          id: string
          lering: string | null
          status: string | null
          uitkomst: string | null
          updated_at: string | null
          urgentie: string | null
        }
        ComputedFields: never
        Insert: {
          adressaat?: string | null
          beslissing: string
          context?: string | null
          correct?: boolean | null
          created_at?: string | null
          datum?: string
          id?: string
          lering?: string | null
          status?: string | null
          uitkomst?: string | null
          updated_at?: string | null
          urgentie?: string | null
        }
        Update: {
          adressaat?: string | null
          beslissing?: string
          context?: string | null
          correct?: boolean | null
          created_at?: string | null
          datum?: string
          id?: string
          lering?: string | null
          status?: string | null
          uitkomst?: string | null
          updated_at?: string | null
          urgentie?: string | null
        }
        Relationships: []
      }
      alex_hendrik_visie: {
        Row: {
          actief: boolean | null
          categorie: string
          context: string | null
          created_at: string | null
          id: string
          inzicht: string
          onderwerp: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actief?: boolean | null
          categorie: string
          context?: string | null
          created_at?: string | null
          id?: string
          inzicht: string
          onderwerp: string
          updated_at?: string | null
        }
        Update: {
          actief?: boolean | null
          categorie?: string
          context?: string | null
          created_at?: string | null
          id?: string
          inzicht?: string
          onderwerp?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      alex_insights: {
        Row: {
          aanbeveling: string | null
          agent: string | null
          correct: boolean | null
          created_at: string | null
          datum: string
          id: string
          prioriteit: string | null
          signaal: string
          type: string
          uitkomst: string | null
        }
        ComputedFields: never
        Insert: {
          aanbeveling?: string | null
          agent?: string | null
          correct?: boolean | null
          created_at?: string | null
          datum?: string
          id?: string
          prioriteit?: string | null
          signaal: string
          type: string
          uitkomst?: string | null
        }
        Update: {
          aanbeveling?: string | null
          agent?: string | null
          correct?: boolean | null
          created_at?: string | null
          datum?: string
          id?: string
          prioriteit?: string | null
          signaal?: string
          type?: string
          uitkomst?: string | null
        }
        Relationships: []
      }
      alex_market_memory: {
        Row: {
          beoordeeld_op: string | null
          bron: string | null
          categorie: string
          created_at: string | null
          geldig_tot: string | null
          geldigheid: string | null
          id: string
          impact_op_strategie: string | null
          inzicht: string
          onderwerp: string
          updated_at: string | null
          vertrouwen: number | null
        }
        ComputedFields: never
        Insert: {
          beoordeeld_op?: string | null
          bron?: string | null
          categorie: string
          created_at?: string | null
          geldig_tot?: string | null
          geldigheid?: string | null
          id?: string
          impact_op_strategie?: string | null
          inzicht: string
          onderwerp: string
          updated_at?: string | null
          vertrouwen?: number | null
        }
        Update: {
          beoordeeld_op?: string | null
          bron?: string | null
          categorie?: string
          created_at?: string | null
          geldig_tot?: string | null
          geldigheid?: string | null
          id?: string
          impact_op_strategie?: string | null
          inzicht?: string
          onderwerp?: string
          updated_at?: string | null
          vertrouwen?: number | null
        }
        Relationships: []
      }
      appointments: {
        Row: {
          ai_agent_id: string | null
          assignedto: string | null
          branch: string
          confirmationsent: boolean | null
          created_at: string
          created_by_ai: boolean | null
          createdby: string
          customeremail: string | null
          customerid: string | null
          customername: string | null
          customerphone: string | null
          description: string | null
          endtime: string
          google_calendar_id: string | null
          google_event_id: string | null
          id: string
          last_synced_at: string | null
          leadid: string | null
          location: string | null
          notes: string | null
          remindersent: boolean | null
          starttime: string
          status: string
          sync_status: string | null
          title: string
          type: string
          updated_at: string
          vehiclebrand: string | null
          vehicleid: string | null
          vehiclelicensenumber: string | null
          vehiclemodel: string | null
        }
        ComputedFields: never
        Insert: {
          ai_agent_id?: string | null
          assignedto?: string | null
          branch?: string
          confirmationsent?: boolean | null
          created_at?: string
          created_by_ai?: boolean | null
          createdby: string
          customeremail?: string | null
          customerid?: string | null
          customername?: string | null
          customerphone?: string | null
          description?: string | null
          endtime: string
          google_calendar_id?: string | null
          google_event_id?: string | null
          id?: string
          last_synced_at?: string | null
          leadid?: string | null
          location?: string | null
          notes?: string | null
          remindersent?: boolean | null
          starttime: string
          status?: string
          sync_status?: string | null
          title: string
          type: string
          updated_at?: string
          vehiclebrand?: string | null
          vehicleid?: string | null
          vehiclelicensenumber?: string | null
          vehiclemodel?: string | null
        }
        Update: {
          ai_agent_id?: string | null
          assignedto?: string | null
          branch?: string
          confirmationsent?: boolean | null
          created_at?: string
          created_by_ai?: boolean | null
          createdby?: string
          customeremail?: string | null
          customerid?: string | null
          customername?: string | null
          customerphone?: string | null
          description?: string | null
          endtime?: string
          google_calendar_id?: string | null
          google_event_id?: string | null
          id?: string
          last_synced_at?: string | null
          leadid?: string | null
          location?: string | null
          notes?: string | null
          remindersent?: boolean | null
          starttime?: string
          status?: string
          sync_status?: string | null
          title?: string
          type?: string
          updated_at?: string
          vehiclebrand?: string | null
          vehicleid?: string | null
          vehiclelicensenumber?: string | null
          vehiclemodel?: string | null
        }
        Relationships: []
      }
      bpm_huys_facturen: {
        Row: {
          bedrag: number | null
          belasting_verstuurd_op: string | null
          betaal_link: string | null
          betaald_op: string | null
          created_at: string | null
          email_verwerkt_id: string | null
          factuur_datum: string | null
          factuur_nummer: string | null
          id: string
          marco_alert_verstuurd: boolean | null
          omschrijving_type: string | null
          rapport_gedownload_op: string | null
          status: string | null
          updated_at: string | null
          vehicle_id: string | null
          verval_datum: string | null
          vin: string | null
        }
        ComputedFields: never
        Insert: {
          bedrag?: number | null
          belasting_verstuurd_op?: string | null
          betaal_link?: string | null
          betaald_op?: string | null
          created_at?: string | null
          email_verwerkt_id?: string | null
          factuur_datum?: string | null
          factuur_nummer?: string | null
          id?: string
          marco_alert_verstuurd?: boolean | null
          omschrijving_type?: string | null
          rapport_gedownload_op?: string | null
          status?: string | null
          updated_at?: string | null
          vehicle_id?: string | null
          verval_datum?: string | null
          vin?: string | null
        }
        Update: {
          bedrag?: number | null
          belasting_verstuurd_op?: string | null
          betaal_link?: string | null
          betaald_op?: string | null
          created_at?: string | null
          email_verwerkt_id?: string | null
          factuur_datum?: string | null
          factuur_nummer?: string | null
          id?: string
          marco_alert_verstuurd?: boolean | null
          omschrijving_type?: string | null
          rapport_gedownload_op?: string | null
          status?: string | null
          updated_at?: string | null
          vehicle_id?: string | null
          verval_datum?: string | null
          vin?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bpm_huys_facturen_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      bpm_huys_whatsapp_log: {
        Row: {
          aangemeld_op_tijd: boolean | null
          actie_omschrijving: string | null
          actie_vereist: boolean | null
          afzender: string | null
          bericht_datum: string
          bericht_inhoud: string | null
          bericht_type: string
          created_at: string | null
          id: string
          marco_notitie: string | null
          meldcode: string | null
          updated_at: string | null
          vehicle_id: string | null
          verwacht_aanmelding_voor: string | null
          vin: string | null
        }
        ComputedFields: never
        Insert: {
          aangemeld_op_tijd?: boolean | null
          actie_omschrijving?: string | null
          actie_vereist?: boolean | null
          afzender?: string | null
          bericht_datum?: string
          bericht_inhoud?: string | null
          bericht_type: string
          created_at?: string | null
          id?: string
          marco_notitie?: string | null
          meldcode?: string | null
          updated_at?: string | null
          vehicle_id?: string | null
          verwacht_aanmelding_voor?: string | null
          vin?: string | null
        }
        Update: {
          aangemeld_op_tijd?: boolean | null
          actie_omschrijving?: string | null
          actie_vereist?: boolean | null
          afzender?: string | null
          bericht_datum?: string
          bericht_inhoud?: string | null
          bericht_type?: string
          created_at?: string | null
          id?: string
          marco_notitie?: string | null
          meldcode?: string | null
          updated_at?: string | null
          vehicle_id?: string | null
          verwacht_aanmelding_voor?: string | null
          vin?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bpm_huys_whatsapp_log_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      branches: {
        Row: {
          address: string | null
          btw_number: string | null
          city: string | null
          code: string
          color: string | null
          company_name: string | null
          created_at: string
          email: string | null
          google_auth_email: string | null
          google_calendar_id: string | null
          iban: string | null
          id: string
          is_active: boolean
          kvk_number: string | null
          name: string
          phone: string | null
          postal_code: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          btw_number?: string | null
          city?: string | null
          code: string
          color?: string | null
          company_name?: string | null
          created_at?: string
          email?: string | null
          google_auth_email?: string | null
          google_calendar_id?: string | null
          iban?: string | null
          id?: string
          is_active?: boolean
          kvk_number?: string | null
          name: string
          phone?: string | null
          postal_code?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          btw_number?: string | null
          city?: string | null
          code?: string
          color?: string | null
          company_name?: string | null
          created_at?: string
          email?: string | null
          google_auth_email?: string | null
          google_calendar_id?: string | null
          iban?: string | null
          id?: string
          is_active?: boolean
          kvk_number?: string | null
          name?: string
          phone?: string | null
          postal_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      calendar_sync_logs: {
        Row: {
          appointment_id: string | null
          created_at: string
          error_message: string | null
          google_event_id: string | null
          id: string
          performed_by_ai_agent_id: string | null
          performed_by_user_id: string | null
          sync_action: string
          sync_data: Json | null
          sync_direction: string
          sync_status: string
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          created_at?: string
          error_message?: string | null
          google_event_id?: string | null
          id?: string
          performed_by_ai_agent_id?: string | null
          performed_by_user_id?: string | null
          sync_action: string
          sync_data?: Json | null
          sync_direction: string
          sync_status: string
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          error_message?: string | null
          google_event_id?: string | null
          id?: string
          performed_by_ai_agent_id?: string | null
          performed_by_user_id?: string | null
          sync_action?: string
          sync_data?: Json | null
          sync_direction?: string
          sync_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_sync_logs_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_sync_logs_performed_by_ai_agent_id_fkey"
            columns: ["performed_by_ai_agent_id"]
            isOneToOne: false
            referencedRelation: "ai_agents"
            referencedColumns: ["id"]
          },
        ]
      }
      checklist_access_tokens: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          token: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          token: string
          vehicle_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          token?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_access_tokens_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      company_calendar_settings: {
        Row: {
          auth_type: string | null
          auto_sync: boolean | null
          branch: string
          calendar_email: string | null
          calendar_name: string | null
          company_id: string
          conflict_resolution: string | null
          created_at: string
          google_access_token: string | null
          google_calendar_id: string | null
          google_refresh_token: string | null
          google_token_expires_at: string | null
          id: string
          managed_by_user_id: string | null
          service_account_email: string | null
          sync_direction: string | null
          sync_enabled: boolean | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_type?: string | null
          auto_sync?: boolean | null
          branch?: string
          calendar_email?: string | null
          calendar_name?: string | null
          company_id?: string
          conflict_resolution?: string | null
          created_at?: string
          google_access_token?: string | null
          google_calendar_id?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          managed_by_user_id?: string | null
          service_account_email?: string | null
          sync_direction?: string | null
          sync_enabled?: boolean | null
          updated_at?: string
        }
        Update: {
          auth_type?: string | null
          auto_sync?: boolean | null
          branch?: string
          calendar_email?: string | null
          calendar_name?: string | null
          company_id?: string
          conflict_resolution?: string | null
          created_at?: string
          google_access_token?: string | null
          google_calendar_id?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          managed_by_user_id?: string | null
          service_account_email?: string | null
          sync_direction?: string | null
          sync_enabled?: boolean | null
          updated_at?: string
        }
        Relationships: []
      }
      competitor_dealers: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          last_scrape_status: string | null
          last_scrape_vehicles_count: number | null
          last_scraped_at: string | null
          name: string
          notes: string | null
          scrape_schedule: string
          scrape_time: string
          scrape_url: string
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_scrape_status?: string | null
          last_scrape_vehicles_count?: number | null
          last_scraped_at?: string | null
          name: string
          notes?: string | null
          scrape_schedule?: string
          scrape_time?: string
          scrape_url: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_scrape_status?: string | null
          last_scrape_vehicles_count?: number | null
          last_scraped_at?: string | null
          name?: string
          notes?: string | null
          scrape_schedule?: string
          scrape_time?: string
          scrape_url?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      competitor_price_history: {
        Row: {
          id: string
          new_price: number | null
          old_price: number | null
          price_change: number | null
          recorded_at: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          new_price?: number | null
          old_price?: number | null
          price_change?: number | null
          recorded_at?: string
          vehicle_id: string
        }
        Update: {
          id?: string
          new_price?: number | null
          old_price?: number | null
          price_change?: number | null
          recorded_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "competitor_price_history_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "competitor_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      competitor_scrape_logs: {
        Row: {
          dealer_id: string
          duration_ms: number | null
          error_message: string | null
          id: string
          scraped_at: string
          status: string
          vehicles_found: number | null
          vehicles_new: number | null
          vehicles_reappeared: number | null
          vehicles_sold: number | null
        }
        ComputedFields: never
        Insert: {
          dealer_id: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          scraped_at?: string
          status?: string
          vehicles_found?: number | null
          vehicles_new?: number | null
          vehicles_reappeared?: number | null
          vehicles_sold?: number | null
        }
        Update: {
          dealer_id?: string
          duration_ms?: number | null
          error_message?: string | null
          id?: string
          scraped_at?: string
          status?: string
          vehicles_found?: number | null
          vehicles_new?: number | null
          vehicles_reappeared?: number | null
          vehicles_sold?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "competitor_scrape_logs_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "competitor_dealers"
            referencedColumns: ["id"]
          },
        ]
      }
      competitor_vehicles: {
        Row: {
          body_type: string | null
          brand: string
          build_year: number | null
          color: string | null
          consecutive_missing_scrapes: number
          created_at: string
          dealer_id: string
          external_url: string | null
          fingerprint: string
          first_seen_at: string
          fuel_type: string | null
          id: string
          image_url: string | null
          last_seen_at: string
          license_plate: string | null
          mileage: number | null
          mileage_bucket: number | null
          model: string
          price: number | null
          reappeared_count: number
          sold_at: string | null
          status: string
          total_stock_days: number
          transmission: string | null
          updated_at: string
          variant: string | null
        }
        ComputedFields: never
        Insert: {
          body_type?: string | null
          brand: string
          build_year?: number | null
          color?: string | null
          consecutive_missing_scrapes?: number
          created_at?: string
          dealer_id: string
          external_url?: string | null
          fingerprint: string
          first_seen_at?: string
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          last_seen_at?: string
          license_plate?: string | null
          mileage?: number | null
          mileage_bucket?: number | null
          model: string
          price?: number | null
          reappeared_count?: number
          sold_at?: string | null
          status?: string
          total_stock_days?: number
          transmission?: string | null
          updated_at?: string
          variant?: string | null
        }
        Update: {
          body_type?: string | null
          brand?: string
          build_year?: number | null
          color?: string | null
          consecutive_missing_scrapes?: number
          created_at?: string
          dealer_id?: string
          external_url?: string | null
          fingerprint?: string
          first_seen_at?: string
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          last_seen_at?: string
          license_plate?: string | null
          mileage?: number | null
          mileage_bucket?: number | null
          model?: string
          price?: number | null
          reappeared_count?: number
          sold_at?: string | null
          status?: string
          total_stock_days?: number
          transmission?: string | null
          updated_at?: string
          variant?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competitor_vehicles_dealer_id_fkey"
            columns: ["dealer_id"]
            isOneToOne: false
            referencedRelation: "competitor_dealers"
            referencedColumns: ["id"]
          },
        ]
      }
      contacts: {
        Row: {
          additional_emails: Json | null
          address_city: string | null
          address_number: string | null
          address_postal_code: string | null
          address_street: string | null
          company_name: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          is_car_dealer: boolean
          last_name: string
          phone: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          additional_emails?: Json | null
          address_city?: string | null
          address_number?: string | null
          address_postal_code?: string | null
          address_street?: string | null
          company_name?: string | null
          created_at?: string
          email: string
          first_name: string
          id?: string
          is_car_dealer?: boolean
          last_name: string
          phone?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          additional_emails?: Json | null
          address_city?: string | null
          address_number?: string | null
          address_postal_code?: string | null
          address_street?: string | null
          company_name?: string | null
          created_at?: string
          email?: string
          first_name?: string
          id?: string
          is_car_dealer?: boolean
          last_name?: string
          phone?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      contract_documents: {
        Row: {
          accessories: NonNullable<Json>
          administratie_notified_at: string | null
          branch: string
          btw_type: string | null
          company_snapshot: NonNullable<Json>
          contract_number: string | null
          contract_type: string
          created_at: string
          created_by: string | null
          customer_id: string | null
          customer_snapshot: NonNullable<Json>
          delivery_date: string | null
          down_payment: number | null
          financing_conditional: boolean
          financing_party: string | null
          id: string
          lms_push_status: string | null
          lms_pushed_at: string | null
          main_photo_url: string | null
          pdf_path: string | null
          registered_by: string | null
          sale_price_ex: number | null
          salesperson_email: string | null
          salesperson_id: string | null
          salesperson_name: string | null
          salesperson_signature_png: string | null
          salesperson_signature_svg: string | null
          sent_at: string | null
          signed_at: string | null
          special_terms: string | null
          status: string
          stored_at: string | null
          stored_by: string | null
          total_price: number | null
          trade_in_value: number | null
          trade_in_vehicle: Json | null
          updated_at: string
          vehicle_id: string | null
          vehicle_snapshot: NonNullable<Json>
          warranty_package: string | null
          warranty_package_name: string | null
          warranty_price: number | null
        }
        ComputedFields: never
        Insert: {
          accessories?: NonNullable<Json>
          administratie_notified_at?: string | null
          branch?: string
          btw_type?: string | null
          company_snapshot?: NonNullable<Json>
          contract_number?: string | null
          contract_type: string
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          customer_snapshot?: NonNullable<Json>
          delivery_date?: string | null
          down_payment?: number | null
          financing_conditional?: boolean
          financing_party?: string | null
          id?: string
          lms_push_status?: string | null
          lms_pushed_at?: string | null
          main_photo_url?: string | null
          pdf_path?: string | null
          registered_by?: string | null
          sale_price_ex?: number | null
          salesperson_email?: string | null
          salesperson_id?: string | null
          salesperson_name?: string | null
          salesperson_signature_png?: string | null
          salesperson_signature_svg?: string | null
          sent_at?: string | null
          signed_at?: string | null
          special_terms?: string | null
          status?: string
          stored_at?: string | null
          stored_by?: string | null
          total_price?: number | null
          trade_in_value?: number | null
          trade_in_vehicle?: Json | null
          updated_at?: string
          vehicle_id?: string | null
          vehicle_snapshot?: NonNullable<Json>
          warranty_package?: string | null
          warranty_package_name?: string | null
          warranty_price?: number | null
        }
        Update: {
          accessories?: NonNullable<Json>
          administratie_notified_at?: string | null
          branch?: string
          btw_type?: string | null
          company_snapshot?: NonNullable<Json>
          contract_number?: string | null
          contract_type?: string
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          customer_snapshot?: NonNullable<Json>
          delivery_date?: string | null
          down_payment?: number | null
          financing_conditional?: boolean
          financing_party?: string | null
          id?: string
          lms_push_status?: string | null
          lms_pushed_at?: string | null
          main_photo_url?: string | null
          pdf_path?: string | null
          registered_by?: string | null
          sale_price_ex?: number | null
          salesperson_email?: string | null
          salesperson_id?: string | null
          salesperson_name?: string | null
          salesperson_signature_png?: string | null
          salesperson_signature_svg?: string | null
          sent_at?: string | null
          signed_at?: string | null
          special_terms?: string | null
          status?: string
          stored_at?: string | null
          stored_by?: string | null
          total_price?: number | null
          trade_in_value?: number | null
          trade_in_vehicle?: Json | null
          updated_at?: string
          vehicle_id?: string | null
          vehicle_snapshot?: NonNullable<Json>
          warranty_package?: string | null
          warranty_package_name?: string | null
          warranty_price?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_documents_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contract_documents_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_number_sequences: {
        Row: {
          branch: string
          last_seq: number
          year: number
        }
        ComputedFields: never
        Insert: {
          branch: string
          last_seq?: number
          year: number
        }
        Update: {
          branch?: string
          last_seq?: number
          year?: number
        }
        Relationships: []
      }
      contract_signatures: {
        Row: {
          contract_id: string
          created_at: string
          id: string
          opened_at: string | null
          pdf_path: string | null
          signature_data: string | null
          signed_at: string | null
          signer_email: string | null
          signer_ip: string | null
          signer_name: string | null
          token: string
          token_expires_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          created_at?: string
          id?: string
          opened_at?: string | null
          pdf_path?: string | null
          signature_data?: string | null
          signed_at?: string | null
          signer_email?: string | null
          signer_ip?: string | null
          signer_name?: string | null
          token: string
          token_expires_at?: string
          updated_at?: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          id?: string
          opened_at?: string | null
          pdf_path?: string | null
          signature_data?: string | null
          signed_at?: string | null
          signer_email?: string | null
          signer_ip?: string | null
          signer_name?: string | null
          token?: string
          token_expires_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_signatures_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contract_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          branch: string
          contract_amount: number | null
          contract_number: string
          created_at: string
          customer_id: string | null
          id: string
          status: string
          type: string
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          branch?: string
          contract_amount?: number | null
          contract_number: string
          created_at?: string
          customer_id?: string | null
          id?: string
          status: string
          type: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          branch?: string
          contract_amount?: number | null
          contract_number?: string
          created_at?: string
          customer_id?: string | null
          id?: string
          status?: string
          type?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      damage_repair_records: {
        Row: {
          completed_at: string
          created_at: string
          employee_id: string | null
          employee_name: string | null
          id: string
          part_count: number
          repair_cost: number
          repaired_parts: NonNullable<Json>
          task_id: string | null
          vehicle_brand: string
          vehicle_id: string | null
          vehicle_license_number: string | null
          vehicle_model: string
          vehicle_vin: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at: string
          created_at?: string
          employee_id?: string | null
          employee_name?: string | null
          id?: string
          part_count?: number
          repair_cost?: number
          repaired_parts?: NonNullable<Json>
          task_id?: string | null
          vehicle_brand: string
          vehicle_id?: string | null
          vehicle_license_number?: string | null
          vehicle_model: string
          vehicle_vin?: string | null
        }
        Update: {
          completed_at?: string
          created_at?: string
          employee_id?: string | null
          employee_name?: string | null
          id?: string
          part_count?: number
          repair_cost?: number
          repaired_parts?: NonNullable<Json>
          task_id?: string | null
          vehicle_brand?: string
          vehicle_id?: string | null
          vehicle_license_number?: string | null
          vehicle_model?: string
          vehicle_vin?: string | null
        }
        Relationships: []
      }
      email_logs: {
        Row: {
          attachment_count: number | null
          cc_emails: string[] | null
          created_at: string | null
          error_message: string | null
          gmail_message_id: string | null
          id: string
          recipient_email: string
          sender_email: string
          sent_at: string | null
          sent_by_user_id: string | null
          status: string
          subject: string
          template_id: string | null
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          attachment_count?: number | null
          cc_emails?: string[] | null
          created_at?: string | null
          error_message?: string | null
          gmail_message_id?: string | null
          id?: string
          recipient_email: string
          sender_email: string
          sent_at?: string | null
          sent_by_user_id?: string | null
          status?: string
          subject: string
          template_id?: string | null
          vehicle_id?: string | null
        }
        Update: {
          attachment_count?: number | null
          cc_emails?: string[] | null
          created_at?: string | null
          error_message?: string | null
          gmail_message_id?: string | null
          id?: string
          recipient_email?: string
          sender_email?: string
          sent_at?: string | null
          sent_by_user_id?: string | null
          status?: string
          subject?: string
          template_id?: string | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_messages: {
        Row: {
          body: string | null
          clean_customer_message: string | null
          created_at: string
          html_body: string | null
          id: string
          is_from_customer: boolean | null
          lead_id: string | null
          message_id: string
          parsed_data: Json | null
          portal_source: string | null
          received_at: string
          recipient: string
          sender: string
          subject: string | null
          thread_id: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          clean_customer_message?: string | null
          created_at?: string
          html_body?: string | null
          id?: string
          is_from_customer?: boolean | null
          lead_id?: string | null
          message_id: string
          parsed_data?: Json | null
          portal_source?: string | null
          received_at: string
          recipient: string
          sender: string
          subject?: string | null
          thread_id?: string | null
        }
        Update: {
          body?: string | null
          clean_customer_message?: string | null
          created_at?: string
          html_body?: string | null
          id?: string
          is_from_customer?: boolean | null
          lead_id?: string | null
          message_id?: string
          parsed_data?: Json | null
          portal_source?: string | null
          received_at?: string
          recipient?: string
          sender?: string
          subject?: string | null
          thread_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_messages_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_messages_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      email_queue: {
        Row: {
          attempts: number
          created_at: string
          error_message: string | null
          id: string
          last_attempt_at: string | null
          payload: NonNullable<Json>
          retry_after: string | null
          status: string
          template_id: string | null
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          error_message?: string | null
          id?: string
          last_attempt_at?: string | null
          payload: NonNullable<Json>
          retry_after?: string | null
          status?: string
          template_id?: string | null
          vehicle_id?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          error_message?: string | null
          id?: string
          last_attempt_at?: string | null
          payload?: NonNullable<Json>
          retry_after?: string | null
          status?: string
          template_id?: string | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_queue_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_reminders: {
        Row: {
          created_at: string
          email_type: string
          id: string
          next_reminder_at: string | null
          recipient_email: string
          reminder_type: string
          sent_at: string
          status: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_type: string
          id?: string
          next_reminder_at?: string | null
          recipient_email: string
          reminder_type: string
          sent_at?: string
          status?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          email_type?: string
          id?: string
          next_reminder_at?: string | null
          recipient_email?: string
          reminder_type?: string
          sent_at?: string
          status?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_reminders_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_response_suggestions: {
        Row: {
          actual_response_sent: string | null
          created_at: string | null
          email_processing_id: string | null
          id: string
          lead_id: string | null
          modified_by_team: boolean | null
          personalization_factors: Json | null
          priority_level: string | null
          response_type: string | null
          sent_at: string | null
          suggested_response: string
          team_action: string | null
          team_modifications: string | null
          team_rating: number | null
          used_by_team: boolean | null
        }
        ComputedFields: never
        Insert: {
          actual_response_sent?: string | null
          created_at?: string | null
          email_processing_id?: string | null
          id?: string
          lead_id?: string | null
          modified_by_team?: boolean | null
          personalization_factors?: Json | null
          priority_level?: string | null
          response_type?: string | null
          sent_at?: string | null
          suggested_response: string
          team_action?: string | null
          team_modifications?: string | null
          team_rating?: number | null
          used_by_team?: boolean | null
        }
        Update: {
          actual_response_sent?: string | null
          created_at?: string | null
          email_processing_id?: string | null
          id?: string
          lead_id?: string | null
          modified_by_team?: boolean | null
          personalization_factors?: Json | null
          priority_level?: string | null
          response_type?: string | null
          sent_at?: string | null
          suggested_response?: string
          team_action?: string | null
          team_modifications?: string | null
          team_rating?: number | null
          used_by_team?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "email_response_suggestions_email_processing_id_fkey"
            columns: ["email_processing_id"]
            isOneToOne: false
            referencedRelation: "ai_email_processing"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_response_suggestions_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      email_sent_log: {
        Row: {
          created_at: string
          email_type: string
          error_message: string | null
          id: string
          recipient_email: string
          recipient_name: string | null
          sent_at: string
          sent_by: string | null
          status: string
          subject: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_type: string
          error_message?: string | null
          id?: string
          recipient_email: string
          recipient_name?: string | null
          sent_at?: string
          sent_by?: string | null
          status?: string
          subject: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          email_type?: string
          error_message?: string | null
          id?: string
          recipient_email?: string
          recipient_name?: string | null
          sent_at?: string
          sent_by?: string | null
          status?: string
          subject?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_sent_log_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_threads: {
        Row: {
          created_at: string
          first_message_date: string | null
          from_email: string | null
          id: string
          last_message_date: string | null
          lead_id: string | null
          message_count: number | null
          participants: Json | null
          status: string | null
          subject: string | null
          thread_id: string
          to_email: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          first_message_date?: string | null
          from_email?: string | null
          id?: string
          last_message_date?: string | null
          lead_id?: string | null
          message_count?: number | null
          participants?: Json | null
          status?: string | null
          subject?: string | null
          thread_id: string
          to_email?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          first_message_date?: string | null
          from_email?: string | null
          id?: string
          last_message_date?: string | null
          lead_id?: string | null
          message_count?: number | null
          participants?: Json | null
          status?: string | null
          subject?: string | null
          thread_id?: string
          to_email?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_threads_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      emma_financial_memory: {
        Row: {
          actief: boolean | null
          created_at: string | null
          geldig_tot: string | null
          id: string
          inhoud: string
          onderwerp: string
          type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          actief?: boolean | null
          created_at?: string | null
          geldig_tot?: string | null
          id?: string
          inhoud: string
          onderwerp: string
          type: string
          updated_at?: string | null
        }
        Update: {
          actief?: boolean | null
          created_at?: string | null
          geldig_tot?: string | null
          id?: string
          inhoud?: string
          onderwerp?: string
          type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      emma_openstaande_posten: {
        Row: {
          bedrag_openstaand: number
          bedrag_origineel: number
          created_at: string | null
          escalatie_verstuurd: string | null
          extern_id: string | null
          factuur_datum: string | null
          factuur_nummer: string | null
          herinnering_1_verstuurd: string | null
          herinnering_2_verstuurd: string | null
          herinnering_3_verstuurd: string | null
          id: string
          partij_email: string | null
          partij_naam: string | null
          status: string | null
          type: string
          updated_at: string | null
          vehicle_id: string | null
          vervaldatum: string | null
        }
        ComputedFields: never
        Insert: {
          bedrag_openstaand: number
          bedrag_origineel: number
          created_at?: string | null
          escalatie_verstuurd?: string | null
          extern_id?: string | null
          factuur_datum?: string | null
          factuur_nummer?: string | null
          herinnering_1_verstuurd?: string | null
          herinnering_2_verstuurd?: string | null
          herinnering_3_verstuurd?: string | null
          id?: string
          partij_email?: string | null
          partij_naam?: string | null
          status?: string | null
          type: string
          updated_at?: string | null
          vehicle_id?: string | null
          vervaldatum?: string | null
        }
        Update: {
          bedrag_openstaand?: number
          bedrag_origineel?: number
          created_at?: string | null
          escalatie_verstuurd?: string | null
          extern_id?: string | null
          factuur_datum?: string | null
          factuur_nummer?: string | null
          herinnering_1_verstuurd?: string | null
          herinnering_2_verstuurd?: string | null
          herinnering_3_verstuurd?: string | null
          id?: string
          partij_email?: string | null
          partij_naam?: string | null
          status?: string | null
          type?: string
          updated_at?: string | null
          vehicle_id?: string | null
          vervaldatum?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emma_openstaande_posten_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      emma_rapportages: {
        Row: {
          aantal_afwijkingen: number | null
          cashflow_verwacht: number | null
          created_at: string | null
          id: string
          inhoud: string
          openstaande_crediteuren: number | null
          openstaande_debiteuren: number | null
          periode_eind: string | null
          periode_start: string | null
          samenvatting: string | null
          type: string
          verstuurd_naar: string | null
          verstuurd_op: string | null
        }
        ComputedFields: never
        Insert: {
          aantal_afwijkingen?: number | null
          cashflow_verwacht?: number | null
          created_at?: string | null
          id?: string
          inhoud: string
          openstaande_crediteuren?: number | null
          openstaande_debiteuren?: number | null
          periode_eind?: string | null
          periode_start?: string | null
          samenvatting?: string | null
          type: string
          verstuurd_naar?: string | null
          verstuurd_op?: string | null
        }
        Update: {
          aantal_afwijkingen?: number | null
          cashflow_verwacht?: number | null
          created_at?: string | null
          id?: string
          inhoud?: string
          openstaande_crediteuren?: number | null
          openstaande_debiteuren?: number | null
          periode_eind?: string | null
          periode_start?: string | null
          samenvatting?: string | null
          type?: string
          verstuurd_naar?: string | null
          verstuurd_op?: string | null
        }
        Relationships: []
      }
      emma_transacties: {
        Row: {
          afwijking_bedrag: number | null
          afwijking_type: string | null
          bedrag: number
          bron: string
          btw_bedrag: number | null
          created_at: string | null
          datum: string
          emma_actie: string | null
          emma_analyse: string | null
          extern_id: string | null
          goedgekeurd_door: string | null
          goedgekeurd_op: string | null
          id: string
          match_transactie_id: string | null
          omschrijving: string | null
          partij_iban: string | null
          partij_naam: string | null
          status: string | null
          type: string
          updated_at: string | null
          valuta: string | null
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          afwijking_bedrag?: number | null
          afwijking_type?: string | null
          bedrag: number
          bron: string
          btw_bedrag?: number | null
          created_at?: string | null
          datum: string
          emma_actie?: string | null
          emma_analyse?: string | null
          extern_id?: string | null
          goedgekeurd_door?: string | null
          goedgekeurd_op?: string | null
          id?: string
          match_transactie_id?: string | null
          omschrijving?: string | null
          partij_iban?: string | null
          partij_naam?: string | null
          status?: string | null
          type: string
          updated_at?: string | null
          valuta?: string | null
          vehicle_id?: string | null
        }
        Update: {
          afwijking_bedrag?: number | null
          afwijking_type?: string | null
          bedrag?: number
          bron?: string
          btw_bedrag?: number | null
          created_at?: string | null
          datum?: string
          emma_actie?: string | null
          emma_analyse?: string | null
          extern_id?: string | null
          goedgekeurd_door?: string | null
          goedgekeurd_op?: string | null
          id?: string
          match_transactie_id?: string | null
          omschrijving?: string | null
          partij_iban?: string | null
          partij_naam?: string | null
          status?: string | null
          type?: string
          updated_at?: string | null
          valuta?: string | null
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "emma_transacties_match_transactie_id_fkey"
            columns: ["match_transactie_id"]
            isOneToOne: false
            referencedRelation: "emma_transacties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emma_transacties_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      exact_online_cache: {
        Row: {
          cache_key: string
          created_at: string | null
          data: NonNullable<Json>
          division_code: string | null
          entity_type: string
          expires_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          cache_key: string
          created_at?: string | null
          data: NonNullable<Json>
          division_code?: string | null
          entity_type: string
          expires_at: string
          id?: string
        }
        Update: {
          cache_key?: string
          created_at?: string | null
          data?: NonNullable<Json>
          division_code?: string | null
          entity_type?: string
          expires_at?: string
          id?: string
        }
        Relationships: []
      }
      exact_online_sync_status: {
        Row: {
          created_at: string | null
          division_code: string | null
          entity_type: string
          error_message: string | null
          id: string
          last_sync: string | null
          records_processed: number | null
          sync_duration_ms: number | null
          sync_status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          division_code?: string | null
          entity_type: string
          error_message?: string | null
          id?: string
          last_sync?: string | null
          records_processed?: number | null
          sync_duration_ms?: number | null
          sync_status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          division_code?: string | null
          entity_type?: string
          error_message?: string | null
          id?: string
          last_sync?: string | null
          records_processed?: number | null
          sync_duration_ms?: number | null
          sync_status?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      exact_online_tokens: {
        Row: {
          access_token: string
          company_name: string | null
          created_at: string | null
          division_code: string | null
          expires_at: string
          id: string
          refresh_token: string
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          company_name?: string | null
          created_at?: string | null
          division_code?: string | null
          expires_at: string
          id?: string
          refresh_token: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          access_token?: string
          company_name?: string | null
          created_at?: string | null
          division_code?: string | null
          expires_at?: string
          id?: string
          refresh_token?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      garantie_agent_chats: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          thread_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          thread_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          thread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "garantie_agent_chats_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "garantie_email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      garantie_email_threads: {
        Row: {
          aantal_emails: number | null
          case_samenvatting: string | null
          created_at: string | null
          eerste_email_op: string | null
          garantie_type: string | null
          id: string
          klant_email: string
          klant_naam: string | null
          laatste_email_op: string | null
          onderwerp: string | null
          sara_beslissing: string | null
          thread_status: string | null
          updated_at: string | null
          vehicle_id: string | null
          voertuig_info: string | null
          warranty_claim_id: string | null
        }
        ComputedFields: never
        Insert: {
          aantal_emails?: number | null
          case_samenvatting?: string | null
          created_at?: string | null
          eerste_email_op?: string | null
          garantie_type?: string | null
          id?: string
          klant_email: string
          klant_naam?: string | null
          laatste_email_op?: string | null
          onderwerp?: string | null
          sara_beslissing?: string | null
          thread_status?: string | null
          updated_at?: string | null
          vehicle_id?: string | null
          voertuig_info?: string | null
          warranty_claim_id?: string | null
        }
        Update: {
          aantal_emails?: number | null
          case_samenvatting?: string | null
          created_at?: string | null
          eerste_email_op?: string | null
          garantie_type?: string | null
          id?: string
          klant_email?: string
          klant_naam?: string | null
          laatste_email_op?: string | null
          onderwerp?: string | null
          sara_beslissing?: string | null
          thread_status?: string | null
          updated_at?: string | null
          vehicle_id?: string | null
          voertuig_info?: string | null
          warranty_claim_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "garantie_email_threads_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "garantie_email_threads_warranty_claim_id_fkey"
            columns: ["warranty_claim_id"]
            isOneToOne: false
            referencedRelation: "warranty_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      garantie_emails: {
        Row: {
          body: string | null
          created_at: string | null
          definitieve_reactie: string | null
          gelezen: boolean | null
          gmail_message_id: string | null
          id: string
          message_id: string | null
          reactie_status: string | null
          received_at: string
          richting: string
          sara_analyse: string | null
          sara_beslissing: string | null
          sara_reactie_voorstel: string | null
          sender: string
          sender_email: string
          subject: string | null
          thread_id: string
          verstuurd_door: string | null
          verstuurd_op: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string | null
          definitieve_reactie?: string | null
          gelezen?: boolean | null
          gmail_message_id?: string | null
          id?: string
          message_id?: string | null
          reactie_status?: string | null
          received_at: string
          richting: string
          sara_analyse?: string | null
          sara_beslissing?: string | null
          sara_reactie_voorstel?: string | null
          sender: string
          sender_email: string
          subject?: string | null
          thread_id: string
          verstuurd_door?: string | null
          verstuurd_op?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string | null
          definitieve_reactie?: string | null
          gelezen?: boolean | null
          gmail_message_id?: string | null
          id?: string
          message_id?: string | null
          reactie_status?: string | null
          received_at?: string
          richting?: string
          sara_analyse?: string | null
          sara_beslissing?: string | null
          sara_reactie_voorstel?: string | null
          sender?: string
          sender_email?: string
          subject?: string | null
          thread_id?: string
          verstuurd_door?: string | null
          verstuurd_op?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "garantie_emails_thread_id_fkey"
            columns: ["thread_id"]
            isOneToOne: false
            referencedRelation: "garantie_email_threads"
            referencedColumns: ["id"]
          },
        ]
      }
      intake_damages: {
        Row: {
          aanbevolen_actie: string | null
          afmeting_cm: number | null
          bbox: Json | null
          claim_potential: boolean | null
          closeup_screenshot_url: string | null
          confidence: string
          created_at: string
          damage_code: string
          detectie_bewijs: string | null
          detectie_blok: string | null
          ernst: string | null
          frame_referentie: string | null
          frame_screenshot_url: string | null
          geschatte_kosten_max: number | null
          geschatte_kosten_min: number | null
          id: string
          in_taxatierapport: boolean | null
          inspection_id: string
          locatie: string
          prioriteit: string | null
          redenering: string | null
          task_status: string | null
          type: string | null
        }
        ComputedFields: never
        Insert: {
          aanbevolen_actie?: string | null
          afmeting_cm?: number | null
          bbox?: Json | null
          claim_potential?: boolean | null
          closeup_screenshot_url?: string | null
          confidence?: string
          created_at?: string
          damage_code: string
          detectie_bewijs?: string | null
          detectie_blok?: string | null
          ernst?: string | null
          frame_referentie?: string | null
          frame_screenshot_url?: string | null
          geschatte_kosten_max?: number | null
          geschatte_kosten_min?: number | null
          id?: string
          in_taxatierapport?: boolean | null
          inspection_id: string
          locatie: string
          prioriteit?: string | null
          redenering?: string | null
          task_status?: string | null
          type?: string | null
        }
        Update: {
          aanbevolen_actie?: string | null
          afmeting_cm?: number | null
          bbox?: Json | null
          claim_potential?: boolean | null
          closeup_screenshot_url?: string | null
          confidence?: string
          created_at?: string
          damage_code?: string
          detectie_bewijs?: string | null
          detectie_blok?: string | null
          ernst?: string | null
          frame_referentie?: string | null
          frame_screenshot_url?: string | null
          geschatte_kosten_max?: number | null
          geschatte_kosten_min?: number | null
          id?: string
          in_taxatierapport?: boolean | null
          inspection_id?: string
          locatie?: string
          prioriteit?: string | null
          redenering?: string | null
          task_status?: string | null
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intake_damages_inspection_id_fkey"
            columns: ["inspection_id"]
            isOneToOne: false
            referencedRelation: "intake_inspections"
            referencedColumns: ["id"]
          },
        ]
      }
      intake_inspections: {
        Row: {
          api_cost_usd: number | null
          categorie: string | null
          categorie_reden: string | null
          claim_aanbevolen: boolean | null
          claim_waarde: number | null
          created_at: string
          created_by_name: string | null
          created_by_user_id: string | null
          deleted_at: string | null
          error_message: string | null
          frames_extracted: number | null
          id: string
          pdf_generated_at: string | null
          pdf_url: string | null
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by_user_id: string | null
          robin_analyse: Json | null
          samenvatting_team: string | null
          schade_count: number | null
          status: string
          taxatie_check_result: string | null
          taxatie_pdf_url: string | null
          totale_kosten_max: number | null
          totale_kosten_min: number | null
          vehicle_brand: string | null
          vehicle_id: string
          vehicle_license: string | null
          vehicle_mileage: number | null
          vehicle_model: string | null
          vehicle_year: number | null
          video_duration_seconds: number | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          api_cost_usd?: number | null
          categorie?: string | null
          categorie_reden?: string | null
          claim_aanbevolen?: boolean | null
          claim_waarde?: number | null
          created_at?: string
          created_by_name?: string | null
          created_by_user_id?: string | null
          deleted_at?: string | null
          error_message?: string | null
          frames_extracted?: number | null
          id?: string
          pdf_generated_at?: string | null
          pdf_url?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          robin_analyse?: Json | null
          samenvatting_team?: string | null
          schade_count?: number | null
          status?: string
          taxatie_check_result?: string | null
          taxatie_pdf_url?: string | null
          totale_kosten_max?: number | null
          totale_kosten_min?: number | null
          vehicle_brand?: string | null
          vehicle_id: string
          vehicle_license?: string | null
          vehicle_mileage?: number | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          video_duration_seconds?: number | null
          video_url?: string | null
        }
        Update: {
          api_cost_usd?: number | null
          categorie?: string | null
          categorie_reden?: string | null
          claim_aanbevolen?: boolean | null
          claim_waarde?: number | null
          created_at?: string
          created_by_name?: string | null
          created_by_user_id?: string | null
          deleted_at?: string | null
          error_message?: string | null
          frames_extracted?: number | null
          id?: string
          pdf_generated_at?: string | null
          pdf_url?: string | null
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by_user_id?: string | null
          robin_analyse?: Json | null
          samenvatting_team?: string | null
          schade_count?: number | null
          status?: string
          taxatie_check_result?: string | null
          taxatie_pdf_url?: string | null
          totale_kosten_max?: number | null
          totale_kosten_min?: number | null
          vehicle_brand?: string | null
          vehicle_id?: string
          vehicle_license?: string | null
          vehicle_mileage?: number | null
          vehicle_model?: string | null
          vehicle_year?: number | null
          video_duration_seconds?: number | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "intake_inspections_created_by_user_id_fkey"
            columns: ["created_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_inspections_reviewed_by_user_id_fkey"
            columns: ["reviewed_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "intake_inspections_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      jpcars_diagnose_resultaat: {
        Row: {
          created_at: string | null
          id: number
          resultaat: Json | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: never
          resultaat?: Json | null
        }
        Update: {
          created_at?: string | null
          id?: never
          resultaat?: Json | null
        }
        Relationships: []
      }
      jpcars_market_history: {
        Row: {
          apr: number | null
          clicks: number | null
          id: string
          license_plate: string
          price_local: number | null
          rank_current: number | null
          recorded_at: string | null
          stat_leads: number | null
          stat_sold_count: number | null
          stock_days: number | null
          value: number | null
        }
        ComputedFields: never
        Insert: {
          apr?: number | null
          clicks?: number | null
          id?: string
          license_plate: string
          price_local?: number | null
          rank_current?: number | null
          recorded_at?: string | null
          stat_leads?: number | null
          stat_sold_count?: number | null
          stock_days?: number | null
          value?: number | null
        }
        Update: {
          apr?: number | null
          clicks?: number | null
          id?: string
          license_plate?: string
          price_local?: number | null
          rank_current?: number | null
          recorded_at?: string | null
          stat_leads?: number | null
          stat_sold_count?: number | null
          stock_days?: number | null
          value?: number | null
        }
        Relationships: []
      }
      jpcars_voorraad_monitor: {
        Row: {
          apr: number | null
          apr_breakdown: Json | null
          body: string | null
          build: number | null
          clicks: number | null
          color: string | null
          competitive_set_size: number | null
          created_at: string | null
          days_hidden: number | null
          days_since_proposal: number | null
          days_to_show: number | null
          fuel: string | null
          gear: string | null
          hp: number | null
          id: string
          license_plate: string
          location_name: string | null
          make: string | null
          model: string | null
          model_year: number | null
          options: Json | null
          price_catalog: number | null
          price_history_amount_1: number | null
          price_history_amount_2: number | null
          price_history_amount_3: number | null
          price_history_date_1: string | null
          price_history_date_2: string | null
          price_history_date_3: string | null
          price_local: number | null
          price_purchase: number | null
          price_sensitivity: number | null
          price_warning: number | null
          rank_current: number | null
          rank_target: number | null
          rank_target_perc: number | null
          raw_data: Json | null
          reference_code: string | null
          stat_discounts: number | null
          stat_leads: number | null
          stat_sold_count: number | null
          stat_stock_count: number | null
          stat_turnover_ext: number | null
          stat_turnover_int: number | null
          stock_days: number | null
          stock_days_average: number | null
          stock_days_average_in_stock: number | null
          supply_type: string | null
          synced_at: string | null
          tdc: number | null
          thumbs_down_days: number | null
          value: number | null
          value_sold: number | null
          value_stock: number | null
          vin: string | null
          vvp_25: number | null
          vvp_5: number | null
          vvp_50: number | null
          vvp_75: number | null
          vvp_95: number | null
          window_size: number | null
          window_size_own: number | null
        }
        ComputedFields: never
        Insert: {
          apr?: number | null
          apr_breakdown?: Json | null
          body?: string | null
          build?: number | null
          clicks?: number | null
          color?: string | null
          competitive_set_size?: number | null
          created_at?: string | null
          days_hidden?: number | null
          days_since_proposal?: number | null
          days_to_show?: number | null
          fuel?: string | null
          gear?: string | null
          hp?: number | null
          id?: string
          license_plate: string
          location_name?: string | null
          make?: string | null
          model?: string | null
          model_year?: number | null
          options?: Json | null
          price_catalog?: number | null
          price_history_amount_1?: number | null
          price_history_amount_2?: number | null
          price_history_amount_3?: number | null
          price_history_date_1?: string | null
          price_history_date_2?: string | null
          price_history_date_3?: string | null
          price_local?: number | null
          price_purchase?: number | null
          price_sensitivity?: number | null
          price_warning?: number | null
          rank_current?: number | null
          rank_target?: number | null
          rank_target_perc?: number | null
          raw_data?: Json | null
          reference_code?: string | null
          stat_discounts?: number | null
          stat_leads?: number | null
          stat_sold_count?: number | null
          stat_stock_count?: number | null
          stat_turnover_ext?: number | null
          stat_turnover_int?: number | null
          stock_days?: number | null
          stock_days_average?: number | null
          stock_days_average_in_stock?: number | null
          supply_type?: string | null
          synced_at?: string | null
          tdc?: number | null
          thumbs_down_days?: number | null
          value?: number | null
          value_sold?: number | null
          value_stock?: number | null
          vin?: string | null
          vvp_25?: number | null
          vvp_5?: number | null
          vvp_50?: number | null
          vvp_75?: number | null
          vvp_95?: number | null
          window_size?: number | null
          window_size_own?: number | null
        }
        Update: {
          apr?: number | null
          apr_breakdown?: Json | null
          body?: string | null
          build?: number | null
          clicks?: number | null
          color?: string | null
          competitive_set_size?: number | null
          created_at?: string | null
          days_hidden?: number | null
          days_since_proposal?: number | null
          days_to_show?: number | null
          fuel?: string | null
          gear?: string | null
          hp?: number | null
          id?: string
          license_plate?: string
          location_name?: string | null
          make?: string | null
          model?: string | null
          model_year?: number | null
          options?: Json | null
          price_catalog?: number | null
          price_history_amount_1?: number | null
          price_history_amount_2?: number | null
          price_history_amount_3?: number | null
          price_history_date_1?: string | null
          price_history_date_2?: string | null
          price_history_date_3?: string | null
          price_local?: number | null
          price_purchase?: number | null
          price_sensitivity?: number | null
          price_warning?: number | null
          rank_current?: number | null
          rank_target?: number | null
          rank_target_perc?: number | null
          raw_data?: Json | null
          reference_code?: string | null
          stat_discounts?: number | null
          stat_leads?: number | null
          stat_sold_count?: number | null
          stat_stock_count?: number | null
          stat_turnover_ext?: number | null
          stat_turnover_int?: number | null
          stock_days?: number | null
          stock_days_average?: number | null
          stock_days_average_in_stock?: number | null
          supply_type?: string | null
          synced_at?: string | null
          tdc?: number | null
          thumbs_down_days?: number | null
          value?: number | null
          value_sold?: number | null
          value_stock?: number | null
          vin?: string | null
          vvp_25?: number | null
          vvp_5?: number | null
          vvp_50?: number | null
          vvp_75?: number | null
          vvp_95?: number | null
          window_size?: number | null
          window_size_own?: number | null
        }
        Relationships: []
      }
      lead_scoring_history: {
        Row: {
          engagement_score: number | null
          id: string
          lead_id: string
          match_score: number | null
          new_score: number
          previous_score: number | null
          scored_at: string | null
          scored_by_agent: string | null
          scoring_factors: Json | null
          scoring_reason: string | null
          sentiment_score: number | null
          urgency_score: number | null
        }
        ComputedFields: never
        Insert: {
          engagement_score?: number | null
          id?: string
          lead_id: string
          match_score?: number | null
          new_score: number
          previous_score?: number | null
          scored_at?: string | null
          scored_by_agent?: string | null
          scoring_factors?: Json | null
          scoring_reason?: string | null
          sentiment_score?: number | null
          urgency_score?: number | null
        }
        Update: {
          engagement_score?: number | null
          id?: string
          lead_id?: string
          match_score?: number | null
          new_score?: number
          previous_score?: number | null
          scored_at?: string | null
          scored_by_agent?: string | null
          scoring_factors?: Json | null
          scoring_reason?: string | null
          sentiment_score?: number | null
          urgency_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_scoring_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          assigned_to: string | null
          branch: string
          created_at: string
          email: string | null
          email_thread_id: string | null
          first_name: string | null
          id: string
          intent_classification: string | null
          interested_vehicle: string | null
          last_ai_analysis: string | null
          last_email_date: string | null
          last_name: string | null
          lead_score: number | null
          lead_temperature: string | null
          lead_type: string | null
          owner_id: string | null
          parsing_confidence: number | null
          phone: string | null
          platform_metadata: Json | null
          priority: string
          response_required: boolean | null
          source_email: string | null
          status: string
          updated_at: string
          urgency_level: string | null
          vehicle_url: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          branch?: string
          created_at?: string
          email?: string | null
          email_thread_id?: string | null
          first_name?: string | null
          id?: string
          intent_classification?: string | null
          interested_vehicle?: string | null
          last_ai_analysis?: string | null
          last_email_date?: string | null
          last_name?: string | null
          lead_score?: number | null
          lead_temperature?: string | null
          lead_type?: string | null
          owner_id?: string | null
          parsing_confidence?: number | null
          phone?: string | null
          platform_metadata?: Json | null
          priority: string
          response_required?: boolean | null
          source_email?: string | null
          status: string
          updated_at?: string
          urgency_level?: string | null
          vehicle_url?: string | null
        }
        Update: {
          assigned_to?: string | null
          branch?: string
          created_at?: string
          email?: string | null
          email_thread_id?: string | null
          first_name?: string | null
          id?: string
          intent_classification?: string | null
          interested_vehicle?: string | null
          last_ai_analysis?: string | null
          last_email_date?: string | null
          last_name?: string | null
          lead_score?: number | null
          lead_temperature?: string | null
          lead_type?: string | null
          owner_id?: string | null
          parsing_confidence?: number | null
          phone?: string | null
          platform_metadata?: Json | null
          priority?: string
          response_required?: boolean | null
          source_email?: string | null
          status?: string
          updated_at?: string
          urgency_level?: string | null
          vehicle_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_interested_vehicle_fkey"
            columns: ["interested_vehicle"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      leenauto_uitlening_wijzigingen: {
        Row: {
          actie: string
          gewijzigd_door: string | null
          gewijzigd_op: string
          id: string
          nieuwe_waarden: Json | null
          oude_waarden: Json | null
          uitlening_id: string
        }
        ComputedFields: never
        Insert: {
          actie: string
          gewijzigd_door?: string | null
          gewijzigd_op?: string
          id?: string
          nieuwe_waarden?: Json | null
          oude_waarden?: Json | null
          uitlening_id: string
        }
        Update: {
          actie?: string
          gewijzigd_door?: string | null
          gewijzigd_op?: string
          id?: string
          nieuwe_waarden?: Json | null
          oude_waarden?: Json | null
          uitlening_id?: string
        }
        Relationships: []
      }
      leenauto_uitleningen: {
        Row: {
          contact_id: string | null
          created_at: string
          id: string
          ingeleverd_op: string | null
          ingenomen_door: string | null
          klant_adres: string | null
          klant_email: string | null
          klant_naam: string
          klant_plaats: string | null
          klant_postcode: string | null
          klant_telefoon: string | null
          loan_car_id: string
          notities: string | null
          reden: string
          uitgeleend_door: string | null
          uitgeleend_op: string
          updated_at: string
          vehicle_id: string | null
          verwacht_terug_op: string | null
          warranty_claim_id: string | null
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          created_at?: string
          id?: string
          ingeleverd_op?: string | null
          ingenomen_door?: string | null
          klant_adres?: string | null
          klant_email?: string | null
          klant_naam: string
          klant_plaats?: string | null
          klant_postcode?: string | null
          klant_telefoon?: string | null
          loan_car_id: string
          notities?: string | null
          reden?: string
          uitgeleend_door?: string | null
          uitgeleend_op: string
          updated_at?: string
          vehicle_id?: string | null
          verwacht_terug_op?: string | null
          warranty_claim_id?: string | null
        }
        Update: {
          contact_id?: string | null
          created_at?: string
          id?: string
          ingeleverd_op?: string | null
          ingenomen_door?: string | null
          klant_adres?: string | null
          klant_email?: string | null
          klant_naam?: string
          klant_plaats?: string | null
          klant_postcode?: string | null
          klant_telefoon?: string | null
          loan_car_id?: string
          notities?: string | null
          reden?: string
          uitgeleend_door?: string | null
          uitgeleend_op?: string
          updated_at?: string
          vehicle_id?: string | null
          verwacht_terug_op?: string | null
          warranty_claim_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leenauto_uitleningen_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leenauto_uitleningen_loan_car_id_fkey"
            columns: ["loan_car_id"]
            isOneToOne: false
            referencedRelation: "loan_cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leenauto_uitleningen_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leenauto_uitleningen_warranty_claim_id_fkey"
            columns: ["warranty_claim_id"]
            isOneToOne: false
            referencedRelation: "warranty_claims"
            referencedColumns: ["id"]
          },
        ]
      }
      lms_sync_log: {
        Row: {
          contract_number: string | null
          dry_run: boolean
          error: string | null
          id: string
          match_method: string | null
          matched_contact_id: string | null
          matched_vehicle_id: string | null
          ok: boolean
          payload: Json | null
          planned_actions: Json | null
          received_at: string
        }
        ComputedFields: never
        Insert: {
          contract_number?: string | null
          dry_run?: boolean
          error?: string | null
          id?: string
          match_method?: string | null
          matched_contact_id?: string | null
          matched_vehicle_id?: string | null
          ok?: boolean
          payload?: Json | null
          planned_actions?: Json | null
          received_at?: string
        }
        Update: {
          contract_number?: string | null
          dry_run?: boolean
          error?: string | null
          id?: string
          match_method?: string | null
          matched_contact_id?: string | null
          matched_vehicle_id?: string | null
          ok?: boolean
          payload?: Json | null
          planned_actions?: Json | null
          received_at?: string
        }
        Relationships: []
      }
      loan_cars: {
        Row: {
          actief: boolean
          bron: string
          created_at: string
          customer_id: string | null
          end_date: string | null
          id: string
          notes: string | null
          start_date: string | null
          status: string
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          actief?: boolean
          bron?: string
          created_at?: string
          customer_id?: string | null
          end_date?: string | null
          id?: string
          notes?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          actief?: boolean
          bron?: string
          created_at?: string
          customer_id?: string | null
          end_date?: string | null
          id?: string
          notes?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "loan_cars_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "loan_cars_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      model_intelligence: {
        Row: {
          alex_aanbeveling: string | null
          brand: string
          brandstof_type: string | null
          created_at: string | null
          gem_marge_euro: number | null
          gem_marge_pct: number | null
          gem_omloopsnelheid_dagen: number | null
          id: string
          markt_trend: string | null
          model_pattern: string
          notities: string | null
          updated_at: string | null
          verkopen_count: number | null
        }
        ComputedFields: never
        Insert: {
          alex_aanbeveling?: string | null
          brand: string
          brandstof_type?: string | null
          created_at?: string | null
          gem_marge_euro?: number | null
          gem_marge_pct?: number | null
          gem_omloopsnelheid_dagen?: number | null
          id?: string
          markt_trend?: string | null
          model_pattern: string
          notities?: string | null
          updated_at?: string | null
          verkopen_count?: number | null
        }
        Update: {
          alex_aanbeveling?: string | null
          brand?: string
          brandstof_type?: string | null
          created_at?: string | null
          gem_marge_euro?: number | null
          gem_marge_pct?: number | null
          gem_omloopsnelheid_dagen?: number | null
          id?: string
          markt_trend?: string | null
          model_pattern?: string
          notities?: string | null
          updated_at?: string | null
          verkopen_count?: number | null
        }
        Relationships: []
      }
      parts_orders: {
        Row: {
          aantal: number
          arrived_at: string | null
          branch: string
          created_at: string
          created_by: string | null
          doorbelast_invoice_id: string | null
          id: string
          inkoopprijs_per_stuk: number | null
          leverancier: string | null
          manual_brand: string | null
          manual_license: string | null
          manual_model: string | null
          note: string | null
          ordered_at: string | null
          part_name: string
          status: string
          vehicle_id: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          aantal?: number
          arrived_at?: string | null
          branch?: string
          created_at?: string
          created_by?: string | null
          doorbelast_invoice_id?: string | null
          id?: string
          inkoopprijs_per_stuk?: number | null
          leverancier?: string | null
          manual_brand?: string | null
          manual_license?: string | null
          manual_model?: string | null
          note?: string | null
          ordered_at?: string | null
          part_name: string
          status?: string
          vehicle_id?: string | null
          work_order_id?: string | null
        }
        Update: {
          aantal?: number
          arrived_at?: string | null
          branch?: string
          created_at?: string
          created_by?: string | null
          doorbelast_invoice_id?: string | null
          id?: string
          inkoopprijs_per_stuk?: number | null
          leverancier?: string | null
          manual_brand?: string | null
          manual_license?: string | null
          manual_model?: string | null
          note?: string | null
          ordered_at?: string | null
          part_name?: string
          status?: string
          vehicle_id?: string | null
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parts_orders_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_orders_doorbelast_invoice_id_fkey"
            columns: ["doorbelast_invoice_id"]
            isOneToOne: false
            referencedRelation: "workshop_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_orders_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parts_orders_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          actief: boolean
          branch: string
          company: string | null
          created_at: string
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          poetser_type: string
          signature_png: string | null
          uit_dienst_sinds: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actief?: boolean
          branch?: string
          company?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          id: string
          last_name?: string | null
          poetser_type?: string
          signature_png?: string | null
          uit_dienst_sinds?: string | null
          updated_at?: string
        }
        Update: {
          actief?: boolean
          branch?: string
          company?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          poetser_type?: string
          signature_png?: string | null
          uit_dienst_sinds?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      push_dedupe: {
        Row: {
          created_at: string
          dedupe_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dedupe_key: string
        }
        Update: {
          created_at?: string
          dedupe_key?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          last_used_at: string | null
          p256dh: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          last_used_at?: string | null
          p256dh: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          last_used_at?: string | null
          p256dh?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      sales_targets: {
        Row: {
          branch: string
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          salesperson_id: string | null
          target_period: string
          target_type: string
          target_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          branch?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          salesperson_id?: string | null
          target_period: string
          target_type: string
          target_value: number
          updated_at?: string
        }
        Update: {
          branch?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          salesperson_id?: string | null
          target_period?: string
          target_type?: string
          target_value?: number
          updated_at?: string
        }
        Relationships: []
      }
      system_config: {
        Row: {
          key: string
          updated_at: string | null
          value: string | null
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string | null
          value?: string | null
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: string | null
        }
        Relationships: []
      }
      task_history: {
        Row: {
          change_reason: string | null
          changed_by: string
          created_at: string
          id: string
          new_assignee: string | null
          new_status: string
          old_assignee: string | null
          old_status: string | null
          task_id: string
        }
        ComputedFields: never
        Insert: {
          change_reason?: string | null
          changed_by: string
          created_at?: string
          id?: string
          new_assignee?: string | null
          new_status: string
          old_assignee?: string | null
          old_status?: string | null
          task_id: string
        }
        Update: {
          change_reason?: string | null
          changed_by?: string
          created_at?: string
          id?: string
          new_assignee?: string | null
          new_status?: string
          old_assignee?: string | null
          old_status?: string | null
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_history_new_assignee_fkey"
            columns: ["new_assignee"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_history_old_assignee_fkey"
            columns: ["old_assignee"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_history_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assigned_by: string
          assigned_to: string
          branch: string
          category: string
          completed_at: string | null
          created_at: string
          damage_parts: Json | null
          description: string
          due_date: string
          estimated_duration: number | null
          id: string
          linked_checklist_item_id: string | null
          linked_vehicle_id: string | null
          location: string | null
          notes: string | null
          priority: string
          sort_order: number | null
          status: string
          title: string
          updated_at: string
          vehicle_brand: string | null
          vehicle_id: string | null
          vehicle_license_number: string | null
          vehicle_model: string | null
          vehicle_vin: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_by: string
          assigned_to: string
          branch?: string
          category?: string
          completed_at?: string | null
          created_at?: string
          damage_parts?: Json | null
          description: string
          due_date: string
          estimated_duration?: number | null
          id?: string
          linked_checklist_item_id?: string | null
          linked_vehicle_id?: string | null
          location?: string | null
          notes?: string | null
          priority?: string
          sort_order?: number | null
          status?: string
          title: string
          updated_at?: string
          vehicle_brand?: string | null
          vehicle_id?: string | null
          vehicle_license_number?: string | null
          vehicle_model?: string | null
          vehicle_vin?: string | null
        }
        Update: {
          assigned_by?: string
          assigned_to?: string
          branch?: string
          category?: string
          completed_at?: string | null
          created_at?: string
          damage_parts?: Json | null
          description?: string
          due_date?: string
          estimated_duration?: number | null
          id?: string
          linked_checklist_item_id?: string | null
          linked_vehicle_id?: string | null
          location?: string | null
          notes?: string | null
          priority?: string
          sort_order?: number | null
          status?: string
          title?: string
          updated_at?: string
          vehicle_brand?: string | null
          vehicle_id?: string | null
          vehicle_license_number?: string | null
          vehicle_model?: string | null
          vehicle_vin?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_linked_vehicle_id_fkey"
            columns: ["linked_vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      taxatie_feedback: {
        Row: {
          actual_outcome: Json | null
          correction_type: string | null
          created_at: string
          created_by: string | null
          feedback_type: string
          id: string
          notes: string | null
          rating: number | null
          referenced_listing_id: string | null
          user_reasoning: string | null
          user_suggested_price: number | null
          valuation_id: string
        }
        ComputedFields: never
        Insert: {
          actual_outcome?: Json | null
          correction_type?: string | null
          created_at?: string
          created_by?: string | null
          feedback_type: string
          id?: string
          notes?: string | null
          rating?: number | null
          referenced_listing_id?: string | null
          user_reasoning?: string | null
          user_suggested_price?: number | null
          valuation_id: string
        }
        Update: {
          actual_outcome?: Json | null
          correction_type?: string | null
          created_at?: string
          created_by?: string | null
          feedback_type?: string
          id?: string
          notes?: string | null
          rating?: number | null
          referenced_listing_id?: string | null
          user_reasoning?: string | null
          user_suggested_price?: number | null
          valuation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "taxatie_feedback_valuation_id_fkey"
            columns: ["valuation_id"]
            isOneToOne: false
            referencedRelation: "taxatie_valuations"
            referencedColumns: ["id"]
          },
        ]
      }
      taxatie_valuations: {
        Row: {
          ai_advice: Json | null
          ai_model_version: string | null
          created_at: string
          created_by: string | null
          id: string
          internal_comparison: Json | null
          jpcars_data: Json | null
          license_plate: string | null
          portal_analysis: Json | null
          status: string
          vehicle_data: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          ai_advice?: Json | null
          ai_model_version?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          internal_comparison?: Json | null
          jpcars_data?: Json | null
          license_plate?: string | null
          portal_analysis?: Json | null
          status?: string
          vehicle_data?: NonNullable<Json>
        }
        Update: {
          ai_advice?: Json | null
          ai_model_version?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          internal_comparison?: Json | null
          jpcars_data?: Json | null
          license_plate?: string | null
          portal_analysis?: Json | null
          status?: string
          vehicle_data?: NonNullable<Json>
        }
        Relationships: []
      }
      user_calendar_settings: {
        Row: {
          auto_sync: boolean | null
          calendar_name: string | null
          conflict_resolution: string | null
          created_at: string
          google_access_token: string | null
          google_calendar_id: string | null
          google_refresh_token: string | null
          google_token_expires_at: string | null
          id: string
          sync_direction: string | null
          sync_enabled: boolean | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auto_sync?: boolean | null
          calendar_name?: string | null
          conflict_resolution?: string | null
          created_at?: string
          google_access_token?: string | null
          google_calendar_id?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          sync_direction?: string | null
          sync_enabled?: boolean | null
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_sync?: boolean | null
          calendar_name?: string | null
          conflict_resolution?: string | null
          created_at?: string
          google_access_token?: string | null
          google_calendar_id?: string | null
          google_refresh_token?: string | null
          google_token_expires_at?: string | null
          id?: string
          sync_direction?: string | null
          sync_enabled?: boolean | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_user_calendar_settings_profile"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vehicle_files: {
        Row: {
          category: string
          created_at: string
          file_name: string
          file_path: string
          file_size: number | null
          file_type: string | null
          file_url: string | null
          id: string
          metadata: Json | null
          updated_at: string
          uploaded_by: string | null
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          file_name: string
          file_path: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          metadata?: Json | null
          updated_at?: string
          uploaded_by?: string | null
          vehicle_id: string
        }
        Update: {
          category?: string
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string | null
          id?: string
          metadata?: Json | null
          updated_at?: string
          uploaded_by?: string | null
          vehicle_id?: string
        }
        Relationships: []
      }
      vehicle_import_logs: {
        Row: {
          changed_by: string | null
          created_at: string | null
          external_reference: string | null
          id: string
          new_status: string
          old_status: string | null
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string | null
          external_reference?: string | null
          id?: string
          new_status: string
          old_status?: string | null
          vehicle_id: string
        }
        Update: {
          changed_by?: string | null
          created_at?: string | null
          external_reference?: string | null
          id?: string
          new_status?: string
          old_status?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_import_logs_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_inname_wijzigingen: {
        Row: {
          created_at: string
          gewijzigd_door: string | null
          gewijzigd_op: string
          id: string
          nieuw: number | null
          oud: number | null
          vehicle_id: string
          veld: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gewijzigd_door?: string | null
          gewijzigd_op?: string
          id?: string
          nieuw?: number | null
          oud?: number | null
          vehicle_id: string
          veld: string
        }
        Update: {
          created_at?: string
          gewijzigd_door?: string | null
          gewijzigd_op?: string
          id?: string
          nieuw?: number | null
          oud?: number | null
          vehicle_id?: string
          veld?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_inname_wijzigingen_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_intakes: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          branch: string
          created_at: string
          created_by: string | null
          draft_selection: NonNullable<Json>
          id: string
          note: string | null
          points: Json | null
          status: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          branch?: string
          created_at?: string
          created_by?: string | null
          draft_selection?: NonNullable<Json>
          id?: string
          note?: string | null
          points?: Json | null
          status?: string
          vehicle_id: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          branch?: string
          created_at?: string
          created_by?: string | null
          draft_selection?: NonNullable<Json>
          id?: string
          note?: string | null
          points?: Json | null
          status?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_intakes_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_intakes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_intakes_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_price_audit_log: {
        Row: {
          change_reason: string | null
          change_source: string | null
          changed_at: string
          changed_by: string | null
          id: string
          new_purchase_price: number | null
          new_selling_price: number | null
          old_purchase_price: number | null
          old_selling_price: number | null
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          change_reason?: string | null
          change_source?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_purchase_price?: number | null
          new_selling_price?: number | null
          old_purchase_price?: number | null
          old_selling_price?: number | null
          vehicle_id: string
        }
        Update: {
          change_reason?: string | null
          change_source?: string | null
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_purchase_price?: number | null
          new_selling_price?: number | null
          old_purchase_price?: number | null
          old_selling_price?: number | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_price_audit_log_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_purchase_audit_log: {
        Row: {
          change_metadata: Json | null
          id: string
          purchase_price: number | null
          purchase_timestamp: string | null
          purchased_by: string | null
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          change_metadata?: Json | null
          id?: string
          purchase_price?: number | null
          purchase_timestamp?: string | null
          purchased_by?: string | null
          vehicle_id: string
        }
        Update: {
          change_metadata?: Json | null
          id?: string
          purchase_price?: number | null
          purchase_timestamp?: string | null
          purchased_by?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_purchase_audit_log_purchased_by_fkey"
            columns: ["purchased_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_purchase_audit_log_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_showroom_photos: {
        Row: {
          generated_at: string | null
          id: string
          photo_index: number
          photo_url: string
          shot_angle: string
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          generated_at?: string | null
          id?: string
          photo_index: number
          photo_url: string
          shot_angle: string
          vehicle_id: string
        }
        Update: {
          generated_at?: string | null
          id?: string
          photo_index?: number
          photo_url?: string
          shot_angle?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_showroom_photos_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_status_audit_log: {
        Row: {
          change_metadata: Json | null
          change_timestamp: string
          changed_by: string | null
          id: string
          new_branch: string | null
          new_location: string | null
          new_status: string
          old_branch: string | null
          old_location: string | null
          old_status: string | null
          vehicle_id: string
        }
        ComputedFields: never
        Insert: {
          change_metadata?: Json | null
          change_timestamp?: string
          changed_by?: string | null
          id?: string
          new_branch?: string | null
          new_location?: string | null
          new_status: string
          old_branch?: string | null
          old_location?: string | null
          old_status?: string | null
          vehicle_id: string
        }
        Update: {
          change_metadata?: Json | null
          change_timestamp?: string
          changed_by?: string | null
          id?: string
          new_branch?: string | null
          new_location?: string | null
          new_status?: string
          old_branch?: string | null
          old_location?: string | null
          old_status?: string | null
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_status_audit_log_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          aangekomen_at: string | null
          aantal_laadkabels: number | null
          aantal_sleutels: number | null
          aanvraag_ontvangen_at: string | null
          b2b_delivered: boolean
          b2b_delivered_at: string | null
          b2b_delivered_by: string | null
          bpm_betaald_at: string | null
          branch: string
          brand: string
          color: string | null
          created_at: string
          customer_id: string | null
          delivery_date: string | null
          details: NonNullable<Json>
          email_reminder_settings: NonNullable<Json>
          external_sheet_reference: string | null
          goedgekeurd_at: string | null
          id: string
          import_status: string | null
          import_status_highest: string | null
          import_status_locked_at: string | null
          import_updated_at: string | null
          ingeschreven_at: string | null
          laadkabels_geregistreerd_door: string | null
          laadkabels_geregistreerd_op: string | null
          license_number: string | null
          location: string | null
          mileage: number | null
          model: string
          notes: string | null
          online_since_date: string | null
          purchase_date: string | null
          purchase_price: number | null
          purchased_by_name: string | null
          purchased_by_user_id: string | null
          rdw_protected: boolean | null
          selling_price: number | null
          showroom_photo_generated_at: string | null
          showroom_photo_url: string | null
          soh_pct: number | null
          sold_by_user_id: string | null
          sold_date: string | null
          sold_registered_by: string | null
          status: string
          supplier_id: string | null
          transporter_id: string | null
          updated_at: string
          vin: string | null
          year: number | null
        }
        ComputedFields: never
        Insert: {
          aangekomen_at?: string | null
          aantal_laadkabels?: number | null
          aantal_sleutels?: number | null
          aanvraag_ontvangen_at?: string | null
          b2b_delivered?: boolean
          b2b_delivered_at?: string | null
          b2b_delivered_by?: string | null
          bpm_betaald_at?: string | null
          branch?: string
          brand: string
          color?: string | null
          created_at?: string
          customer_id?: string | null
          delivery_date?: string | null
          details?: NonNullable<Json>
          email_reminder_settings?: NonNullable<Json>
          external_sheet_reference?: string | null
          goedgekeurd_at?: string | null
          id?: string
          import_status?: string | null
          import_status_highest?: string | null
          import_status_locked_at?: string | null
          import_updated_at?: string | null
          ingeschreven_at?: string | null
          laadkabels_geregistreerd_door?: string | null
          laadkabels_geregistreerd_op?: string | null
          license_number?: string | null
          location?: string | null
          mileage?: number | null
          model: string
          notes?: string | null
          online_since_date?: string | null
          purchase_date?: string | null
          purchase_price?: number | null
          purchased_by_name?: string | null
          purchased_by_user_id?: string | null
          rdw_protected?: boolean | null
          selling_price?: number | null
          showroom_photo_generated_at?: string | null
          showroom_photo_url?: string | null
          soh_pct?: number | null
          sold_by_user_id?: string | null
          sold_date?: string | null
          sold_registered_by?: string | null
          status?: string
          supplier_id?: string | null
          transporter_id?: string | null
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Update: {
          aangekomen_at?: string | null
          aantal_laadkabels?: number | null
          aantal_sleutels?: number | null
          aanvraag_ontvangen_at?: string | null
          b2b_delivered?: boolean
          b2b_delivered_at?: string | null
          b2b_delivered_by?: string | null
          bpm_betaald_at?: string | null
          branch?: string
          brand?: string
          color?: string | null
          created_at?: string
          customer_id?: string | null
          delivery_date?: string | null
          details?: NonNullable<Json>
          email_reminder_settings?: NonNullable<Json>
          external_sheet_reference?: string | null
          goedgekeurd_at?: string | null
          id?: string
          import_status?: string | null
          import_status_highest?: string | null
          import_status_locked_at?: string | null
          import_updated_at?: string | null
          ingeschreven_at?: string | null
          laadkabels_geregistreerd_door?: string | null
          laadkabels_geregistreerd_op?: string | null
          license_number?: string | null
          location?: string | null
          mileage?: number | null
          model?: string
          notes?: string | null
          online_since_date?: string | null
          purchase_date?: string | null
          purchase_price?: number | null
          purchased_by_name?: string | null
          purchased_by_user_id?: string | null
          rdw_protected?: boolean | null
          selling_price?: number | null
          showroom_photo_generated_at?: string | null
          showroom_photo_url?: string | null
          soh_pct?: number | null
          sold_by_user_id?: string | null
          sold_date?: string | null
          sold_registered_by?: string | null
          status?: string
          supplier_id?: string | null
          transporter_id?: string | null
          updated_at?: string
          vin?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_purchased_by_user_id_fkey"
            columns: ["purchased_by_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_transporter_id_fkey"
            columns: ["transporter_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      warranty_claim_tellers: {
        Row: {
          jaar: number
          laatste: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          jaar: number
          laatste?: number
          updated_at?: string
        }
        Update: {
          jaar?: number
          laatste?: number
          updated_at?: string
        }
        Relationships: []
      }
      warranty_claim_wijzigingen: {
        Row: {
          claim_id: string
          created_at: string
          door: string | null
          id: string
          nieuw: NonNullable<Json>
          oud: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          claim_id: string
          created_at?: string
          door?: string | null
          id?: string
          nieuw: NonNullable<Json>
          oud: NonNullable<Json>
        }
        Update: {
          claim_id?: string
          created_at?: string
          door?: string | null
          id?: string
          nieuw?: NonNullable<Json>
          oud?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "warranty_claim_wijzigingen_claim_id_fkey"
            columns: ["claim_id"]
            isOneToOne: false
            referencedRelation: "warranty_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claim_wijzigingen_door_fkey"
            columns: ["door"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      warranty_claims: {
        Row: {
          appointment_id: string | null
          branch: string
          claim_amount: number | null
          claim_contact_email: string | null
          claim_contact_naam: string | null
          claim_contact_telefoon: string | null
          claim_nummer: string
          claim_status: string
          created_at: string
          customer_id: string | null
          description: string | null
          estimated_amount: number | null
          id: string
          kosten_arbeid: number | null
          kosten_ingevuld_door: string | null
          kosten_ingevuld_op: string | null
          kosten_notitie: string | null
          kosten_onderdelen: number | null
          kosten_totaal: number | null
          kosten_uren: number | null
          loan_car_assigned: boolean | null
          loan_car_id: string | null
          manual_customer_email: string | null
          manual_customer_name: string | null
          manual_customer_phone: string | null
          manual_license_number: string | null
          manual_vehicle_brand: string | null
          manual_vehicle_model: string | null
          resolution_date: string | null
          resolution_description: string | null
          updated_at: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          appointment_id?: string | null
          branch?: string
          claim_amount?: number | null
          claim_contact_email?: string | null
          claim_contact_naam?: string | null
          claim_contact_telefoon?: string | null
          claim_nummer?: string
          claim_status?: string
          created_at?: string
          customer_id?: string | null
          description?: string | null
          estimated_amount?: number | null
          id?: string
          kosten_arbeid?: number | null
          kosten_ingevuld_door?: string | null
          kosten_ingevuld_op?: string | null
          kosten_notitie?: string | null
          kosten_onderdelen?: number | null
          kosten_totaal?: number | null
          kosten_uren?: number | null
          loan_car_assigned?: boolean | null
          loan_car_id?: string | null
          manual_customer_email?: string | null
          manual_customer_name?: string | null
          manual_customer_phone?: string | null
          manual_license_number?: string | null
          manual_vehicle_brand?: string | null
          manual_vehicle_model?: string | null
          resolution_date?: string | null
          resolution_description?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          appointment_id?: string | null
          branch?: string
          claim_amount?: number | null
          claim_contact_email?: string | null
          claim_contact_naam?: string | null
          claim_contact_telefoon?: string | null
          claim_nummer?: string
          claim_status?: string
          created_at?: string
          customer_id?: string | null
          description?: string | null
          estimated_amount?: number | null
          id?: string
          kosten_arbeid?: number | null
          kosten_ingevuld_door?: string | null
          kosten_ingevuld_op?: string | null
          kosten_notitie?: string | null
          kosten_onderdelen?: number | null
          kosten_totaal?: number | null
          kosten_uren?: number | null
          loan_car_assigned?: boolean | null
          loan_car_id?: string | null
          manual_customer_email?: string | null
          manual_customer_name?: string | null
          manual_customer_phone?: string | null
          manual_license_number?: string | null
          manual_vehicle_brand?: string | null
          manual_vehicle_model?: string | null
          resolution_date?: string | null
          resolution_description?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "warranty_claims_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_loan_car_id_fkey"
            columns: ["loan_car_id"]
            isOneToOne: false
            referencedRelation: "loan_cars"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranty_claims_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      website_reservering_log: {
        Row: {
          betaling_id: string | null
          contact_id: string | null
          created_at: string
          fout: string | null
          http_status: number
          id: string
          payload: Json | null
          resultaat: string
          vehicle_id: string | null
        }
        ComputedFields: never
        Insert: {
          betaling_id?: string | null
          contact_id?: string | null
          created_at?: string
          fout?: string | null
          http_status: number
          id?: string
          payload?: Json | null
          resultaat: string
          vehicle_id?: string | null
        }
        Update: {
          betaling_id?: string | null
          contact_id?: string | null
          created_at?: string
          fout?: string | null
          http_status?: number
          id?: string
          payload?: Json | null
          resultaat?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      weekly_sales: {
        Row: {
          b2b_sales: number
          b2c_sales: number
          branch: string
          created_at: string
          id: string
          sale_date: string | null
          salesperson_id: string
          salesperson_name: string
          total_sales: number
          updated_at: string
          week_end_date: string
          week_start_date: string
        }
        ComputedFields: never
        Insert: {
          b2b_sales?: number
          b2c_sales?: number
          branch?: string
          created_at?: string
          id?: string
          sale_date?: string | null
          salesperson_id: string
          salesperson_name: string
          total_sales?: number
          updated_at?: string
          week_end_date: string
          week_start_date: string
        }
        Update: {
          b2b_sales?: number
          b2c_sales?: number
          branch?: string
          created_at?: string
          id?: string
          sale_date?: string | null
          salesperson_id?: string
          salesperson_name?: string
          total_sales?: number
          updated_at?: string
          week_end_date?: string
          week_start_date?: string
        }
        Relationships: []
      }
      werkplaats_auto_pauze_log: {
        Row: {
          assigned_to: string | null
          created_at: string
          discipline: string | null
          id: string
          paused_at: string
          run_at: string
          seconds_added: number
          started_at: string
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          discipline?: string | null
          id?: string
          paused_at: string
          run_at?: string
          seconds_added: number
          started_at: string
          work_order_id: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          discipline?: string | null
          id?: string
          paused_at?: string
          run_at?: string
          seconds_added?: number
          started_at?: string
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "werkplaats_auto_pauze_log_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      werkplaats_calendar_settings: {
        Row: {
          branch: string
          calendar_id: string | null
          calendar_name: string | null
          connected_at: string | null
          created_at: string
          id: string
          last_error: string | null
          last_sync_at: string | null
          managed_by_user_id: string | null
          sync_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          branch?: string
          calendar_id?: string | null
          calendar_name?: string | null
          connected_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          managed_by_user_id?: string | null
          sync_enabled?: boolean
          updated_at?: string
        }
        Update: {
          branch?: string
          calendar_id?: string | null
          calendar_name?: string | null
          connected_at?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          managed_by_user_id?: string | null
          sync_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      werkplaats_modellen: {
        Row: {
          created_at: string
          id: string
          merk: string
          merk_factor: number
          model: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          merk: string
          merk_factor?: number
          model: string
        }
        Update: {
          created_at?: string
          id?: string
          merk?: string
          merk_factor?: number
          model?: string
        }
        Relationships: []
      }
      werkplaats_reparaties: {
        Row: {
          actief: boolean
          categorie: string
          code: string
          created_at: string
          id: string
          reparatie: string
          uren_hoog: number
          uren_laag: number
          uren_standaard: number
        }
        ComputedFields: never
        Insert: {
          actief?: boolean
          categorie: string
          code: string
          created_at?: string
          id?: string
          reparatie: string
          uren_hoog: number
          uren_laag: number
          uren_standaard: number
        }
        Update: {
          actief?: boolean
          categorie?: string
          code?: string
          created_at?: string
          id?: string
          reparatie?: string
          uren_hoog?: number
          uren_laag?: number
          uren_standaard?: number
        }
        Relationships: []
      }
      werkplaats_tarieven: {
        Row: {
          created_at: string
          id: string
          klein_materiaal_enabled: boolean
          klein_materiaal_pct: number
          milieukosten_bedrag: number
          milieukosten_enabled: boolean
          onderdelen_marge_pct: number
          updated_at: string
          uurtarief_ex_btw: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          klein_materiaal_enabled?: boolean
          klein_materiaal_pct?: number
          milieukosten_bedrag?: number
          milieukosten_enabled?: boolean
          onderdelen_marge_pct?: number
          updated_at?: string
          uurtarief_ex_btw?: number
        }
        Update: {
          created_at?: string
          id?: string
          klein_materiaal_enabled?: boolean
          klein_materiaal_pct?: number
          milieukosten_bedrag?: number
          milieukosten_enabled?: boolean
          onderdelen_marge_pct?: number
          updated_at?: string
          uurtarief_ex_btw?: number
        }
        Relationships: []
      }
      werkplaats_werktijden: {
        Row: {
          created_at: string
          enabled: boolean
          end_time: string
          start_time: string
          updated_at: string
          updated_by: string | null
          weekday: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          end_time?: string
          start_time?: string
          updated_at?: string
          updated_by?: string | null
          weekday: number
        }
        Update: {
          created_at?: string
          enabled?: boolean
          end_time?: string
          start_time?: string
          updated_at?: string
          updated_by?: string | null
          weekday?: number
        }
        Relationships: []
      }
      work_order_overnames: {
        Row: {
          created_at: string
          id: string
          naar_user_id: string
          overgenomen_op: string
          van_user_id: string | null
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          naar_user_id: string
          overgenomen_op?: string
          van_user_id?: string | null
          work_order_id: string
        }
        Update: {
          created_at?: string
          id?: string
          naar_user_id?: string
          overgenomen_op?: string
          van_user_id?: string | null
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_overnames_naar_user_id_fkey"
            columns: ["naar_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_overnames_van_user_id_fkey"
            columns: ["van_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_overnames_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_order_tijdregels: {
        Row: {
          created_at: string
          gestart_op: string
          gestopt_op: string | null
          id: string
          stop_reden: string | null
          user_id: string
          vooraf_seconden: number
          work_order_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          gestart_op: string
          gestopt_op?: string | null
          id?: string
          stop_reden?: string | null
          user_id: string
          vooraf_seconden?: number
          work_order_id: string
        }
        Update: {
          created_at?: string
          gestart_op?: string
          gestopt_op?: string | null
          id?: string
          stop_reden?: string | null
          user_id?: string
          vooraf_seconden?: number
          work_order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_order_tijdregels_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_order_tijdregels_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      work_orders: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          assigned_to: string | null
          branch: string
          calendar_event_id: string | null
          checklist_items: Json | null
          created_at: string
          created_by: string | null
          description: string
          discipline: string
          due_date: string | null
          external_customer: Json | null
          factuur_niet_nodig: boolean
          factuur_niet_nodig_door: string | null
          factuur_niet_nodig_op: string | null
          factuur_niet_nodig_reden: string | null
          finish_note: string | null
          finished_at: string | null
          id: string
          is_rush: boolean
          origin: string
          part: string | null
          parts: NonNullable<Json>
          pause_reason: string | null
          paused_at: string | null
          paused_seconds: number
          photos: Json | null
          planned_at: string | null
          poets_type: string | null
          reject_note: string | null
          rejected_count: number
          reminder_for_date: string | null
          reminder_sent_at: string | null
          result_photos: Json | null
          sort_manual: boolean
          sort_order: number
          source: string
          started_at: string | null
          status: string
          vehicle_id: string
          warranty_claim_id: string | null
          work_seconds: number | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          assigned_to?: string | null
          branch?: string
          calendar_event_id?: string | null
          checklist_items?: Json | null
          created_at?: string
          created_by?: string | null
          description: string
          discipline: string
          due_date?: string | null
          external_customer?: Json | null
          factuur_niet_nodig?: boolean
          factuur_niet_nodig_door?: string | null
          factuur_niet_nodig_op?: string | null
          factuur_niet_nodig_reden?: string | null
          finish_note?: string | null
          finished_at?: string | null
          id?: string
          is_rush?: boolean
          origin?: string
          part?: string | null
          parts?: NonNullable<Json>
          pause_reason?: string | null
          paused_at?: string | null
          paused_seconds?: number
          photos?: Json | null
          planned_at?: string | null
          poets_type?: string | null
          reject_note?: string | null
          rejected_count?: number
          reminder_for_date?: string | null
          reminder_sent_at?: string | null
          result_photos?: Json | null
          sort_manual?: boolean
          sort_order?: number
          source?: string
          started_at?: string | null
          status?: string
          vehicle_id: string
          warranty_claim_id?: string | null
          work_seconds?: number | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          assigned_to?: string | null
          branch?: string
          calendar_event_id?: string | null
          checklist_items?: Json | null
          created_at?: string
          created_by?: string | null
          description?: string
          discipline?: string
          due_date?: string | null
          external_customer?: Json | null
          factuur_niet_nodig?: boolean
          factuur_niet_nodig_door?: string | null
          factuur_niet_nodig_op?: string | null
          factuur_niet_nodig_reden?: string | null
          finish_note?: string | null
          finished_at?: string | null
          id?: string
          is_rush?: boolean
          origin?: string
          part?: string | null
          parts?: NonNullable<Json>
          pause_reason?: string | null
          paused_at?: string | null
          paused_seconds?: number
          photos?: Json | null
          planned_at?: string | null
          poets_type?: string | null
          reject_note?: string | null
          rejected_count?: number
          reminder_for_date?: string | null
          reminder_sent_at?: string | null
          result_photos?: Json | null
          sort_manual?: boolean
          sort_order?: number
          source?: string
          started_at?: string | null
          status?: string
          vehicle_id?: string
          warranty_claim_id?: string | null
          work_seconds?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "work_orders_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_orders_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      workshop_invoices: {
        Row: {
          branch: string
          created_at: string
          created_by: string | null
          credit_reden: string | null
          credit_van_invoice_id: string | null
          customer: NonNullable<Json>
          document_type: string
          gecrediteerd_door: string | null
          gecrediteerd_op: string | null
          id: string
          invoice_kind: string
          invoice_number: string
          lines: NonNullable<Json>
          omzet_datum: string | null
          paid_at: string | null
          payment_status: string
          pdf_path: string | null
          sent_at: string | null
          source_work_order_ids: NonNullable<Json>
          status: string
          subtotal: number
          tak: string | null
          telt_niet_mee: boolean
          telt_niet_mee_reden: string | null
          total: number
          vat: number
          vehicle: NonNullable<Json>
          vehicle_id: string | null
          work_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          branch?: string
          created_at?: string
          created_by?: string | null
          credit_reden?: string | null
          credit_van_invoice_id?: string | null
          customer: NonNullable<Json>
          document_type?: string
          gecrediteerd_door?: string | null
          gecrediteerd_op?: string | null
          id?: string
          invoice_kind?: string
          invoice_number: string
          lines?: NonNullable<Json>
          omzet_datum?: string | null
          paid_at?: string | null
          payment_status?: string
          pdf_path?: string | null
          sent_at?: string | null
          source_work_order_ids?: NonNullable<Json>
          status?: string
          subtotal?: number
          tak?: string | null
          telt_niet_mee?: boolean
          telt_niet_mee_reden?: string | null
          total?: number
          vat?: number
          vehicle: NonNullable<Json>
          vehicle_id?: string | null
          work_order_id?: string | null
        }
        Update: {
          branch?: string
          created_at?: string
          created_by?: string | null
          credit_reden?: string | null
          credit_van_invoice_id?: string | null
          customer?: NonNullable<Json>
          document_type?: string
          gecrediteerd_door?: string | null
          gecrediteerd_op?: string | null
          id?: string
          invoice_kind?: string
          invoice_number?: string
          lines?: NonNullable<Json>
          omzet_datum?: string | null
          paid_at?: string | null
          payment_status?: string
          pdf_path?: string | null
          sent_at?: string | null
          source_work_order_ids?: NonNullable<Json>
          status?: string
          subtotal?: number
          tak?: string | null
          telt_niet_mee?: boolean
          telt_niet_mee_reden?: string | null
          total?: number
          vat?: number
          vehicle?: NonNullable<Json>
          vehicle_id?: string | null
          work_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workshop_invoices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workshop_invoices_credit_van_invoice_id_fkey"
            columns: ["credit_van_invoice_id"]
            isOneToOne: false
            referencedRelation: "workshop_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workshop_invoices_work_order_id_fkey"
            columns: ["work_order_id"]
            isOneToOne: false
            referencedRelation: "work_orders"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      alex_verkoop_rapportage: {
        Row: {
          b2b_omzet: number | null
          b2b_verkopen: number | null
          b2b_winst: number | null
          b2c_marge_pct: number | null
          b2c_omzet: number | null
          b2c_verkopen: number | null
          b2c_winst: number | null
          garantie_conversie_pct: number | null
          garantie_omzet: number | null
          garantie_verkopen: number | null
          inruil_omzet: number | null
          inruil_verkopen: number | null
          inruil_winst: number | null
          maand: string | null
          totaal_verkopen: number | null
          totale_omzet: number | null
          totale_winst: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      _discipline_label: { Args: { s: string }; Returns: string }
      _eur: { Args: { p: number }; Returns: string }
      _import_label: { Args: { s: string }; Returns: string }
      can_assign_tasks: { Args: { user_id: string }; Returns: boolean }
      can_manage_task: {
        Args: { task_id: string; user_id: string }
        Returns: boolean
      }
      cancel_contract_v2: { Args: { _contract_id: string }; Returns: Json }
      clean_expired_exact_online_cache: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      complete_pre_delivery_checklist_item: {
        Args: {
          p_checklist_item_id: string
          p_completed_by_name: string
          p_vehicle_id: string
        }
        Returns: boolean
      }
      current_user_branch: { Args: Record<PropertyKey, never>; Returns: string }
      ensure_showroom_poets_order: {
        Args: { _vehicle_id: string }
        Returns: string
      }
      extern_facturen_open_aantal: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      factuur_betaalstatus_zetten: {
        Args: { p_id: string; p_status: string }
        Returns: undefined
      }
      factuur_crediteren: {
        Args: {
          p_bedrag_excl?: number
          p_dry_run?: boolean
          p_invoice_id: string
          p_modus: string
          p_reden?: string
          p_regels?: Json
        }
        Returns: Json
      }
      factuur_crediteren_intern: {
        Args: {
          p_bedrag_excl: number
          p_dry_run: boolean
          p_invoice_id: string
          p_modus: string
          p_nummer: string
          p_reden: string
          p_regels: Json
        }
        Returns: Json
      }
      garantie_contact_wijzigen: {
        Args: {
          p_claim_id: string
          p_customer_id: string
          p_email: string
          p_klantkaart?: boolean
          p_naam: string
          p_telefoon: string
        }
        Returns: undefined
      }
      garantie_klant_zoeken: {
        Args: { p_query: string }
        Returns: {
          additional_emails: Json | null
          address_city: string | null
          address_number: string | null
          address_postal_code: string | null
          address_street: string | null
          company_name: string | null
          created_at: string
          email: string
          first_name: string
          id: string
          is_car_dealer: boolean
          last_name: string
          phone: string | null
          type: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "contacts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      garantie_werkorder_inplannen: {
        Args: {
          p_assigned_to?: string
          p_claim_id: string
          p_customer_id?: string
          p_description: string
          p_is_rush?: boolean
          p_planned_at: string
        }
        Returns: string
      }
      generate_poets_monthly_invoice: {
        Args: { p_dry_run?: boolean; p_month?: string }
        Returns: Json
      }
      get_checklist_by_token: { Args: { p_token: string }; Returns: Json }
      get_contract_by_token: { Args: { _token: string }; Returns: Json }
      get_valid_exact_online_token: {
        Args: { user_uuid: string }
        Returns: {
          access_token: string
          division_code: string
          expires_at: string
          needs_refresh: boolean
          refresh_token: string
        }[]
      }
      get_vehicles_needing_reminders: {
        Args: Record<PropertyKey, never>
        Returns: {
          days_since_last_email: number
          email_type: string
          recipient_email: string
          reminder_type: string
          vehicle_id: string
        }[]
      }
      get_week_start_date: { Args: { input_date?: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      intern_deel_prijs: {
        Args: { p_op?: string; p_part: string }
        Returns: number
      }
      intern_facturen_open_aantal: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      intern_tarief_vanaf: { Args: Record<PropertyKey, never>; Returns: string }
      interne_factuur_handmatig: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      interne_factuur_vangnet_vanaf: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      invoice_order_ids: {
        Args: { p_src: Json; p_wo: string }
        Returns: string[]
      }
      is_admin_or_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_admin_user: { Args: { user_id: string }; Returns: boolean }
      leenauto_bijwerken: {
        Args: {
          p_brand: string
          p_kenteken: string
          p_loan_car_id: string
          p_model: string
        }
        Returns: undefined
      }
      leenauto_deactiveren: {
        Args: { p_loan_car_id: string }
        Returns: undefined
      }
      leenauto_innemen: {
        Args: {
          p_ingeleverd_op?: string
          p_notities?: string
          p_uitlening_id: string
          p_warranty_claim_id?: string
        }
        Returns: undefined
      }
      leenauto_klant_opslaan: {
        Args: {
          p_adres?: string
          p_bedrijf?: string
          p_email?: string
          p_naam: string
          p_plaats?: string
          p_postcode?: string
          p_telefoon?: string
        }
        Returns: string
      }
      leenauto_klant_zoeken: {
        Args: { p_q: string }
        Returns: {
          adres: string
          autos: string[]
          contact_id: string
          email: string
          naam: string
          plaats: string
          postcode: string
          telefoon: string
        }[]
      }
      leenauto_mag_beheren: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      leenauto_mag_lezen: { Args: Record<PropertyKey, never>; Returns: boolean }
      leenauto_mag_schrijven: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      leenauto_toevoegen: {
        Args: {
          p_brand?: string
          p_kenteken?: string
          p_model?: string
          p_vehicle_id?: string
        }
        Returns: string
      }
      leenauto_uitlenen: {
        Args: {
          p_contact_id?: string
          p_klant_adres?: string
          p_klant_email?: string
          p_klant_naam?: string
          p_klant_plaats?: string
          p_klant_postcode?: string
          p_klant_telefoon?: string
          p_loan_car_id: string
          p_notities?: string
          p_reden?: string
          p_uitgeleend_op?: string
          p_verwacht_terug_op?: string
          p_warranty_claim_id?: string
        }
        Returns: string
      }
      leenauto_vrijgeven_zonder_registratie: {
        Args: { p_loan_car_id: string }
        Returns: undefined
      }
      leenauto_wie_reed: {
        Args: { p_kenteken: string; p_moment: string }
        Returns: {
          ingeleverd_op: string
          ingenomen_door_naam: string
          kenteken: string
          klant_adres: string
          klant_email: string
          klant_naam: string
          klant_plaats: string
          klant_postcode: string
          klant_telefoon: string
          loan_car_id: string
          merk: string
          model: string
          notities: string
          reden: string
          uitgeleend_door_naam: string
          uitgeleend_op: string
          uitlening_id: string
          verwacht_terug_op: string
          warranty_claim_id: string
        }[]
      }
      mag_interne_werkorder_goedkeuren: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      mark_contract_opened: { Args: { _token: string }; Returns: undefined }
      medewerker_historie: { Args: { p_user_id: string }; Returns: Json }
      medewerker_sessies_beeindigen: {
        Args: { p_user_id: string }
        Returns: number
      }
      next_workshop_invoice_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      omzet_regels: {
        Args: { p_branch?: string; p_tot: string; p_van: string }
        Returns: {
          aandeel_delen: number
          bedrag: number
          branch: string
          created_at: string
          discipline: string
          gekoppeld: boolean
          invoice_id: string
          invoice_kind: string
          invoice_number: string
          kenteken: string
          klant: string
          medewerker_id: string
          omzet_datum: string
          status: string
          subtotal: number
          tak: string
          telt_mee: boolean
          telt_niet_mee: boolean
          telt_niet_mee_reden: string
          total: number
          work_order_id: string
        }[]
      }
      poets_prijs_excl: { Args: { p_op: string }; Returns: number }
      poets_prijs_incl: { Args: { p_op: string }; Returns: number }
      push_notify: {
        Args: {
          _body: string
          _dedupe_key: string
          _preset: string
          _tag: string
          _title: string
          _url: string
        }
        Returns: undefined
      }
      rijklaar_factuur_bestaat: {
        Args: { p_excl_order: string; p_vehicle_id: string }
        Returns: boolean
      }
      set_vehicle_checklist: {
        Args: { p_checklist: Json; p_vehicle_id: string }
        Returns: undefined
      }
      spuit_overnemen: { Args: { p_id: string }; Returns: undefined }
      toggle_checklist_item_by_token: {
        Args: { p_completed: boolean; p_item_id: string; p_token: string }
        Returns: Json
      }
      update_weekly_sales:
        | {
            Args: {
              p_sales_type: string
              p_salesperson_id: string
              p_salesperson_name: string
            }
            Returns: undefined
          }
        | {
            Args: {
              p_branch?: string
              p_sales_type: string
              p_salesperson_id: string
              p_salesperson_name: string
            }
            Returns: undefined
          }
      vault_secret: { Args: { secret_name: string }; Returns: string }
      verify_webhook_sync: {
        Args: { agent_uuid: string }
        Returns: {
          active_webhooks_count: number
          agent_id: string
          agent_name: string
          agents_webhook_enabled: boolean
          agents_webhook_url: string
          is_synchronized: boolean
          webhooks_count: number
        }[]
      }
      voertuig_open_punten: { Args: { p_vehicle_id: string }; Returns: Json }
      voertuig_tijdlijn: {
        Args: { p_toon_geannuleerd?: boolean; p_vehicle_id: string }
        Returns: {
          bron_id: string
          bron_tabel: string
          categorie: string
          detail: string
          door_naam: string
          heeft_tijd: boolean
          titel: string
          ts: string
          type: string
          via_ander_record: boolean
        }[]
      }
      voertuig_werkhistorie: { Args: { p_vehicle_id: string }; Returns: Json }
      werkorder_details: { Args: { p_ids: string[] }; Returns: Json[] }
      werkorder_factuur_niet_nodig: {
        Args: {
          p_reden: string
          p_toelichting?: string
          p_work_order_id: string
        }
        Returns: undefined
      }
      werkorder_goedkeuren_met_factuur: {
        Args: {
          p_geen_kosten_reden?: string
          p_regels?: Json
          p_work_order_id: string
        }
        Returns: Json
      }
      werkorder_goedkeuren_met_factuur_intern: {
        Args: {
          p_geen_kosten_reden: string
          p_nummer: string
          p_regels: Json
          p_work_order_id: string
        }
        Returns: Json
      }
      werkorder_overnemen: { Args: { p_id: string }; Returns: undefined }
      werkorder_toch_factureren: {
        Args: { p_work_order_id: string }
        Returns: undefined
      }
      werkplaats_auto_pauze: {
        Args: { p_dry_run?: boolean; p_now?: string }
        Returns: {
          assigned_to: string
          discipline: string
          pause_at: string
          seconds_added: number
          started_at: string
          work_order_id: string
        }[]
      }
      werkplaats_rol: { Args: Record<PropertyKey, never>; Returns: string }
    }
    Enums: {
      app_role:
        | "admin"
        | "owner"
        | "manager"
        | "verkoper"
        | "operationeel"
        | "user"
        | "aftersales_manager"
        | "schadeherstel"
        | "monteur"
        | "werkplaats_chef"
        | "uitdeuker_extern"
        | "operationeel_directeur"
        | "poetser"
        | "administratie"
        | "inkoper"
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
      app_role: [
        "admin",
        "owner",
        "manager",
        "verkoper",
        "operationeel",
        "user",
        "aftersales_manager",
        "schadeherstel",
        "monteur",
        "werkplaats_chef",
        "uitdeuker_extern",
        "operationeel_directeur",
        "poetser",
        "administratie",
        "inkoper",
      ],
    },
  },
} as const
