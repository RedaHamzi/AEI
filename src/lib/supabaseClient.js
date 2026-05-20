import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables are not set. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.')
}

export const supabase = createClient(
  supabaseUrl || 'https://mwsnzbbspyzyupntbawb.supabase.co',
  supabaseAnonKey || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im13c256YmJzcHl6eXVwbnRiYXdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODg0MzMsImV4cCI6MjA5NDg2NDQzM30.0q_4hklxyR7GQpJjrOiwjqRqhS3SVb-BfoBXTuN_a8A'
)

export default supabase
