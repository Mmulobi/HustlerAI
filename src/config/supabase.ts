// Supabase configuration
// Replace these with your actual Supabase project credentials

export const supabaseConfig = {
  // Your Supabase project URL
  url: import.meta.env.VITE_SUPABASE_URL || 'https://your-project-id.supabase.co',
  
  // Your Supabase anon key
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key-here',
  
  // Optional: Service role key (only use in server-side code, never expose to client)
  serviceRoleKey: import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY || '',
};

// Instructions for setting up Supabase:
/*
1. Go to https://supabase.com and create a new project
2. In your project dashboard, go to Settings > API
3. Copy your Project URL and anon public key
4. Create a .env file in your project root with:
   VITE_SUPABASE_URL=your_project_url_here
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
5. Run the SQL commands from supabase-schema.sql in your Supabase SQL editor
6. Make sure to enable email authentication in Authentication > Settings
*/
