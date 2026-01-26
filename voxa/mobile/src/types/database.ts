/**
 * Voxa Database Types
 * Auto-generated from Supabase schema
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'learner' | 'instructor' | 'admin';
export type LanguageCode = 'en' | 'ar';
export type ProficiencyLevel = 'a0' | 'a0_plus' | 'a1' | 'a1_plus' | 'a2' | 'a2_plus' | 'b1';
export type ContentStatus = 'draft' | 'published' | 'archived';
export type SubmissionStatus = 'pending' | 'approved' | 'needs_revision' | 'rejected';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type SrsStatus = 'new' | 'learning' | 'review' | 'graduated';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          phone: string | null;
          full_name: string;
          full_name_ar: string | null;
          avatar_url: string | null;
          role: UserRole;
          ui_language: LanguageCode;
          current_level: ProficiencyLevel | null;
          timezone: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          phone?: string | null;
          full_name: string;
          full_name_ar?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          ui_language?: LanguageCode;
          current_level?: ProficiencyLevel | null;
          timezone?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          phone?: string | null;
          full_name?: string;
          full_name_ar?: string | null;
          avatar_url?: string | null;
          role?: UserRole;
          ui_language?: LanguageCode;
          current_level?: ProficiencyLevel | null;
          timezone?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_settings: {
        Row: {
          id: string;
          user_id: string;
          daily_goal_minutes: number;
          notifications_enabled: boolean;
          reminder_time: string;
          sound_effects_enabled: boolean;
          auto_play_audio: boolean;
          playback_speed: number;
          offline_mode_enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          daily_goal_minutes?: number;
          notifications_enabled?: boolean;
          reminder_time?: string;
          sound_effects_enabled?: boolean;
          auto_play_audio?: boolean;
          playback_speed?: number;
          offline_mode_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          daily_goal_minutes?: number;
          notifications_enabled?: boolean;
          reminder_time?: string;
          sound_effects_enabled?: boolean;
          auto_play_audio?: boolean;
          playback_speed?: number;
          offline_mode_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_goals: {
        Row: {
          id: string;
          user_id: string;
          goal_type: string;
          priority: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          goal_type: string;
          priority?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          goal_type?: string;
          priority?: number;
          created_at?: string;
        };
      };
      courses: {
        Row: {
          id: string;
          slug: string;
          title: string;
          title_ar: string;
          description: string | null;
          description_ar: string | null;
          cover_image_url: string | null;
          target_level: ProficiencyLevel | null;
          estimated_hours: number | null;
          status: ContentStatus;
          sort_order: number;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          title_ar: string;
          description?: string | null;
          description_ar?: string | null;
          cover_image_url?: string | null;
          target_level?: ProficiencyLevel | null;
          estimated_hours?: number | null;
          status?: ContentStatus;
          sort_order?: number;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          title_ar?: string;
          description?: string | null;
          description_ar?: string | null;
          cover_image_url?: string | null;
          target_level?: ProficiencyLevel | null;
          estimated_hours?: number | null;
          status?: ContentStatus;
          sort_order?: number;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      modules: {
        Row: {
          id: string;
          course_id: string;
          slug: string;
          title: string;
          title_ar: string;
          description: string | null;
          description_ar: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          slug: string;
          title: string;
          title_ar: string;
          description?: string | null;
          description_ar?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          course_id?: string;
          slug?: string;
          title?: string;
          title_ar?: string;
          description?: string | null;
          description_ar?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      sessions: {
        Row: {
          id: string;
          module_id: string;
          slug: string;
          title: string;
          title_ar: string;
          description: string | null;
          description_ar: string | null;
          estimated_minutes: number;
          sort_order: number;
          is_gate: boolean;
          status: ContentStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          module_id: string;
          slug: string;
          title: string;
          title_ar: string;
          description?: string | null;
          description_ar?: string | null;
          estimated_minutes?: number;
          sort_order?: number;
          is_gate?: boolean;
          status?: ContentStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          module_id?: string;
          slug?: string;
          title?: string;
          title_ar?: string;
          description?: string | null;
          description_ar?: string | null;
          estimated_minutes?: number;
          sort_order?: number;
          is_gate?: boolean;
          status?: ContentStatus;
          created_at?: string;
          updated_at?: string;
        };
      };
      units: {
        Row: {
          id: string;
          session_id: string;
          unit_type: string;
          title: string | null;
          title_ar: string | null;
          sort_order: number;
          content: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          session_id: string;
          unit_type: string;
          title?: string | null;
          title_ar?: string | null;
          sort_order?: number;
          content?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string;
          unit_type?: string;
          title?: string | null;
          title_ar?: string | null;
          sort_order?: number;
          content?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      vocabulary: {
        Row: {
          id: string;
          session_id: string | null;
          word: string;
          word_ar: string;
          transliteration: string | null;
          phonetic: string | null;
          part_of_speech: string | null;
          example_sentence: string | null;
          example_sentence_ar: string | null;
          audio_url: string | null;
          image_url: string | null;
          difficulty: number;
          tags: string[] | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          session_id?: string | null;
          word: string;
          word_ar: string;
          transliteration?: string | null;
          phonetic?: string | null;
          part_of_speech?: string | null;
          example_sentence?: string | null;
          example_sentence_ar?: string | null;
          audio_url?: string | null;
          image_url?: string | null;
          difficulty?: number;
          tags?: string[] | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          session_id?: string | null;
          word?: string;
          word_ar?: string;
          transliteration?: string | null;
          phonetic?: string | null;
          part_of_speech?: string | null;
          example_sentence?: string | null;
          example_sentence_ar?: string | null;
          audio_url?: string | null;
          image_url?: string | null;
          difficulty?: number;
          tags?: string[] | null;
          created_at?: string;
        };
      };
      enrollments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          enrolled_at: string;
          completed_at: string | null;
          progress_percent: number;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          enrolled_at?: string;
          completed_at?: string | null;
          progress_percent?: number;
        };
        Update: {
          id?: string;
          user_id?: string;
          course_id?: string;
          enrolled_at?: string;
          completed_at?: string | null;
          progress_percent?: number;
        };
      };
      streaks: {
        Row: {
          id: string;
          user_id: string;
          current_streak: number;
          longest_streak: number;
          last_activity_date: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          current_streak?: number;
          longest_streak?: number;
          last_activity_date?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          current_streak?: number;
          longest_streak?: number;
          last_activity_date?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      phonemes: {
        Row: {
          id: string;
          symbol: string;
          name: string;
          name_ar: string | null;
          category: string;
          description: string | null;
          description_ar: string | null;
          mouth_position_image_url: string | null;
          audio_example_url: string | null;
          common_errors_ar: string[] | null;
          tips: string | null;
          tips_ar: string | null;
          sort_order: number;
        };
        Insert: {
          id?: string;
          symbol: string;
          name: string;
          name_ar?: string | null;
          category: string;
          description?: string | null;
          description_ar?: string | null;
          mouth_position_image_url?: string | null;
          audio_example_url?: string | null;
          common_errors_ar?: string[] | null;
          tips?: string | null;
          tips_ar?: string | null;
          sort_order?: number;
        };
        Update: {
          id?: string;
          symbol?: string;
          name?: string;
          name_ar?: string | null;
          category?: string;
          description?: string | null;
          description_ar?: string | null;
          mouth_position_image_url?: string | null;
          audio_example_url?: string | null;
          common_errors_ar?: string[] | null;
          tips?: string | null;
          tips_ar?: string | null;
          sort_order?: number;
        };
      };
      phoneme_scores: {
        Row: {
          id: string;
          user_id: string;
          phoneme_id: string;
          mastery_score: number;
          total_attempts: number;
          successful_attempts: number;
          last_practiced_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          phoneme_id: string;
          mastery_score?: number;
          total_attempts?: number;
          successful_attempts?: number;
          last_practiced_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          phoneme_id?: string;
          mastery_score?: number;
          total_attempts?: number;
          successful_attempts?: number;
          last_practiced_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      chat_threads: {
        Row: {
          id: string;
          thread_type: string;
          title: string | null;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          thread_type?: string;
          title?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          thread_type?: string;
          title?: string | null;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          thread_id: string;
          sender_id: string;
          message_type: string;
          content: string | null;
          media_url: string | null;
          media_duration_seconds: number | null;
          reply_to_id: string | null;
          is_edited: boolean;
          is_deleted: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          thread_id: string;
          sender_id: string;
          message_type?: string;
          content?: string | null;
          media_url?: string | null;
          media_duration_seconds?: number | null;
          reply_to_id?: string | null;
          is_edited?: boolean;
          is_deleted?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          thread_id?: string;
          sender_id?: string;
          message_type?: string;
          content?: string | null;
          media_url?: string | null;
          media_duration_seconds?: number | null;
          reply_to_id?: string | null;
          is_edited?: boolean;
          is_deleted?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      call_bookings: {
        Row: {
          id: string;
          learner_id: string;
          instructor_id: string;
          scheduled_at: string;
          duration_minutes: number;
          status: BookingStatus;
          notes: string | null;
          jitsi_room_id: string | null;
          jitsi_room_url: string | null;
          completed_at: string | null;
          instructor_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          learner_id: string;
          instructor_id: string;
          scheduled_at: string;
          duration_minutes?: number;
          status?: BookingStatus;
          notes?: string | null;
          jitsi_room_id?: string | null;
          jitsi_room_url?: string | null;
          completed_at?: string | null;
          instructor_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          learner_id?: string;
          instructor_id?: string;
          scheduled_at?: string;
          duration_minutes?: number;
          status?: BookingStatus;
          notes?: string | null;
          jitsi_room_id?: string | null;
          jitsi_room_url?: string | null;
          completed_at?: string | null;
          instructor_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          type: string;
          title: string;
          title_ar: string | null;
          body: string | null;
          body_ar: string | null;
          data: Json | null;
          is_read: boolean;
          read_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          type: string;
          title: string;
          title_ar?: string | null;
          body?: string | null;
          body_ar?: string | null;
          data?: Json | null;
          is_read?: boolean;
          read_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          type?: string;
          title?: string;
          title_ar?: string | null;
          body?: string | null;
          body_ar?: string | null;
          data?: Json | null;
          is_read?: boolean;
          read_at?: string | null;
          created_at?: string;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {
      user_role: UserRole;
      language_code: LanguageCode;
      proficiency_level: ProficiencyLevel;
      content_status: ContentStatus;
      submission_status: SubmissionStatus;
      booking_status: BookingStatus;
      srs_status: SrsStatus;
    };
  };
}
