import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

export const supabase = createClient(
  'https://vdyesacwbjmiofdbtgvl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkeWVzYWN3YmptaW9mZGJ0Z3ZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE0NjE3MTcsImV4cCI6MjA3NzAzNzcxN30.kmbr6efoW8pR8QdhQyDrhRJqnv006dXFIUD-dqXkvIE'
)
