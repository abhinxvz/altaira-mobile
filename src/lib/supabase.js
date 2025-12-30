import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://skbdbcrfbzqvbqftacpc.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrYmRiY3JmYnpxdmJxZnRhY3BjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQxMzk0MDMsImV4cCI6MjA3OTcxNTQwM30.k9GxMKQBo_odB0YGb7eDe0r8PDAcTI15rLchSWj_Vxo';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
