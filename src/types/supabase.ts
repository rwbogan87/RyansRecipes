export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      recipes: {
        Row: {
          id: string
          created_at: string
          title: string
          ingredients: string
          instructions: string
          image?: string | null
          cook_time: number
          servings: number
          user_id: string
        }
        Insert: {
          id?: string
          created_at?: string
          title: string
          ingredients: string
          instructions: string
          image?: string | null
          cook_time: number
          servings: number
          user_id: string
        }
        Update: {
          id?: string
          title?: string
          ingredients?: string
          instructions?: string
          image?: string | null
          cook_time?: number
          servings?: number
        }
      }
    }
  }
}
