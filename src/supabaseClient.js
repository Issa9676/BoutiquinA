import { createClient } from '@supabase/supabase-js'

// Remplace les textes entre guillemets par TES clés copiées sur Supabase
const supabaseUrl = 'https://tzciounxxnqdpeieuidx.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR6Y2lvdW54eG5xZHBlaWV1aWR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM0MDUwNTcsImV4cCI6MjA5ODk4MTA1N30.KCrXlQTjNoYHI2qwaDyVO2efTxBJKzMptyHB1gaqiAU'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)