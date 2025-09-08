#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 HustleAI Supabase Setup');
console.log('========================\n');

// Check if .env already exists
const envPath = path.join(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  console.log('⚠️  .env file already exists. Please update it manually with your Supabase credentials.\n');
  console.log('Required environment variables:');
  console.log('VITE_SUPABASE_URL=https://your-project-id.supabase.co');
  console.log('VITE_SUPABASE_ANON_KEY=your-anon-key-here\n');
  process.exit(0);
}

// Create .env file
const envContent = `# Supabase Configuration
# Get these values from your Supabase Dashboard > Settings > API

# Your Supabase project URL
VITE_SUPABASE_URL=https://your-project-id.supabase.co

# Your Supabase anon key
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# Optional: Service role key (only for server-side operations)
# VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
`;

fs.writeFileSync(envPath, envContent);

console.log('✅ Created .env file');
console.log('📝 Please update .env with your actual Supabase credentials:');
console.log('   1. Go to https://supabase.com');
console.log('   2. Create a new project or select existing one');
console.log('   3. Go to Settings > API');
console.log('   4. Copy your Project URL and anon public key');
console.log('   5. Update the .env file with your credentials\n');

console.log('🗄️  Next steps:');
console.log('   1. Run the SQL commands from supabase-schema.sql in your Supabase SQL editor');
console.log('   2. Configure authentication settings in Supabase dashboard');
console.log('   3. Run npm run dev to start the application\n');

console.log('📚 For detailed setup instructions, see SUPABASE_SETUP.md');
